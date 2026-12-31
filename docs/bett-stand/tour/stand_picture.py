"""Refresh tour/stand.png and tour/stand.jpg from the opening camera view.

The PNG is shown before the 3D loads. The JPEG, a fifth of its size, becomes
public/bett-stand/sm72.jpg, the picture social networks show. Run from docs/bett-stand after `npm run build:tour`, then
run `npm run build:tour -- --site` so the published copies follow.
"""
from PIL import Image
from playwright.sync_api import sync_playwright

from browser import GPU, served

with served() as url, sync_playwright() as w:
    b = w.chromium.launch(args=GPU)
    p = b.new_page(viewport={'width': 1400, 'height': 960}, reduced_motion='no-preference')
    p.route('https://**/*', lambda r: r.abort())
    p.goto(url)
    p.click('#load')
    p.wait_for_selector('body.ready', state='attached', timeout=90000)
    p.add_style_tag(content='main,footer,header{opacity:0!important}')
    p.wait_for_timeout(1500)
    p.screenshot(clip=p.locator('#scene').bounding_box(), path='tour/stand.png')
    b.close()
Image.open('tour/stand.png').convert('RGB').save('tour/stand.jpg', quality=85, optimize=True, progressive=True)
print('tour/stand.png and tour/stand.jpg refreshed')
