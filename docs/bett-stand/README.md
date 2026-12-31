# WhimsyLabs at Bett · stand 02

![Aisle view of the 3.5 m by 2 m stand](stand.png)

The [visitor tour](tour/README.md) uses this stand on the website at `/bett/`. The layout editor below also includes the original design.

## Stand artwork

The eight printed sheets of the split layout are HTML pages in `posters/`, drawn at one CSS pixel per millimetre. Run `npm run posters:assets` once, then open `posters/index.html` to see them side by side at the same scale.

The furniture stands in front of four of the sheets, so each of those pages ends with `hidden-zone` boxes. There are two kinds.

- A plain zone is never seen: the part of a wall sheet behind a table, or behind the open laptops. The export stops if any words or a QR code fall inside one. Every zone, of either kind, is worked out from the furniture in `layout.js` (`hiddenZones`), the same numbers the 3D stand is built from, and `npm test` fails if a page and the layout disagree.
- A `partly` zone is hidden from some places in the aisle and seen from others: the SafeLab wall below the top of the front table's screen, and the end of the right table front that the front table stands before. Words may go there if the sheet also says them somewhere always visible. A QR code may not.

The review board hatches plain zones in red and partly hidden ones in amber, and so does a page opened with `#zones` after its address. The hatching is never exported. If the furniture moves, change `layout.js` first.

| Page | Where it goes | Size in mm |
| --- | --- | --- |
| `sign-screen.html` | Back wall above the main screen | 1300 × 410 |
| `wall-school.html` | Left wall, WhimsyLabs for schools | 1440 × 1830 |
| `wall-safelab.html` | Right wall, SafeLab | 1800 × 1930 |
| `poster-laptops.html` | Back wall above the two laptops | 1300 × 1190 |
| `drape-vr.html` | Front of the left table | 1270 × 1020 |
| `drape-laptops.html` | Front of the right table | 1270 × 1020 |
| `drape-front.html` | Front table, the face towards the aisle | 560 × 720 |
| `drape-side.html` | Front table, the face towards the VR area | 510 × 700 |

After editing a page, run `npm run posters`. It writes the QR codes, pattern and glassware into `posters/generated/`, then renders each page into `artwork/posters/`, which the 3D stand loads. It needs Python with the packages in `posters/requirements.txt`. The export stops with a message if a font or picture fails to load, if words or a QR code run off the sheet or are cut off by a box, or if they sit in a hidden zone (`posters/checks.js`). It also records what each picture was made from in `artwork/posters/sheets.json`, so `npm test` fails when a page, a picture it draws, the shared stylesheet or the QR addresses change without a fresh export, when an exported picture is swapped by hand, or when the copy in `public/bett-stand/` is not the exported one. It also fails if a sheet prints an address other than the one its QR code opens. A new page in `posters/` is exported without further setup, and `npm test` fails until it is also on the review board, in the table above and loaded by the stand.

### Before printing

- Run `python posters/export.py --print <folder>`. The default scale of 4 gives about 100 dots per inch at full size. The export refuses a scale at which Chromium cannot draw the whole sheet (above about 6.5 for the SafeLab wall) and says the most that sheet allows. Add `--bleed 3` (or whatever the printer asks for, in millimetres) to extend every edge.
- The print file is a picture, not a vector file. The type, the QR codes, the glassware and the WhimsyLabs logo are drawn as vectors in the pages, so they are as sharp as the scale you export at. These pictures are not, and need full-resolution originals first: the product screenshots (530 to 1440 pixels wide; the experiment builder on the laptop poster is the softest, at about 24 dots per inch), the Funded by Ufi mark on the laptop poster and the SafeLab wall (940 pixels), the Kids Judge Bett badge on the left wall and the front table (713 pixels), the small Whimsycat on the left table front (274 pixels) and the line-drawing pattern behind the purple sheets. Ask the printer for a colour proof.
- The three QR codes lead to `/bett/`, `/bett/#safe` (the free pilot section) and `/free-virtual-labs/` (`posters/links.js`). `npm test` checks that this repository builds those pages and that section, but they must also be live on whimsylabs.ai before the sheets are printed: `npm run posters:live` fetches each address and fails until the live page is the one the sheet promises. Scan each printed proof with a phone.
- The table-front sheets are drawn for cloths of 1270 × 1020 mm, 560 × 720 mm and 510 × 700 mm. The 3D model shows them on panels a few centimetres smaller, inside the table frames. Confirm the real sizes with whoever supplies the tables.

The forklift and the spill kit on the SafeLab sheets, and Whimsycat, the microscope and the titration set on the school sheets, are the Unity models themselves. The loose glassware is drawn, in the style of the features page (`posters/assets.mjs`). Glass is drawn clear, with a coloured liquid inside (`fill` in the list of models). (The powder hopper tile uses a picture of the hopper in its warehouse instead, cropped from a small screenshot, so it needs a fresh capture before print.) `npm run posters:models` reads the FBX files and textures from the Unity project (`WHIMSY_UNITY`, or a `Whimsylabs-Main` folder next to this repository), draws each one in three.js with an ink outline and saves it in `artwork/models/`. Those pictures are committed, so `npm run posters` does not need Unity. To add a model, or to turn one, edit the list at the top of `posters/models.py`. The pictures are 600 to 1800 pixels wide, at least twice the size they are printed at.

The laptop screens are still drawn in `zones.js`, the Original design's artwork in `art.js`, and the central tour signs in `tour/graphics.js`. The Original design has no signs on the back wall.

From this folder, run `npm ci`, `npm test` and `npm run build`. Open `preview/index.html` in a WebGL 2 browser. The generated file embeds the assets and can be shared offline. No server, deployment or live headset is needed. Rebuild after editing the source.

## Compare the designs

**Split zones** opens by default. A purple sign above the large monitor carries the schools line, the right table front says who each product is for (primary, secondary and university for WhimsyLabs; colleges, universities and employers for SafeLab), and the side of the VR table faces visitors coming from the left. Facing the stand, the left laptop runs the education demo and the right laptop is for SafeLab. Their screen graphics are illustrative, using a lab still for education and a title card for SafeLab. Centre the poster and counter wrap on the gap between them. Only the SafeLab half is yellow, continuing onto the right wall.

Choose **Original** to see the blue and purple scheme from the same camera position. **Artwork** and both PNG export buttons follow the selected design.

## Review the layout

- **Walk past** keeps the side walls and fascia in place. Move the slider to compare approaches at a simulated eye height of 1.55 m, 2.20 m out from the stand. In **Options**, try the front monitor straight ahead and then turned 34° towards the left. The two monitors show the same WhimsyLabs still to suggest mirroring.
- **Aisle** and **Cutaway** allow orbit and zoom. They hide obstructing side walls as the camera moves. **Plan** looks straight down. Click a view again to reset it.
- **WhimsyLabs** and **SafeLab** face the respective side walls. **Artwork** gives flat PNG references for the marker drawing, posters and table fronts. **Save PNG** exports the current camera view.
- The number on the fascia is intentionally blank until entered in Options. Settings last until reload.

## Check before production

Only the 3.50 × 2.00 m footprint is confirmed. The model assumes a 2.50 m shell, 40 mm framing, four rear bays and two side bays each. Check the contractor’s actual dimensions, seams, fastening rules and fascia layout. Use approved removable sheets for the marker drawing. Keep permanent ink off the hired laminate.

| Part | Proposed dimensions in metres |
| --- | --- |
| Rear tables, each | 1.27 wide × 0.46 deep × 1.10 high |
| VR mirror table | 0.56 wide × 0.54 deep × 0.79 high |
| Monitor widths | 1.105 rear and 0.51 front |
| Centre poster | 0.70 × 0.86 |
| Original side panels and split design left panel | 1.44 × 1.83 |
| Split design right panel | 1.80 × 1.93 |
| WhimsyLabs sign above main monitor | 1.30 × 0.41 |
| Shared Education and SafeLab poster | 1.30 × 1.19, divided into two 0.65 m sections |
| VR table invitation on left side | 0.51 × 0.70 |
| VR floor marking | 1.16 × 1.06 |

The VR marking indicates a proposed stationary position only. Confirm actual headset requirements, reach, visitor circulation, accessibility and cable routing on site. The plan does not include people or claim a safe play boundary. Recheck table stability and equipment fit. Replace the centre artwork with the exact existing poster once measured. PNGs are visual references without bleed or print specifications.

## SafeLab credit

SafeLab is the [vocational project described by Ufi](https://ufi.co.uk/voctech-directory/safelab-virtual-process-training-for-chemical-and-manufacturing-industries/). In Split zones the credit appears above the SafeLab laptop and on the vocational wall panel. Original keeps the wall and counter credits. Use **Funded by** for this sole-funded project. The alternative **Supported by** is included only for comparison if the funding basis changes. The option in the viewer changes the Original design only. To change the mark on the split layout, edit `posters/wall-safelab.html` and `posters/poster-laptops.html`.

`Funded.png` and `Supported.png` are the unmodified PNG marks from [Ufi VocTech Trust’s official pack](https://ufi.co.uk/brand/). Retain the marks’ proportions, white space and placement when preparing print files. Check final proofs against [Ufi’s guidelines](https://ufi.co.uk/assets/uploads/Ufi_Communications_and_Brand_Guidelines_for_external_use_2024_v2.1.pdf) and the grant agreement. This study has no funder or contractor sign-off.
