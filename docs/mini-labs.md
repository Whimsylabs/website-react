# Free 3D practice

To create a new exercise, follow [Build a WhimsyLabs Three.js mini-lab](building-threejs-mini-labs.md). It walks through titration and microscopy from Unity capture to browser testing.

The [circuits](https://whimsylabs.ai/students/circuits/), [microscopy](https://whimsylabs.ai/students/microscopy/) and [titration](https://whimsylabs.ai/students/titration/) pages share `LabStudio`. Each opens with a look at the full school product, including automated grading and the teacher’s ability to audit marks through a 3D replay. The free exercises do not submit marks or record pupil replays. Each has a printable classroom question, a trial link for staff and an editable message for pupils.

## Circuits

Drag a lead or choose two terminals with taps, clicks or the keyboard. Click a lead or choose its endpoints again to remove it. The dotted guides draw possible routes. They never change the circuit. Any valid path counts, including reversed lamp connections. Light both lamps in series and in parallel to earn the sticker.

- Start at 3 V. For series, connect + to A1, A2 to B1 and B2 to −. Both lamps get 1.5 V and the supply reads 0.15 A. Tap the glass of A to open the only path.
- For parallel, connect + to A1 and B1, then connect A2 and B2 to −. Each lamp gets 3 V. The supply reads 0.60 A with both lamps and 0.30 A when A is out.
- Try a switch in place of one lead by connecting its two ends to S1 and S2. Flip the lever to open or close it. To switch both lamps together in parallel, put the switch between + and A1 and connect A1 to B1.

The independent browser model joins the terminals connected by ideal wires and the closed switch. It checks the resulting paths through two fixed 10 Ω loads. Voltage ranges from 0 to 6 V. Lamp glow is illustrative. A short across the supply pauses the output until the short is removed. The school circuits practical is in development. The gallery reuses the labelled school chemistry example pending the [physics recording](subject-media-requests.md#free-circuits-practice).

Run `node scripts/pack-circuits.mjs "<Unity project>"` with the same offline dependencies as microscopy to repack the visual parts. The two lamps share one 856-triangle model. The power supply and switch use another 925 triangles. The optical table and WhimsyCat are a single 44 KB WebP rendered in the existing Unity microscope room. A 35 × 44 table, a 0.36 m orthographic half-height and a 30° downward view match the 960 × 720 interaction frame. Only the poster is needed before enabling 3D. Export the poster from the lit parallel circuit at 6 V without a focus ring. No circuits code from the Unity project is included.

When capturing the circuits backdrop, tilt WhimsyCat’s head up 6° in the capture pose and bake the pose for the still. In the original pose the torso clips through the white of the eye on the viewer’s left. Check both eyes at full resolution before exporting. The glass and its reflections come from the 3D lamp. The page adds a soft glow when the lamp is powered and highlights the voltage label on hover or keyboard focus.

## Microscopy

Start at 2× and drag the coarse dial or the knob on the model. Centre a cell by dragging the view. Select 4× or 10× with the turret or objective controls. Adjust fine focus and illumination, then save the view. Repeat with the other specimen. Saving retains the dial and slide positions in React state for a side-by-side comparison. Resetting or closing the exercise clears the saved views. The arrows, scroll wheel and touch controls use the same state.

The eight-second silent camera tour shows the microscope bench in the Unity scene `Assets/Scenes/Prototyping/Microscope Active Testing.unity`. The interactive version places 2,828 triangles from the instrument’s existing low-detail parts over a matching capture of the room. The eyepiece uses the three original onion and potato artwork layers at different simulated focus depths. It is an illustration of focus and field of view. Dial positions are relative, so the activity cannot be used to measure actual cell dimensions.

The [media brief](subject-media-requests.md#free-microscopy-practice) requests a slide preparation recording and matching teacher evidence. The builder and replay currently show labelled examples from chemistry.

To repack an existing Unity export, install the offline dependencies in `docs/virtual-booth` and run `node scripts/pack-microscope.js "<capture directory>" "<Unity project>"` from the website root with FFmpeg on the path. The capture uses `scope.json` with camera, target and positioned mesh parts, `still.jpg`, `bench.jpg` and `tour/0000.jpg` through `tour/0191.jpg`. Keep the capture and helper in the private workspace. The checked-in web assets are sufficient to build the site.

## Homepage

Static links and their illustrations are present in the HTML. `HomeModel` waits for intersection and a visible document before importing Three.js. It retains the static artwork for recognised crawlers, automated browsers, reduced motion and Save-Data. Identification by user agent cannot recognise every client. Do not use this as an access control. The optional enhancement uses one 256 × 256 WebGL buffer shared by the microscope, lamp, flask and worked dilution example. Rendering stops at rest. The bulb, microscope geometry and renderer are cached for the challenges.

The homepage transfer measured about 160 KB of compressed JavaScript on first intersection. Enabling circuits costs about 193 KB on a cold visit, including the shared renderer, activity code, styles and table. On a cold visit, activating microscopy adds the bench (26 KB), the onion layers (215 KB) and the activity code plus shared 3D code. The potato layers (160 KB) load when selected. The 941 KB video is separate and only requested on play. Run `node scripts/check-mini-labs.js` after a full build to verify routes, media and bundle separation.

## Titration

The [titration page](https://whimsylabs.ai/students/titration/) is a static page in each site language. Use the local preview until these changes ship. Share the page from the top so teachers see the full laboratory sandbox, the experiment builder and a pupil replay. The `#full-lab` and `#mini-lab` anchors lead to the product overview and the endpoint challenge respectively. Three.js loads only when a visitor enables the challenge. Pupils can edit and copy a note with the overview and class trial links. The page never sends the note.

## What pupils see

- The 3D exercise starts at 24.00 mL on a burette that originally read zero. Hydrochloric acid goes into an alkaline sample with phenolphthalein. The seventh 0.05 mL drop makes the mixture colourless after swirling. Closing the tap leaves any falling drop in flight. Extra acid is also colourless.
- This is a fixed practice problem. Flow timing, mixing, the magnified scale and endpoint feedback are simplified. The free exercise stops dispensing at 25.00 mL. The full product handles preparation, chemistry, repeat trials, guidance, teacher replay and assessment.
- The first third of the drag and slider travel covers 0–10°. One wheel notch, one arrow step or a tap on a closed valve opens it to 2°, about one drop every 1.8 seconds. Small trackpad movements accumulate before the valve turns.
- The printable question works independently of WebGL. The Ofqual article uses its own diagram for the reverse colour change when adding alkali, then asks pupils to predict what changes when the burette holds acid.
- The silent clip shows the workbench and the swirling flask in a running Unity lesson. The gallery also shows the experiment builder and teacher replay on request. The [media brief](subject-media-requests.md#free-titration-practice) covers a longer pupil-view demonstration.

## Source and reuse

The private Unity project contains `Assets/Scenes/Prototyping/Public Lab Studio.unity`. The original tutorial and the build scene list stay unchanged. The copy binds the nested burette that owns the solution and opens the two downstream tube ports. The main valve controls the flow.

The fixed view bakes the room, atlas materials, glassware and WhimsyCat into a WebP image. The browser uses the same camera, the existing burette tap FBX at LOD1, five radius and height measurements from the receiver and procedural liquid. The web scene contains 3,654 triangles including the drop pool. The camera and motion are checked against Unity in the model tests.

Both versions show a fading ring when a drop hits the liquid. In Unity, the shared analytical surface shader gets a local impact point from the container after it accepts a liquid packet. The reflection fades over half a second. It leaves the simulated volume, meniscus and chemistry unchanged.

Keep all browser assets public-safe. Anyone can recover downloaded meshes and scripts. Keep Unity builds, source FBXs, scenes, project scripts and lesson data in the private project. Use a low-poly FBX for new authored props. Share `labRenderer.js`, the Three.js dependency and the same media URLs across languages and future labs. A new lab only needs its own scene and controls, practice model, learning copy and tests. Keep language-specific instructions in HTML.

## Regenerate media

1. Use a clean, isolated working copy of the private Unity project. Batch play mode can reserialise project settings and shared assets. Review the diff afterwards. The existing studio scene is ready to film. If recreating it, run Unity in batch mode with `-executeMethod StudioLabAuthoring.Build -quit` first.
2. In the private project run Unity with `-batchmode -force-d3d11 -executeMethod StudioLabAuthoring.Film`. The method exits the editor after 312 frames. Leave graphics enabled and omit the quit flag. Check for a `STUDIO_RIPPLE` peak above 0.5 and a final value of zero, the `STUDIO_END_READING` line and a successful exit. Review the pink still, the empty bench and the footage under `Temp/StudioReview`. Save the 13-second source outside Unity's temporary directory before reopening the editor.
3. From the website root run `node scripts/pack-titration.js "<Unity project>/Temp/StudioReview"` with FFmpeg on the path. Only the small generated geometry JSON and four media files belong in the site.
4. Run `npm test -- --watchAll=false --runInBand`, `npm run build-static` and `node scripts/check-mini-labs.js`. Serve `build` as a multi-page site. Check that the room stays aligned as the window resizes. Verify keyboard, mouse, touch, reduced motion and the fallback on a device without WebGL 2.

## Download checks

The December capture adds a 25 KB video poster and a lazy 26 KB activity preview. Enabling 3D requests about 174 KB with gzip, including the bench and both JavaScript chunks. The 10-second video is about 1.07 MB and loads on request. Opening the builder or replay reuses an existing image of 137 KB or 89 KB respectively. These figures exclude the site's shared HTML, styles and startup code. Use the verification script to remeasure after export.

The static build excludes generated speech listed in the four narration manifests and the 51 earlier blog tracks omitted by a partial regeneration. Original masters remain in `public/audio`. Put any new recorded audio outside the generated speech paths. Video sound and on-device accessibility tools have separate controls.
