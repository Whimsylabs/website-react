import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'

process.env.TZ = 'Europe/London'
function service() {
  const items = new Map(), sent = [], events = [], busy = []
  const props = new Map()
  let uuid = 0, locked = false
  const sandbox = {
    Date: class extends Date { static now(){ return Date.parse('2027-01-10T10:00Z') } },
    Session: {getScriptTimeZone: () => 'Europe/London'},
    PropertiesService: {getScriptProperties: () => ({getProperty:k=>props.get(k),setProperty:(k,v)=>props.set(k,v),getProperties: () =>
      ({CALENDAR_ID:'stand', HOSTNAME:'example.org', TURNSTILE_SECRET:'test'})})},
    CacheService: {getScriptCache: () => ({
      get: k => items.get(k), put: (k,v) => items.set(k,v), remove: k => items.delete(k)
    })},
    LockService: {getScriptLock: () => ({
      tryLock: () => { assert.equal(locked,false); return locked=true },
      releaseLock: () => { locked=false }
    })},
    ContentService: {MimeType:{},createTextOutput: text => ({setMimeType: () => JSON.parse(text)})},
    Utilities: {
      formatDate: d => d.toISOString().slice(0,10),
      getUuid: () => (++uuid).toString(16).padStart(36, '0')
    },
    Calendar: {
      Freebusy: {query: () => ({calendars:{stand:{busy}}})},
      Events: {list: () => ({items: events}), insert: (e, id, opts) => {
        assert.equal(locked,true)
        assert.equal(id,'stand')
        assert.equal(opts.sendUpdates,'all')
        events.push({...e,id:String(events.length)})
        return {id:'ok'}
      }}
    },
    MailApp: {getRemainingDailyQuota: () => 80, sendEmail: (_,__,body) => sent.push(body.match(/\d{6}/)[0])},
    UrlFetchApp: {fetch: (_, {payload}) => ({ getContentText: () =>
      JSON.stringify({success:true,hostname:payload.response,action:'bett'}) })}
  }
  vm.runInNewContext(readFileSync(new URL('./Code.gs',import.meta.url),'utf8'),sandbox)
  const post = data => sandbox.doPost({postData:{contents:JSON.stringify(data)}})
  const slots = sandbox.doGet().slots
  const ask = (slot, overrides={}) => post({...slot,name:'Test',email:'test@example.org',token:'example.org',...overrides})
  return {slots, ask, sent, post, busy, events, sandbox, items, props}
}

test('only 20 to 22 January for SM72 and weekdays from 25 January for online',()=>{
  const {slots, ask, sent, sandbox} = service()
  const stand = slots.filter(s=>s.kind==='stand')
  assert.equal(stand.length,3*24)
  assert.equal(stand[0].date,'2027-01-20')
  assert.equal(stand.at(-1).date,'2027-01-22')
  assert.equal(stand.at(-1).time,'15:45')
  const online = slots.filter(s=>s.kind==='online')
  assert.equal(online[0].date,'2027-01-25')
  assert.equal(online.at(-1).time,'15:30')
  assert.ok(online.every(s=>new Date(s.start).getDay()%6))
  for(const invalid of ['2027-01-23T10:00Z','2027-01-25T16:00Z','2027-01-25T10:01Z'])
    assert.equal(ask({start:Date.parse(invalid),kind:'online'}).status,'taken')
  assert.equal(ask(stand[0],{kind:'online'}).status,'taken')
  assert.equal(sent.length,0)
  const summer = sandbox.candidates_(Date.parse('2027-04-01T00:00Z'))
  assert.equal(summer[0].start,Date.parse('2027-04-01T09:00Z'))
})

test('bot check, throttling, one-time code and a fresh conflict check before writing',()=>{
  const {slots,ask,post,sent,busy,events} = service()
  const slot = slots.find(s=>s.kind==='online')
  assert.equal(ask(slot,{token:'wrong.example'}).status,'blocked')
  assert.equal(sent.length,0)
  const {ticket} = ask(slot)
  assert.equal(ask(slot).status,'limited')
  assert.equal(post({ticket,code:'111111'}).status,'wrong')
  busy.push({start:new Date(slot.start).toISOString(),end:new Date(slot.end).toISOString()})
  assert.equal(post({ticket,code:sent[0]}).status,'taken')
  assert.equal(events.length,0)
})

for(const kind of ['online','stand']) test(kind+' capacity is rechecked at confirmation',()=>{
  const {slots,ask,post,sent,events,sandbox,items,props} = service()
  const slot = slots.find(s=>s.kind===kind)
  const tickets = [0,1,2].map(n=>ask(slot,{email:'test'+n+'@example.org'}).ticket)
  assert.equal(events.length,0)
  const confirm = n => post({ticket:tickets[n],code:sent[n],start:slots[1].start,email:'changed@example.org'}).status
  const remaining = () => sandbox.doGet().slots.find(s=>s.start===slot.start)?.remaining
  assert.equal(remaining(),kind==='stand'?2:1)
  assert.equal(confirm(0),'booked')
  assert.equal(confirm(0),'expired')
  assert.equal(remaining(),kind==='stand'?1:undefined)
  assert.equal(confirm(1),kind==='stand'?'booked':'taken')
  assert.equal(remaining(),undefined)
  assert.equal(confirm(2),'taken')
  assert.equal(events.length,kind==='stand'?2:1)
  for(const [i,e] of events.entries()){
    assert.equal(e.attendees.length,1)
    assert.equal(e.attendees[0].email,'test'+i+'@example.org')
    assert.equal(Date.parse(e.start.dateTime),slot.start)
    assert.equal(Date.parse(e.end.dateTime),slot.end)
    assert.equal(Boolean(e.conferenceData),kind==='online')
  }
  // Even a delayed Calendar response combined with a cache eviction must not allow a third visitor.
  const saved=events.splice(0)
  items.clear()
  assert.equal(remaining(),undefined)
  assert.equal(ask(slot,{email:'late@example.org'}).status,'taken')
  if(kind==='stand'){
    events.push(...saved)
    props.clear()
    items.clear()
    assert.equal(remaining(),undefined)
    events[1].status='cancelled'
    items.clear()
    assert.equal(remaining(),1)
  }
})

test('handle multiple pages, overlapping busy events, all-day blocks and free events',()=>{
  const {sandbox,slots,items,ask} = service()
  const [a,b,c] = slots
  const asEvent = (id,slot) => ({id,start:{dateTime:new Date(slot.start).toISOString()},
    end:{dateTime:new Date(slot.end).toISOString()}})
  const first = {...asEvent('a',a),extendedProperties:{private:{sm72:'stand-2027'}}}
  const second = {...asEvent('b',b),start:{dateTime:new Date(b.start+60000).toISOString()}}
  sandbox.Calendar.Events.list = (_,opts) => opts.pageToken ?
    {items:[second, {id:'all',start:{date:'2027-01-21'},end:{date:'2027-01-22'}}]} :
    {items:[first,{...asEvent('c',c),transparency:'transparent'}],nextPageToken:'page2'}
  items.clear()
  const visible=sandbox.doGet().slots
  assert.equal(visible.find(s=>s.start===a.start).remaining,1)
  assert.ok(!visible.some(s=>s.start===b.start))
  assert.equal(visible.find(s=>s.start===c.start).remaining,2)
  assert.ok(!visible.some(s=>s.date==='2027-01-21'))
  assert.ok(visible.some(s=>s.date==='2027-01-22'))
  assert.equal(ask(b).status,'taken')
  assert.deepEqual(Object.keys(visible[0]).sort(),['date','end','kind','remaining','start','time'])
})
