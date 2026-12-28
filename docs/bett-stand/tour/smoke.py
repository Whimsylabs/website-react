from playwright.sync_api import sync_playwright
from pathlib import Path
from email import policy
from email.parser import BytesParser

with sync_playwright() as w:
    b=w.chromium.launch(args=['--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    p=b.new_page(viewport={'width':1200,'height':828})
    errors=[]; sent=[]
    p.on('pageerror',lambda x: errors.append(str(x)[:200]))
    def respond(route):
        header = 'Content-Type: ' + route.request.headers['content-type'] + '\r\n\r\n'
        body = BytesParser(policy=policy.default).parsebytes(header.encode() + route.request.post_data_buffer)
        sent.append({part.get_param('name', header='content-disposition'): part.get_content() for part in body.iter_parts()})
        route.fulfill(status=200,json={'success':len(sent)!=1})
    # Prevent any request from leaving this test, including if the form URL changes.
    p.route('https://**/*',lambda route: respond(route)
            if route.request.url=='https://sheet.example/exec' else route.abort())
    p.goto(Path('preview/bett/tour/index.html').absolute().as_uri())
    assert not p.locator('#scene canvas').count()
    p.click('#load')
    p.wait_for_selector('body.ready',state='attached')
    def jump(id):
        p.locator('nav [href="#'+id+'"]').click()
        p.wait_for_function("id=>document.querySelector('nav [aria-current]').hash==='#'+id",arg=id,timeout=8000)
        p.wait_for_timeout(450)
    # With motion enabled, click across the stand and return via the menu.
    # Neither journey should activate any chapter in between.
    p.evaluate("""() => {
        window.stops = []
        new MutationObserver(() => stops.push(document.querySelector('nav [aria-current]').hash))
            .observe(document.querySelector('nav'), {subtree:true, attributeFilter:['aria-current']})
    }""")
    p.mouse.click(843,265)
    p.wait_for_selector('nav [href="#safe"][aria-current]',timeout=5000)
    p.wait_for_timeout(800)
    jump('start')
    p.wait_for_timeout(400)
    assert p.evaluate('window.stops')==['#safe','#start']
    p.mouse.wheel(0,990)
    p.wait_for_selector('nav [href="#vr"][aria-current]',timeout=5000)
    p.click('#motion')
    jump('start')
    p.wait_for_timeout(400)
    for name,x,y in [('safe',843,265),('vr',410,355)]:
        p.mouse.move(x,y)
        p.wait_for_selector('#scene[data-over="'+name+'"] .peek',timeout=5000)
        assert p.locator('#scene polygon').get_attribute('points')
        p.mouse.click(x,y)
        p.wait_for_selector('nav [href="#'+name+'"][aria-current]',timeout=5000)
        p.wait_for_selector('#'+name+' article')
        if name=='safe':
            p.mouse.move(1,1)
            jump('start')
            p.focus('nav a[href="#vr"]')
            p.wait_for_selector('#scene[data-over=vr] .peek')
            p.keyboard.press('ArrowRight')
            p.wait_for_selector('nav [href="#cat"][aria-current]')
            jump('start')
    p.locator('[data-film]').click()
    p.wait_for_function("()=>document.querySelector('#cinema video').readyState>=2")
    p.keyboard.press('Escape')
    for id in ['cat','desktop','replay','safe','schools']:
        jump(id)
        if id in ['safe','schools']:
            p.locator('[data-apply='+id+']').click()
            p.fill('input[name=name]','Example')
            p.fill('input[name=school]','Test College')
            p.fill('input[name=email]','test@example.org')
            if id=='schools':p.fill('[name=pupils]','45')
            else:p.fill('[name=training]','Process')
            p.locator('button[type=submit]').click()
            if id=='safe':
                p.wait_for_selector('#receipt:text("Please try again")')
                p.locator('button[type=submit]').click()
            p.wait_for_selector('#receipt:text("Thank you")')
            p.keyboard.press('Escape')
    assert all(i['formType']=='general' and i['source']=='bett_sm72' for i in sent)
    assert [i['programme'] for i in sent]==['safe','safe','schools']
    assert '45' in sent[-1]['message'] and 'Process' not in sent[-1]['message']
    print('clicks, videos and intercepted submissions OK',flush=True)
    p.click('#find')
    p.click('#zoom')
    p.keyboard.press('Escape')
    p.set_viewport_size({'width':390,'height':820})
    jump('safe')
    p.locator('[data-apply=safe]').click()
    assert p.evaluate('document.documentElement.scrollWidth') <=390
    p.keyboard.press('Escape')
    assert not errors,errors
    print('map and mobile OK')
    b.close()
