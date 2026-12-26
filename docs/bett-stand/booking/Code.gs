// Google Apps Script V8, advanced Calendar service v3, Europe/London.
const ZONE = 'Europe/London'
const MIN = 60000
const HOUR = 60 * MIN
const DAY = 24 * HOUR
const WINDOW = 56
const SLOTS = 'sm72:availability:v2'
const RECENT = 'SM72_RECENT_COUNTS'
const GRACE = 2 * MIN

function output_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON)
}
function config_() {
  const {CALENDAR_ID, TURNSTILE_SECRET, HOSTNAME} = PropertiesService.getScriptProperties().getProperties()
  if (!CALENDAR_ID || !TURNSTILE_SECRET || !HOSTNAME || Session.getScriptTimeZone() !== ZONE) throw Error('Configuration')
  return {id: CALENDAR_ID, secret: TURNSTILE_SECRET, hostname: HOSTNAME}
}
function locked_(work) {
  const lock = LockService.getScriptLock()
  if (!lock.tryLock(5000)) return {status: 'busy'}
  try { return work() } finally { lock.releaseLock() }
}

// Date construction uses the script time zone, including British Summer Time.
function candidates_(now) {
  const result = []
  const day = new Date(now)
  day.setHours(10, 0, 0, 0)
  for (let i = 0; i < WINDOW; i++, day.setDate(day.getDate() + 1)) {
    const date = Utilities.formatDate(day, ZONE, 'yyyy-MM-dd')
    const stand = date >= '2027-01-20' && date <= '2027-01-22'
    if (!stand && (date < '2027-01-25' || day.getDay() % 6 === 0)) continue
    const duration = stand ? 15 : 30
    for (let minutes = 0; minutes < 360; minutes += duration) {
      const start = day.getTime() + minutes * MIN
      if (start <= now + 10 * MIN) continue
      const time = String(10 + Math.floor(minutes / 60)) + ':' + String(minutes % 60).padStart(2, '0')
      result.push({kind: stand ? 'stand' : 'online', date, time, start, end: start + duration * MIN})
    }
  }
  return result
}
function onlineFree_(id, slots) {
  if (!slots.length) return []
  const response = Calendar.Freebusy.query({
    timeMin: new Date(slots[0].start).toISOString(),
    timeMax: new Date(slots[slots.length - 1].end).toISOString(),
    items: [{id}]
  })
  const calendar = response.calendars[id]
  if (!calendar || calendar.errors?.length || !Array.isArray(calendar.busy)) throw Error('Calendar')
  return slots.filter(slot => !calendar.busy.some(event =>
    Date.parse(event.start) < slot.end && Date.parse(event.end) > slot.start))
}
// Free/busy merges overlapping intervals. For Bett only, count our tagged
// appointments and treat any other opaque event as a full block.
function boothEvents_(id, slots) {
  if (!slots.length) return []
  const options = {
    timeMin: new Date(slots[0].start).toISOString(),
    timeMax: new Date(slots[slots.length - 1].end).toISOString(),
    singleEvents: true, showDeleted: false, timeZone: ZONE,
    fields: 'nextPageToken,items(id,start,end,status,transparency,extendedProperties/private)'
  }
  const events = new Map()
  do {
    const page = Calendar.Events.list(id, options)
    for (const e of page.items || []) {
      if (e.status === 'cancelled' || e.transparency === 'transparent') continue
      // All-day event dates have an exclusive end. Bett is in January (GMT).
      const start = Date.parse(e.start.dateTime || e.start.date)
      const end = Date.parse(e.end.dateTime || e.end.date)
      if (!e.id || !(end > start)) throw Error('Calendar interval')
      events.set(e.id, {start, end, booth: e.extendedProperties?.private?.sm72 === 'stand-2027'})
    }
    options.pageToken = page.nextPageToken
  } while (options.pageToken)
  return Array.from(events.values())
}

// A write may take time to appear in Calendar reads. Keep a short count
// floor across executions, including when the availability cache is evicted.
function recent_() {
  const props = PropertiesService.getScriptProperties()
  const counts = JSON.parse(props.getProperty(RECENT) || '{}')
  for (const start of Object.keys(counts)) {
    if (counts[start].until <= Date.now()) delete counts[start]
  }
  return counts
}
function available_(id, slots) {
  const events = boothEvents_(id, slots.filter(s => s.kind === 'stand'))
  const online = new Set(onlineFree_(id, slots.filter(s => s.kind === 'online')))
  const recent = recent_()
  const open = []
  for (const slot of slots) {
    const capacity = slot.kind === 'stand' ? 2 : 1
    let used = 0
    if (slot.kind === 'online') {
      if (!online.has(slot)) continue
    } else {
      for (const e of events) {
        if (e.start >= slot.end || e.end <= slot.start) continue
        if (!e.booth || e.start !== slot.start || e.end !== slot.end) { used = capacity; break }
        used++
      }
    }
    used = Math.max(used, recent[slot.start]?.count || 0)
    if (used < capacity) open.push({...slot, remaining: capacity - used})
  }
  return open
}
function doGet() {
  try {
    const cfg = config_()
    const cache = CacheService.getScriptCache()
    const cached = cache.get(SLOTS)
    if (cached) return output_({slots: JSON.parse(cached).filter(s => s.start > Date.now() + 10 * MIN)})
    const slots = available_(cfg.id, candidates_(Date.now()))
    cache.put(SLOTS, JSON.stringify(slots), 20)
    return output_({slots})
  } catch { return output_({status: 'unavailable'}) }
}
function checkBot_(cfg, token) {
  if (typeof token !== 'string' || !token || token.length > 2048) return false
  const result = UrlFetchApp.fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'post', payload: {secret: cfg.secret, response: token}
  })
  const verdict = JSON.parse(result.getContentText())
  return verdict.success === true && verdict.hostname === cfg.hostname && verdict.action === 'bett'
}
function lookup_(data) {
  return candidates_(Date.now()).find(s => s.kind === data.kind && s.start === data.start)
}
function sendCode_(cfg, data) {
  const name = typeof data.name === 'string' ? data.name.trim() : ''
  const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : ''
  if (!name || name.length > 80 || /[<>\x00-\x1f]/.test(name) ||
      !/^[a-z0-9._%+-]{1,64}@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email) || email.length > 220) return {status:'invalid'}
  const slot = lookup_(data)
  if (!slot) return {status:'taken'}
  if (!checkBot_(cfg, data.token)) return {status:'blocked'}
  return locked_(() => {
    const cache = CacheService.getScriptCache()
    const volume = Number(cache.get('volume') || 0)
    const count = Number(cache.get('mail:' + email) || 0)
    if (volume >= 60 || count >= 3 || cache.get('wait:' + email) || cache.get('booked:' + email) ||
        MailApp.getRemainingDailyQuota() < 5) return {status:'limited'}
    if (!available_(cfg.id, [slot]).length) return {status:'taken'}
    const ticket = Utilities.getUuid()
    const code = String(parseInt(Utilities.getUuid().slice(0, 8), 16) % 1000000).padStart(6, '0')
    cache.put('volume', String(volume + 1), 3600)
    cache.put('mail:' + email, String(count + 1), 3600)
    cache.put('wait:' + email, '1', 60)
    cache.put(ticket, JSON.stringify({code, name, email, start: slot.start, kind: slot.kind,
      attempts: 0, expires: Date.now() + 10 * MIN}), 600)
    MailApp.sendEmail(email, 'Confirm your WhimsyLabs meeting',
      'Your code is ' + code + ' for ' + slot.date + ' at ' + slot.time +
      ' UK time. It expires in ten minutes. If you did not request this, please ignore this email.')
    return {status:'sent', ticket}
  })
}
function confirm_(cfg, data) {
  if (!/^[0-9a-f-]{36}$/i.test(data.ticket) || !/^\d{6}$/.test(data.code)) return {status:'invalid'}
  return locked_(() => {
    const cache = CacheService.getScriptCache()
    const pending = JSON.parse(cache.get(data.ticket) || 'null')
    if (!pending || pending.expires <= Date.now()) return {status:'expired'}
    if (pending.code !== data.code) {
      if (++pending.attempts >= 5) {
        cache.remove(data.ticket)
        return {status:'expired'}
      }
      cache.put(data.ticket, JSON.stringify(pending), 600)
      return {status:'wrong'}
    }
    // Bind every booking detail to the verified request. Never trust a client-supplied end time.
    cache.remove(data.ticket)
    const slot = lookup_(pending)
    if (!slot || cache.get('booked:' + pending.email)) return {status:'taken'}
    const available = available_(cfg.id, [slot])[0]
    if (!available) return {status:'taken'}
    const online = slot.kind === 'online'
    const event = {
      summary: online ? 'WhimsyLabs online demo' : 'WhimsyLabs at Bett UK, stand SM72',
      location: online ? 'Google Meet' : 'Stand SM72, ExCeL London',
      visibility: 'private', guestsCanInviteOthers: false, guestsCanSeeOtherGuests: false,
      attendees: [{email: pending.email, displayName: pending.name}],
      start: {dateTime: new Date(slot.start).toISOString(), timeZone: ZONE},
      end: {dateTime: new Date(slot.end).toISOString(), timeZone: ZONE}
    }
    if (online) event.conferenceData = {createRequest: {
      requestId: Utilities.getUuid(), conferenceSolutionKey: {type: 'hangoutsMeet'}
    }}
    else event.extendedProperties = {private: {sm72: 'stand-2027'}}
    const counts = recent_()
    counts[slot.start] = {count: (online ? 1 : 2) - available.remaining + 1, until: Date.now() + GRACE}
    PropertiesService.getScriptProperties().setProperty(RECENT, JSON.stringify(counts))
    cache.remove(SLOTS)
    const saved = Calendar.Events.insert(event, cfg.id, {sendUpdates: 'all', conferenceDataVersion: 1})
    if (!saved.id || saved.status === 'cancelled') return {status:'unavailable'}
    cache.put('booked:' + pending.email, '1', 3600)
    cache.remove(SLOTS)
    return {status:'booked'}
  })
}
function doPost(e) {
  try {
    const cfg = config_()
    if (e.postData.length > 5000) return output_({status:'invalid'})
    const data = JSON.parse(e.postData.contents)
    return output_(data.ticket ? confirm_(cfg, data) : sendCode_(cfg, data))
  } catch { return output_({status:'unavailable'}) }
}
