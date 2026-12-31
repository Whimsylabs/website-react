"""Check the website build of the tour, which smoke.py does not open.

smoke.py drives the single-file copy, where every picture is inline. The
website copy fetches the 3D code and the eight exported sheets as separate
files, so this serves preview/site, starts the 3D and fails if a file is
missing or the page reports an error.

  python tour/site_check.py            check only
  python tour/site_check.py --stand    also refresh tour/stand.png, the picture
                                       shown before the 3D loads and on social
                                       networks, from the opening camera view

Run it from docs/bett-stand after `npm run build:tour`.
"""
import os
import socket
import subprocess
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

SHEETS = sorted(p.stem for p in Path('posters').glob('*.html') if p.stem != 'index')

with socket.socket() as s:
    s.bind(('127.0.0.1', 0))
    port = s.getsockname()[1]
server = subprocess.Popen(['node', 'tour/serve.mjs'], env={**os.environ, 'PORT': str(port)},
                          stdout=subprocess.PIPE, text=True)
try:
    server.stdout.readline()  # the server prints its address once it listens
    with sync_playwright() as w:
        b = w.chromium.launch(args=['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        p = b.new_page(viewport={'width': 1400, 'height': 960}, reduced_motion='no-preference')
        errors, fetched = [], {}
        p.on('pageerror', lambda e: errors.append(str(e)))
        p.on('response', lambda r: fetched.__setitem__(r.url.rsplit('/', 1)[-1], r.status))
        p.route('https://**/*', lambda r: r.abort())
        p.goto(f'http://127.0.0.1:{port}/bett/tour/')
        if p.locator('#load').is_visible():
            p.click('#load')
        p.wait_for_selector('body.ready', state='attached', timeout=90000)
        p.wait_for_selector('#scene canvas', state='attached')
        missing = [name for name in SHEETS if fetched.get(name + '.webp') != 200]
        assert not missing, f'sheets not served as files: {missing}'
        assert fetched.get('tour.js') == 200, 'tour.js was not fetched'
        assert not errors, errors
        if '--stand' in sys.argv:
            p.add_style_tag(content='main,footer,header{opacity:0!important}')
            p.wait_for_timeout(1500)
            p.screenshot(clip=p.locator('#scene').bounding_box(), path='tour/stand.png')
            print('tour/stand.png refreshed')
        b.close()
    print('website build OK:', len(SHEETS), 'sheets fetched as files')
finally:
    server.terminate()
