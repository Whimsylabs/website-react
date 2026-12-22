import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'

process.env.TZ = 'Europe/London'
function service() {
  const items = new Map(), sent = [], events = [], busy = []
  let uuid = 0, locked = false
  const sandbox = {
    Date: class extends Date { static now(){ return Date.parse('2027-01-10T10:00Z') } },
    Session: {getScriptTimeZone: () => 'Europe/London'},
    PropertiesService: {getScriptProperties: () => ({getProperties: () =>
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
      Events: {insert: (e, id, opts) => {
        assert.equal(locked,true)
        assert.equal(id,'stand')
        assert.equal(opts.sendUpdates,'all')
        events.push(e)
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
  return {slots, ask, sent, post, busy, events, sandbox}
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
  const slot = slots[0]
  assert.equal(ask(slot,{token:'wrong.example'}).status,'blocked')
  assert.equal(sent.length,0)
  const {ticket} = ask(slot)
  assert.equal(ask(slot).status,'limited')
  assert.equal(post({ticket,code:'111111'}).status,'wrong')
  busy.push({start:new Date(slot.start).toISOString(),end:new Date(slot.end).toISOString()})
  assert.equal(post({ticket,code:sent[0]}).status,'taken')
  assert.equal(events.length,0)
})

for(const kind of ['online','stand']) test(kind+' reserves only one slot and ignores changed booking details',()=>{
  const {slots,ask,post,sent,events} = service()
  const slot = slots.find(s=>s.kind===kind)
  const {ticket} = ask(slot)
  const other = ask(slot,{email:'another@example.org'})
  assert.equal(events.length,0)
  const request = {ticket, code:sent[0], start:slots[1].start, email:'changed@example.org'}
  assert.equal(post(request).status,'booked')
  assert.equal(post(request).status,'expired')
  assert.equal(post({ticket:other.ticket,code:sent[1]}).status,'taken')
  assert.equal(events.length,1)
  assert.equal(events[0].attendees[0].email,'test@example.org')
  assert.equal(Date.parse(events[0].start.dateTime),slot.start)
  assert.equal(Date.parse(events[0].end.dateTime),slot.end)
  assert.equal(Boolean(events[0].conferenceData),kind==='online')
})
