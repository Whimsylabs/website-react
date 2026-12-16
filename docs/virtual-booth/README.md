# WhimsyLabs virtual booth

A standalone English Three.js prototype for teachers exploring Bett from home. It makes no claim about exhibiting in person. It has its own build and dependencies, with no changes to the site routes or production bundle.

## Run it

Open `preview/index.html` directly after building. The lab, illustrations, controls and renderer are embedded. The four links out to WhimsyLabs need an internet connection.

To rebuild, use Node 22 and a local checkout of `Whimsylabs-Main` beside `website-react`. Set `WHIMSY_UNITY` to the Unity project root if the checkout is elsewhere. No running Unity Editor is needed.

```powershell
Set-Location docs/virtual-booth
npm.cmd ci
npm.cmd run build
npm.cmd test
npm.cmd run preview
```

The preview server listens on [127.0.0.1](http://127.0.0.1:4177/). Set `PORT` to change the port. The build writes the standalone HTML and a full-size illustration to the ignored `preview` folder. The HTML contains derived geometry and textures. Treat it as an internal preview until approved for publication.

## Try the booth

- Drag across the bench or use the left and right arrows. Open a station with a click, tap or keyboard. Escape returns to the bench. The animation control also follows the initial reduced-motion setting.
- In titration, begin near the endpoint. Compare three double drops and a single drop with four double drops. Stop on the first lasting pale pink. The simplified activity uses fixed volumes.
- In circuits, disconnect lamp A in series and then in parallel. Check the path through B in both cases.
- Choose WhimsyCat to review the last 80 actions in the current tab. Each step shows an observation and a prewritten reflection prompt. Reload to clear the history. There is no chat field, account, tracking or AI service in the prototype.

## Unity sources

`unity.mjs` reads selected FBX meshes, materials and textures from the local Unity project. It packages a subset of the mesh data at build time. Source FBX files stay in Unity.

- `Assets/3D models/Whimsycat.fbx` supplies the original geometry, Head weights and Blink blend shape. The unlit palette comes from `Assets/Textures/Color_schemes.png` and the icon from `Assets/Textures/UI/WhimsycatFace.png`.
- The burette, tap, conical flask, test tubes, rack and filament bulbs come from the Glassware, Equipment and Circuitry folders under `Assets/3D models`.
- Bookcases, plants, pots, trailing ivy and banner artwork come from `Assets/Laboratories/Magic Lab`. The room, central bench and wiring are arranged for this booth. Web materials approximate the Unity glass and lights.
- `poster.mjs` renders the same geometry at build time for the illustrated fallback. This keeps both activities usable without WebGL 2.

The booth models short examples only. The assessment link leads to the product information. The two teaching links go to the chemistry and physics pages. The student challenges returned HTTP 404 on the live site on 12 December 2026, so check them again before linking directly.

## Lightweight activity for a subject page

After running the preview server, open [the titration example](http://127.0.0.1:4177/try/) using the port shown by the server. Use HTTP for this example. Only the standalone booth supports opening the HTML file directly.

The example uses the same exercise, geometry and camera as the booth. At build time the renderer saves a view of the room without the apparatus and three illustrated states of the experiment. Visitors start with the colourless state and can complete the whole exercise using the regular HTML controls. Choosing **Inspect in 3D** loads the viewer, a small set of meshes and the empty bench. The transparent foreground draws only when the angle or state changes. Switching back to the picture releases the renderer. The interactive model has 4,412 triangles compared with 79,674 in the whole booth.

The build reports separate transfer sizes for initial load, optional 3D and each additional state. The local server compresses text with gzip. Measure the final deployment separately, including the rest of the site. Use the same viewer and models across languages.

### The website exercise

The [website mini-lab](../mini-labs.md) uses a separate Unity studio capture, direct tap controls and a swirling flask. It starts with acid in the burette. The exercise in this directory remains the earlier booth experiment.

- Link to `/students/titration/` to show the full sandbox first. The `#mini-lab` section offers a simplified 3D endpoint exercise starting at 24.00 mL. The separate booth prototype above still uses its original example.
- Keep a visible activity name, purpose, interaction instructions, access requirements, outcome and links in the static HTML for every language. Use the site's existing LearningResource schema in `scripts/metadata-injector.js` and describe the same activity there. Check the final canonical URL returns HTTP 200 and allows indexing. Both local previews deliberately use `noindex`.
- Check a repeatable, unbranded question such as “Where can I practise spotting a titration endpoint for free, turn the apparatus in 3D and see what one extra drop does?” Record whether each answer links to the right activity, describes it accurately and suggests trying it. Measure opens and completions separately. Search impressions alone do not show whether someone tried it.
