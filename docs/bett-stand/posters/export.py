"""Render the stand artwork pages to images.

One CSS pixel is one millimetre, so the scale sets the print resolution:
scale 4 is about 100 dots per inch at full size.

    python posters/export.py                  textures for the 3D stand (artwork/posters/*.webp,
                                              three quarters of a pixel per millimetre)
    python posters/export.py --proof DIR      1 px per mm PNGs for a quick look
    python posters/export.py --print DIR      print-size PNGs in DIR (scale 4, or --scale N)
    python posters/export.py --print DIR --bleed 5
                                              the same with 5 mm of bleed on every edge

Every sheet is checked before it is saved. The export stops if a picture or
font did not load, if words run off the sheet or out of their card, or if
words or a code to scan lie in a part that the stand's furniture hides.
It also refuses a scale at which Chromium cannot draw the whole sheet.
"""
import argparse
import hashlib
import io
import json
import math
import pathlib
import re
import sys

from PIL import Image, ImageOps
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
# Every page in this folder is a sheet, except the review board.
SHEETS = sorted(p.stem for p in HERE.glob('*.html') if p.stem != 'index')
# The pictures opened here are this script's own renders, up to 56 megapixels.
Image.MAX_IMAGE_PIXELS = None

# Runs in the page and returns a list of faults, each a short sentence.
CHECKS = (HERE / 'checks.js').read_text('utf8')
MANIFEST = HERE.parent / 'artwork' / 'posters' / 'sheets.json'
# Pixels per millimetre of the textures for the 3D stand. In the tour's closest
# views three quarters reads the same as full size, for 30% less to download.
TEXTURE = .75
# What every sheet is made from, besides its own page and the pictures it
# draws. posters.test.js reads the same list.
SHARED = json.loads((HERE / 'sources.json').read_text('utf8'))
# Pictures a page draws from outside this folder. Those in generated/ are
# written by assets.mjs, which is in the shared list.
PICTURE = re.compile(r'(?:src="|url\()(\.\./[^")]+)')
TEXT = {'.html', '.css', '.js', '.mjs', '.json', '.svg'}
# Chromium leaves the foot of a screenshot blank, without an error, somewhere
# above 155 million pixels. Stay under that.
MOST_PIXELS = 150e6


def fingerprint(name):
    """A hash of the sources of one sheet, the same on every machine."""
    page = (HERE / f'{name}.html').read_text('utf8')
    digest = hashlib.sha256()
    for file in [f'{name}.html', *SHARED, *sorted(set(PICTURE.findall(page)))]:
        data = (HERE / file).read_bytes()
        # Text may be checked out with either line ending. Pictures are bytes.
        digest.update(data.replace(b'\r\n', b'\n') if pathlib.Path(file).suffix in TEXT else data)
    return digest.hexdigest()[:16]


def digest_of(file):
    return hashlib.sha256(file.read_bytes()).hexdigest()[:16]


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
    if w * h * scale * scale > MOST_PIXELS:
        most = math.floor(math.sqrt(MOST_PIXELS / (w * h)) * 10) / 10
        raise SystemExit(f'{name}: at scale {scale:g} this sheet is more than Chromium draws whole. '
                         f'Use --scale {most:g} or less, and ask the printer to enlarge it.')
    page.set_viewport_size({'width': w, 'height': h})
    page.wait_for_load_state('networkidle')
    faults = page.evaluate(CHECKS)
    if faults:
        raise SystemExit(f'{name}: ' + '; '.join(faults))
    png = page.screenshot(type='png')
    page.close()
    return Image.open(io.BytesIO(png)).convert('RGB'), w, h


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
    ask.add_argument('--bleed', type=float, metavar='MM', help='bleed to add on every edge for --print')
    ask.add_argument('--only', nargs='+', choices=SHEETS, default=SHEETS, metavar='SHEET',
                     help='sheets to export; all of them if left out: ' + ', '.join(SHEETS))
    opts = ask.parse_args()
    if not opts.print_dir and (opts.scale is not None or opts.bleed is not None):
        ask.error('--scale and --bleed go with --print')
    if opts.scale is not None and not 1 <= opts.scale <= 12:
        ask.error('--scale is pixels per millimetre, from 1 to 12')
    if opts.bleed is not None and not 1 <= opts.bleed <= 50:
        ask.error('--bleed is millimetres on every edge, from 1 to 50')
    target = pathlib.Path(opts.print_dir or opts.proof_dir or HERE.parent / 'artwork' / 'posters')
    target.mkdir(parents=True, exist_ok=True)
    scale = (opts.scale or 4) if opts.print_dir else 1
    exported = {}
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for name in opts.only:
            img, mm, tall = render(browser, name, scale)
            if opts.print_dir or opts.proof_dir:
                file = target / f'{name}.png'
                dpi = img.width / mm * 25.4
                if opts.bleed:
                    img = with_bleed(img, round(opts.bleed * scale))
                img.save(file, dpi=(dpi, dpi))
            else:
                file = target / f'{name}.webp'
                img = img.resize((round(mm * TEXTURE), round(tall * TEXTURE)), Image.LANCZOS)
                img.save(file, 'WEBP', quality=76, method=6)
                exported[name] = {'w': mm, 'h': tall, 'source': fingerprint(name), 'picture': digest_of(file)}
            print(file, img.size)
        browser.close()
    if exported:
        # posters.test.js compares this with the pages and pictures, so a page
        # or picture changed without a fresh export, a sheet of the wrong size
        # or an exported picture swapped by hand fails the tests.
        known = json.loads(MANIFEST.read_text('utf8')) if MANIFEST.exists() else {}
        known = {name: known[name] for name in SHEETS if name in known} | exported
        MANIFEST.write_text(json.dumps(dict(sorted(known.items())), indent=2) + '\n', 'utf8')


if __name__ == '__main__':
    sys.exit(main())
