"""Render the stand artwork pages to images.

One CSS pixel is one millimetre, so the scale sets the print resolution:
scale 4 is about 100 dots per inch at full size.

    python posters/export.py                  textures for the 3D stand (artwork/posters/*.webp)
    python posters/export.py --proof DIR      1 px per mm PNGs for a quick look
    python posters/export.py --print DIR      print-size PNGs in DIR (scale 4, or --scale N)
    python posters/export.py --print DIR --bleed 5
                                              the same with 5 mm of bleed on every edge

Every sheet is checked before it is saved. The export stops if a picture or
font did not load, if words run off the sheet or out of their card, or if
words or a code to scan lie in a part that the stand's furniture hides.
"""
import argparse
import io
import pathlib
import sys

from PIL import Image, ImageOps
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
# Every page in this folder is a sheet, except the review board.
SHEETS = sorted(p.stem for p in HERE.glob('*.html') if p.stem != 'index')
Image.MAX_IMAGE_PIXELS = None

# Runs in the page. Returns a list of faults, each a short sentence.
CHECKS = r'''async () => {
  const faults = []
  const short = e => (e.textContent.trim() || e.getAttribute('alt') || e.tagName).slice(0, 40)
  await document.fonts.ready
  // A font that failed to load is replaced without any error on the page.
  for (const face of document.fonts) if (face.status === 'error') faults.push('font did not load: ' + face.family + ' ' + face.weight)
  if (![...document.fonts].some(face => face.status === 'loaded')) faults.push('no web font loaded')
  for (const img of document.images) if (!img.complete || !img.naturalWidth) faults.push('picture did not load: ' + img.getAttribute('src'))
  // Pictures set as CSS backgrounds, on elements and on their ::before.
  const backgrounds = new Set()
  for (const e of document.querySelectorAll('*')) for (const pseudo of [null, '::before']) {
    for (const [, url] of getComputedStyle(e, pseudo).backgroundImage.matchAll(/url\("?([^")]+)"?\)/g)) backgrounds.add(url)
  }
  await Promise.all([...backgrounds].map(url => new Promise(done => {
    const img = new Image()
    img.onload = done
    img.onerror = () => { faults.push('background did not load: ' + url.split('/').pop()); done() }
    img.src = url
  })))
  const words = [...document.body.querySelectorAll('h1,h2,h3,p,span,li,small,b')].filter(e => !e.closest('.hidden-zone'))
  for (const e of words) {
    const r = e.getBoundingClientRect()
    if (!r.width) continue
    if (r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1) faults.push('words run off the sheet: ' + short(e))
    // Cut off by a card or panel that clips what does not fit.
    for (let box = e.parentElement; box && box !== document.body; box = box.parentElement) {
      if (getComputedStyle(box).overflow === 'visible') continue
      const b = box.getBoundingClientRect()
      if (r.bottom > b.bottom + 1 || r.right > b.right + 1) faults.push('words are cut off by their box: ' + short(e))
      break
    }
  }
  // Hidden zones are not drawn in an export, so read where the page puts them.
  for (const zone of document.querySelectorAll('.hidden-zone')) {
    const z = Object.fromEntries(['left', 'top', 'width', 'height'].map(k => [k, parseFloat(zone.style[k])]))
    for (const e of [...words, ...document.querySelectorAll('.qr')]) {
      const r = e.getBoundingClientRect()
      const across = Math.min(r.right, z.left + z.width) - Math.max(r.left, z.left)
      const down = Math.min(r.bottom, z.top + z.height) - Math.max(r.top, z.top)
      if (r.width && across > 2 && down > 2) faults.push('hidden on the stand (' + zone.textContent.trim() + '): ' + short(e))
    }
  }
  return [...new Set(faults)]
}'''


def size(page):
    """The sheet's size in millimetres, from --w and --h on its body."""
    w, h = page.evaluate('''() => ['--w', '--h'].map(v => parseFloat(document.body.style.getPropertyValue(v)))''')
    if not w or not h:
        raise SystemExit(f'{page.url}: the body does not set --w and --h')
    return round(w), round(h)


def render(browser, name, scale):
    page = browser.new_page(device_scale_factor=scale)
    page.goto((HERE / f'{name}.html').as_uri())
    w, h = size(page)
    page.set_viewport_size({'width': w, 'height': h})
    page.wait_for_load_state('networkidle')
    faults = page.evaluate(CHECKS)
    if faults:
        raise SystemExit(f'{name}: ' + '; '.join(faults))
    png = page.screenshot(type='png')
    page.close()
    return Image.open(io.BytesIO(png)).convert('RGB'), w


def with_bleed(img, pixels):
    """Extend every edge by mirroring it, so trimming never shows white."""
    wide = Image.new('RGB', (img.width + pixels * 2, img.height + pixels * 2))
    wide.paste(img, (pixels, pixels))
    wide.paste(ImageOps.mirror(img.crop((0, 0, pixels, img.height))), (0, pixels))
    wide.paste(ImageOps.mirror(img.crop((img.width - pixels, 0, img.width, img.height))), (img.width + pixels, pixels))
    wide.paste(ImageOps.flip(wide.crop((0, pixels, wide.width, pixels * 2))), (0, 0))
    wide.paste(ImageOps.flip(wide.crop((0, img.height, wide.width, img.height + pixels))), (0, img.height + pixels))
    return wide


def main():
    ask = argparse.ArgumentParser(description='Render the stand artwork pages to images.')
    where = ask.add_mutually_exclusive_group()
    where.add_argument('--print', dest='print_dir', metavar='DIR', help='print-size PNGs')
    where.add_argument('--proof', dest='proof_dir', metavar='DIR', help='1 px per mm PNGs')
    ask.add_argument('--scale', type=float, help='pixels per millimetre for --print (default 4)')
    ask.add_argument('--bleed', type=float, default=0, metavar='MM', help='bleed to add on every edge for --print')
    ask.add_argument('--only', nargs='+', choices=SHEETS, default=SHEETS, metavar='SHEET',
                     help='sheets to export; all of them if left out: ' + ', '.join(SHEETS))
    opts = ask.parse_args()
    if not opts.print_dir and (opts.scale or opts.bleed):
        ask.error('--scale and --bleed go with --print')
    target = pathlib.Path(opts.print_dir or opts.proof_dir or HERE.parent / 'artwork' / 'posters')
    target.mkdir(parents=True, exist_ok=True)
    scale = (opts.scale or 4) if opts.print_dir else 1
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for name in opts.only:
            img, mm = render(browser, name, scale)
            if opts.print_dir or opts.proof_dir:
                file = target / f'{name}.png'
                dpi = round(img.width / mm * 25.4)
                if opts.bleed:
                    img = with_bleed(img, round(opts.bleed * scale))
                img.save(file, dpi=(dpi, dpi))
            else:
                file = target / f'{name}.webp'
                img.save(file, 'WEBP', quality=76, method=6)
            print(file, img.size)
        browser.close()


if __name__ == '__main__':
    sys.exit(main())
