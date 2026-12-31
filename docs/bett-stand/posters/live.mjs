// Before printing: is the page behind every QR code live, and is it the page
// the sheet promises? `npm test` only shows that this repository builds them.
import {links} from './links.js'

// Words the live page must carry, so an older page at the same address fails.
const promises = {
  schools: ['SM72', 'id="schools"'],
  safelab: ['SM72', 'id="safe"', 'free pilot'],
  freelabs: ['Free virtual labs']
}
let failed = false
for (const [name, address] of Object.entries(links)) {
  const faults = []
  try {
    const reply = await fetch(address, {redirect: 'follow'})
    if (!reply.ok) faults.push('answers ' + reply.status)
    else {
      if (new URL(reply.url).pathname !== new URL(address).pathname) faults.push('redirects to ' + reply.url)
      const html = (await reply.text()).toLowerCase()
      for (const words of promises[name] || []) if (!html.includes(words.toLowerCase())) faults.push('does not say ' + words)
    }
  } catch (error) {
    faults.push('could not be reached: ' + error.message)
  }
  console.log((faults.length ? 'NOT READY  ' : 'live       ') + address + (faults.length ? '  ' + faults.join('; ') : ''))
  failed ||= faults.length > 0
}
if (failed) {
  console.log('Do not print yet: release the site, then run this again.')
  process.exit(1)
}
