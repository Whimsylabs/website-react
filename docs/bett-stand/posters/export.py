"""Render the stand artwork pages to images.

One CSS pixel is one millimetre, so the scale sets the print resolution:
scale 4 is about 100 dots per inch at full size.

    python posters/export.py                  textures for the 3D stand (artwork/posters/*.webp)
    python posters/export.py --print DIR      print-size PNGs in DIR (default scale 4)
    python posters/export.py --proof DIR      1 px per mm PNGs for a quick look
"""
import argparse
import io
import pathlib
import re

from PIL import Image
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
SHEETS = ['sign-screen', 'wall-school', 'drape-vr', 'poster-laptops', 'drape-laptops', 'wall-safelab', 'drape-front', 'drape-side']
Image.MAX_IMAGE_PIXELS = None


def size(name):
    title = re.search(r'<title>(.*?)</title>', (HERE / f'{name}.html').read_text('utf8')).group(1)
    w, h = re.search(r'(\d+) × (\d+) mm', title).groups()
    return int(w), int(h)


def render(browser, name, scale):
    w, h = size(name)
    page = browser.new_page(viewport={'width': w, 'height': h}, device_scale_factor=scale)
    page.goto((HERE / f'{name}.html').as_uri())
    page.wait_for_load_state('networkidle')
    page.evaluate('document.fonts.ready')
    missing = page.evaluate(
        "[...document.images].filter(i => !i.complete || !i.naturalWidth).map(i => i.getAttribute('src'))")
    if missing:
        raise SystemExit(f'{name}: images did not load: {missing}')
    # Text or pictures that spill out of the sheet would be cut off in print.
    spill = page.evaluate('''() => [...document.body.querySelectorAll('h1,h2,h3,p,span,li')].filter(e => {
        const r = e.getBoundingClientRect()
        return r.width && (r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1)
    }).map(e => e.textContent.trim().slice(0, 40))''')
    if spill:
        raise SystemExit(f'{name}: text runs off the sheet: {spill}')
    png = page.screenshot(type='png')
    page.close()
    return Image.open(io.BytesIO(png)).convert('RGB')


def main():
    args = argparse.ArgumentParser()
    args.add_argument('--print', dest='print_dir')
    args.add_argument('--proof', dest='proof_dir')
    args.add_argument('--scale', type=float, default=4)
    args.add_argument('--only', nargs='*', default=SHEETS)
    opts = args.parse_args()
    target = pathlib.Path(opts.print_dir or opts.proof_dir or HERE.parent / 'artwork' / 'posters')
    target.mkdir(parents=True, exist_ok=True)
    scale = opts.scale if opts.print_dir else 1
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for name in opts.only:
            img = render(browser, name, scale)
            if opts.print_dir or opts.proof_dir:
                file = target / f'{name}.png'
                mm = size(name)[0]
                dpi = round(img.width / mm * 25.4)
                img.save(file, dpi=(dpi, dpi))
            else:
                file = target / f'{name}.webp'
                img.save(file, 'WEBP', quality=76, method=6)
            print(file, img.size)
        browser.close()


if __name__ == '__main__':
    main()
