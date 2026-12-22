"""Run at repo root with website and stand dependencies installed. No external calls."""
from pathlib import Path
import subprocess
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[3]
target = root / "docs/bett-stand/preview/meeting.js"
subprocess.run(["node", "-e", """
require('./docs/bett-stand/node_modules/esbuild').buildSync({
  stdin: {resolveDir:process.cwd(),loader:'jsx',contents:`
    import React from 'react'
    import {createRoot} from 'react-dom/client'
    import Meetings from './src/Components/BettMeetings'
    import copy from './src/i18n/bettTour.json'
    createRoot(document.querySelector('main')).render(<Meetings t={copy.en.meet}/>)
  `},
  bundle:true, loader:{'.js':'jsx'}, outfile:'docs/bett-stand/preview/meeting.js',
  define:{'process.env.REACT_APP_BETT_BOOKING_URL':'"https://example.org/test"',
          'process.env.REACT_APP_BETT_TURNSTILE_KEY':'"test"'}
})
"""], cwd=root, check=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    page = browser.new_page()
    page.route("**/*", lambda route: route.abort())
    page.set_content('<main class="sm72"></main>')
    page.evaluate("""() => {
      window.turnstile = {render: (_,opts) => opts.callback('ok')}
      window.calls = []
      window.fetch = async (url,options) => {
        const data = JSON.parse(options.body || '{}')
        calls.push(data)
        return {ok:true,json:async () => !options.body ?
          {slots:[{kind:'stand',start:1,date:'2027-01-20',time:'10:00'},
                  {kind:'online',start:2,date:'2027-01-25',time:'14:30'}]} :
          data.ticket ? {status:'booked'} : {ticket:'abc',status:'sent'}}
      }
    }""")
    page.add_script_tag(path=str(target))
    for index, time in enumerate(["10:00", "14:30"]):
        page.locator(".sm72-choices button").nth(index).click()
        page.locator("select").nth(1).select_option(time)
        page.fill('[name="name"]', "Test visitor")
        page.fill('[name="email"]', "visitor@example.org")
        page.click("form button")
        page.fill('[name="code"]', "123456")
        page.click("form button")
        page.get_by_text("Booked.", exact=False).wait_for()
        assert page.evaluate("calls.at(-2).start") == index+1
        assert page.evaluate("calls.at(-1)") == {"ticket":"abc","code":"123456"}
    print("Both booking paths and verification passed")
    browser.close()
