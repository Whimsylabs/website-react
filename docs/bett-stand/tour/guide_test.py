"""Check the website copy of the tour, which fetches its 3D code and sheets as files.

Run from docs/bett-stand after `npm run build:tour`, or through
`npm run test:browser`. It serves preview/site itself.
"""
from playwright.sync_api import sync_playwright

from browser import GPU, SHEETS, served

with served() as url, sync_playwright() as w:
    allowed = {url, url+'cat.png', url+'stand.webp', url+'funded.png'}
    # The 3D adds its script and the eight exported sheets, each fetched once.
    scene = [url+'tour.js', *(url+name for name in SHEETS)]
    for mode in ['web', 'no-js', 'no-webgl']:
        args = ['--disable-webgl'] if mode=='no-webgl' else GPU
        browser = w.chromium.launch(args=args)
        p = browser.new_page(viewport={'width':1280,'height':850},java_script_enabled=mode!='no-js')
        errors,requests = [],[]
        p.on('pageerror',lambda error:errors.append(str(error)))
        p.on('request',lambda request:requests.append(request.url))
        p.route('https://**/*',lambda route:route.abort())
        response = p.goto(url)
        assert len(response.body())<50000 and b'pilotQR' not in response.body()
        assert p.locator('main article:visible').count()==6
        assert p.locator('a[href^="mailto:"]:visible').count()
        assert 'SM72' in p.locator('.intro').inner_text()
        assert 'Ufi VocTech Trust' in p.locator('#safe').inner_text()
        assert p.locator('#load').is_visible()==(mode!='no-js')
        if mode=='web':
            p.screenshot(path='preview/guide.png',full_page=True)
            p.set_viewport_size({'width':375,'height':812})
            p.screenshot(path='preview/guide-mobile.png')
            assert p.evaluate('document.documentElement.scrollWidth')<=375
            p.set_viewport_size({'width':1280,'height':850})
            sizes=p.evaluate("""()=>[...performance.getEntriesByType('navigation'),
                ...performance.getEntriesByType('resource')].map(e=>e.encodedBodySize)""")
            print('Initial bytes',sum(sizes),sizes,flush=True)
        p.click('header a[href="#safe"]')
        if mode!='no-js':
            p.click('[data-apply=safe]')
            p.keyboard.press('Escape')
        assert not p.locator('#scene canvas').count()
        assert set(requests)<=allowed, requests
        if mode!='no-js':
            p.click('#load')
            if mode=='web':
                p.wait_for_selector('body.ready',state='attached',timeout=12000)
                p.click('nav a[href="#safe"]')
                p.wait_for_timeout(950)
                p.click('#guide')
                assert p.locator('main article:visible').count()==6
                assert not p.locator('section[inert]').count()
                p.click('#load')
                p.wait_for_selector('#scene canvas')
                assert p.locator('#scene canvas').count()==1
            else:
                p.wait_for_selector('#status:has-text("couldn")')
                assert p.locator('main article:visible').count()==6
            assert requests.count(url+'tour.js')==1,requests
            if mode=='web':
                assert all(requests.count(file)==1 for file in scene),requests
            assert set(requests)<=allowed|set(scene),requests
        assert not errors, errors
        print(mode,'OK',flush=True)
        browser.close()
