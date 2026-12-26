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
    createRoot(document.querySelector('#mount')).render(<Meetings t={copy.en.meet}/>)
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
    page.set_content('<main class="sm72"><div id="mount"></div></main>')
    page.add_style_tag(path=str(root / "src/Components/BettTourPage.css"))
    page.add_style_tag(path=str(target.with_suffix(".css")))
    page.add_style_tag(content="body { margin:0; background:#efe5ff } main { padding:32px 0; min-height:100vh }")
    page.set_viewport_size({"width":1100,"height":975})
    page.evaluate("""() => {
      window.turnstile = {render: (_,opts) => opts.callback('ok')}
      window.calls = []
      window.free = {slots:[]}
      for (const day of [20,21,22,25,26]) {
        const stand = day <= 22
        const date = '2027-01-' + day
        for (let minutes=0;minutes<360;minutes+=stand?15:30){
          if (minutes===30 || minutes===120 || minutes===135) continue
          const time = (10 + Math.floor(minutes/60)) + ':' + String(minutes%60).padStart(2,'0')
          free.slots.push({kind:stand?'stand':'online', date, time,
            start:Date.parse(date+'T'+time+':00Z'),remaining:stand && minutes>0 ? 2 : 1})
        }
      }
      window.fetch = async (url,options) => {
        const data = JSON.parse(options.body || '{}')
        calls.push(data)
        return {ok:true,json:async () => !options.body ?
          free :
          data.ticket ? {status:'booked'} : {ticket:'abc',status:'sent'}}
      }
    }""")
    page.add_script_tag(path=str(target))
    for index, time in enumerate(["10:00", "14:30"]):
        page.locator(".sm72-choices button").nth(index).click()
        page.locator(".sm72-times").wait_for()
        assert not page.locator('[name="time"][value="10:30"]').count()
        if not index:
            assert page.locator(".sm72-days label").count()==3
            page.locator(".sm72-days label").nth(1).click()
            page.locator('[value="11:00"]').check()
            page.screenshot(path=str(target.with_name("booth-times.png")))
            page.set_viewport_size({"width":390,"height":844})
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            page.evaluate("""() => {
              free.slots = free.slots.filter(s=>s.time!=='11:00')
              document.dispatchEvent(new Event('visibilitychange'))
            }""")
            page.get_by_text("That time is unavailable.").wait_for(timeout=5000)
            assert not page.locator('.sm72-times input:checked').count()
            page.locator(".sm72-days label").first.click()
        else:
            page.locator("select").select_option("2027-01-26")
        page.locator('[name="time"][value="'+time+'"]').check()
        page.fill('[name="name"]', "Test visitor")
        page.fill('[name="email"]', "visitor@example.org")
        page.click("form button")
        page.fill('[name="code"]', "123456")
        page.click("form button")
        page.get_by_text("Booked.", exact=False).wait_for()
        day = "26" if index else "20"
        assert page.evaluate("calls.at(-2).start === Date.parse('2027-01-"+day+"T"+time+":00Z')")
        assert page.evaluate("calls.at(-1)") == {"ticket":"abc","code":"123456"}
    print("Both booking paths and verification passed")
    browser.close()
