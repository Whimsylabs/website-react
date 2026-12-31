"""Draw the Unity models used on the posters as cut-out pictures.

    python posters/models.py            every model, into artwork/models/
    python posters/models.py forklift   only the ones named
    python posters/models.py --to DIR   somewhere else, to try a new view
    python posters/models.py --inspect "3D models/Glassware/Beaker/Beaker.fbx"
                                        the meshes and materials in a file

The FBX files and textures are read in place from the Unity project
(WHIMSY_UNITY, or a Whimsylabs-Main folder next to this repository). The
pictures are committed, so exporting the posters does not need Unity.
"""
import argparse
import base64
import io
import os
import pathlib
import subprocess
import sys

from PIL import Image
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
STAND = HERE.parent
UNITY = pathlib.Path(os.environ.get('WHIMSY_UNITY') or STAND.parents[2] / 'Whimsylabs-Main') / 'Assets'
ATLAS = 'Textures/Color_schemes.png'
SAFELAB = '3D models/SafeLabs/'
GLASS = '3D models/Glassware/'
STAND_FBX = '3D models/Equipment/Retort_Stand_System.fbx'
STEEL = '#8d93a8'

# Each model: the parts to stand together (height in metres, position in metres
# on the ground, rotation in degrees), which texture each material name starts
# with, the view, the width of the picture in pixels and the width of its ink
# outline. even=True lights the model as the 3D stand does, almost unshaded.
# Materials named Glass are drawn see-through. `liquids` gives a colour to the
# model's own liquid meshes by name, and `fill` fills a vessel that has none,
# up to a share of its height.
MODELS = {
    'whimsycat': dict(
        parts=[dict(file='3D models/Whimsycat.fbx', height=1, only='^Whimsycat$', rotation=[0, 180, 0])],
        textures={'': ATLAS},
        yaw=-30, pitch=10, width=1400, line=0, even=True),
    'forklift': dict(
        parts=[dict(file='Prefabs/Ginger/Forklift/Forklift2.fbx', height=2.2)],
        textures={'Forklift': 'Prefabs/Ginger/Forklift/ForkliftBaseColor4k.png'},
        yaw=-52, pitch=10, width=1800, line=16),
    'microscope': dict(
        parts=[dict(file='3D models/Equipment/Mircoscopes/Table_Stereo_Microscope.fbx', height=.4, only='^LOD0_')],
        textures={'Color_schemes': ATLAS},
        yaw=-40, pitch=12, width=1400, line=12),
    'glassware': dict(
        parts=[
            dict(file=GLASS + 'BeakerLiquid.fbx', height=.13, only='^Beaker$', position=[-.14, 0, .03],
                 fill=dict(colour='#f7a41a', level=.55)),
            dict(file=GLASS + 'ErlenFlask_empty.fbx', height=.2, position=[0, 0, -.03], fill=dict(colour='#7a50e6', level=.42)),
            dict(file=GLASS + 'RoundBottomFlask.fbx', height=.17, position=[.14, 0, .04], fill=dict(colour='#ec469f', level=.4)),
        ],
        textures={},
        yaw=-12, pitch=12, width=1600, line=10),
    'round-flask': dict(
        parts=[dict(file=GLASS + 'RoundBottomFlask.fbx', height=.17, fill=dict(colour='#ec469f', level=.4))],
        textures={},
        yaw=-12, pitch=12, width=600, line=8),
    # The stand and its clamp are one file, posed apart for the game, so they
    # are placed as two parts: the rod through the boss head, the burette in
    # the clamp's fingers, its tip just above the flask on the base.
    'titration': dict(
        parts=[
            dict(file=STAND_FBX, height=.765, only='^Retort_Stand_LOD0$', rotation=[-90, 0, 0], position=[.085, 0, 0],
                 colours={'': STEEL}),
            dict(file=STAND_FBX, height=.15, rotation=[-90, 0, 0], position=[.1, .5, 0], colours={'': STEEL},
                 only='^(Boss_head|Three_finger_clamp_static|Three_finger_clamp_gripper[12]|Thumb_screw_clamp_[12]|Thumb_screw_[12])_LOD0$'),
            dict(file=GLASS + 'Burette/Burette_glass.fbx', height=.8, only='_LOD0$', position=[.2, .15, 0],
                 liquids={'^Liquid': '#1cb4ff'}),
            dict(file=GLASS + 'Burette/Burette_tap.fbx', height=.06, only='_LOD0$', position=[.2, .28, .02],
                 colours={'White': '#f4f4f8', 'Blue': '#2f6fe0'}),
            dict(file=GLASS + 'ErlenFlask_empty.fbx', height=.15, position=[.2, .012, 0], fill=dict(colour='#ec469f', level=.35)),
        ],
        textures={},
        yaw=-25, pitch=8, width=1100, line=9),
    'spill-kit': dict(
        parts=[
            dict(file='3D models/Furnature/205L_Drum.fbx', height=.88, only='_LOD0$', position=[0, 0, 0]),
            dict(file=SAFELAB + 'AFrame_Sign.fbx', height=.6, only='_LOD0$', position=[.62, 0, .32], rotation=[0, 20, 0]),
            dict(file=SAFELAB + 'Traffic_Cone.fbx', height=.5, only='_LOD0$', position=[-.58, 0, .3]),
        ],
        textures={'Color_schemes': ATLAS, 'Atlas': ATLAS},
        yaw=-24, pitch=12, width=1600, line=14),
}


def data_url(path, largest=2048):
    """A texture as a data URL, shrunk so the page is not sent 4k images."""
    img = Image.open(path).convert('RGBA')
    if max(img.size) > largest:
        img.thumbnail((largest, largest), Image.LANCZOS)
    out = io.BytesIO()
    img.save(out, 'PNG')
    return 'data:image/png;base64,' + base64.b64encode(out.getvalue()).decode()


def job(spec):
    parts = [{**p, 'fbx': base64.b64encode((UNITY / p['file']).read_bytes()).decode()} for p in spec['parts']]
    textures = {name: data_url(UNITY / file) for name, file in spec['textures'].items()}
    return {**spec, 'parts': parts, 'textures': textures, 'line': spec.get('line', round(spec['width'] / 150))}


def main():
    ask = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ask.add_argument('names', nargs='*', help='models to draw; all of them if none is named')
    ask.add_argument('--to', type=pathlib.Path, default=STAND / 'artwork' / 'models')
    ask.add_argument('--inspect', nargs='+', metavar='FBX', help='list the meshes and materials of FBX files, by their path under Assets')
    args = ask.parse_args()
    unknown = [n for n in args.names if n not in MODELS]
    if unknown:
        sys.exit(f'No model called {", ".join(unknown)}. There are: {", ".join(MODELS)}')
    if not UNITY.is_dir():
        sys.exit(f'The Unity project was not found at {UNITY.parent}. Set WHIMSY_UNITY to its folder.')

    bundle = HERE / 'generated' / 'models.bundle.js'
    bundle.parent.mkdir(exist_ok=True)
    subprocess.run(['npx', 'esbuild', str(HERE / 'models.js'), '--bundle', '--format=iife', '--log-level=warning',
                    f'--outfile={bundle}'], cwd=STAND, check=True, shell=os.name == 'nt')
    args.to.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        page = browser.new_page()
        page.on('pageerror', lambda e: print('page error:', e))
        page.add_script_tag(path=str(bundle))
        for file in args.inspect or []:
            print(file)
            for found in page.evaluate('fbx => describeModel(fbx)', base64.b64encode((UNITY / file).read_bytes()).decode()):
                print('  ', found['mesh'], found['size'], found['materials'])
        if args.inspect:
            browser.close()
            return
        for name in args.names or MODELS:
            png = page.evaluate('spec => renderModel(spec)', job(MODELS[name]))
            img = Image.open(io.BytesIO(base64.b64decode(png.split(',', 1)[1])))
            target = args.to / f'{name}.webp'
            img.save(target, 'WEBP', quality=90, method=6)
            print(target, img.size)
        browser.close()


if __name__ == '__main__':
    main()
