# Build a WhimsyLabs Three.js mini-lab

A mini-lab lets a pupil make one practical decision and see what happens. In titration, they have to close the tap in time. In microscopy, they have to decide whether the image is sharp enough to save. The trick is to **capture the room once and render just the parts the pupil can change**.

This is a hands-on guide for the website repository. For the existing exercises, capture notes and media sizes, see [Free 3D practice](mini-labs.md).

## 1. Try both examples locally

From the website root, install the root dependencies with `npm ci` if needed, then run `npm start`. The checked-in assets are enough. Unity is only needed for new captures or changes to the original apparatus.

| Open | Try | Watch for |
| --- | --- | --- |
| [Titration](http://localhost:3000/students/titration/#mini-lab) | Enable 3D, start swirling, open the tap slightly, close it as a drop falls and record. | Closing the tap stops new drops. The one already falling still reaches the flask. |
| [Microscopy](http://localhost:3000/students/microscopy/#mini-lab) | Enable 3D, focus the onion at 2×, centre a cell, change to 4×, fine-focus and save. Repeat with potato. | A sharp image at 2× still prompts a change of objective. Saving both specimens completes the exercise. |

Open the browser's Network panel with cache disabled and reload a student page. The preview should appear before the interactive code. Enabling the activity fetches the bench and the code. Playing the gallery film is a separate action.

## 2. Choose what to build

Before opening Unity, write a sentence like “The pupil adjusts ___, observes ___ and succeeds when ___.” Then specify one plausible wrong answer. This determines which state you need to keep.

| Layer | Titration | Microscopy |
| --- | --- | --- |
| Fixed background | Room, glassware and cat | Room and bench with the instrument removed |
| Three.js | Tap, growing and falling drops, liquid and ripple | Microscope body, dials, stage and turret |
| HTML and CSS | Scale, accessible tap control, swirl button and feedback | Eyepiece artwork, knobs, objective buttons and saved views |
| Hidden state | Reading, landed volume and mixed volume can differ | Sample, focus, light, objective, stage and saved settings |
| Misleading shortcut | Colourless can mean overshot | A bright image can still be out of focus |

For a **new instrument**, start from microscopy if each control directly sets a value. Start from titration if the experiment keeps changing after the pupil releases a control. For a passive homepage illustration, see [HomeModel.js](../src/Components/miniLabs/HomeModel.js) instead. It has a different loading policy.

## 3. Write the science first

Keep the rules in a plain JavaScript module with no renderer, DOM or translated strings. Give it an initial state, allowed actions, observable values and a completion rule. Return keys such as `mixFirst` so the language files own the wording.

### Titration — time matters

Follow [titrationModel.js](../src/Components/miniLabs/titrationModel.js) → [titrationScene.js](../src/Components/miniLabs/titrationScene.js) → [Endpoint.js](../src/Components/miniLabs/Endpoint.js).

1. `prepare()` starts the reading at 2400 hundredths of a millilitre. One drop adds 5. Seven drops take the reading from 24.00 to 24.35 mL.
2. `turn()` changes the angle. `advance(state, dt)` uses seconds to release, land and mix drops. Swirling affects mixing. Keep these events separate or a pupil can record a drop before it lands.
3. `pinkFraction()` controls the visual. `record()` checks the actual state. A closed, settled flask at 24.35 succeeds. At 24.40 it is also colourless but the result is `late`.
4. React keeps the running model in a ref. `perform()` applies an action, synchronises the visible snapshot and requests a frame. The renderer calls `sync()` after drawing so React only updates when a displayed value changes.

**Try a change.** In [titrationModel.test.js](../src/Components/miniLabs/titrationModel.test.js), add this test alongside the existing imports. It isolates the marking decision from the animation.

```js
test('two clear flasks can earn different results', () => {
  const results = [ENDPOINT, ENDPOINT + 5].map(volume => {
    const s = { ...prepare(), reading: volume, landed: volume, mixed: volume };
    expect(pinkFraction(s)).toBe(0);
    record(s);
    return s.result;
  });
  expect(results).toEqual(['success', 'late']);
});
```

Keep the separate timed tests too. They check whether a pupil actually has time to stop the tap at different frame rates.

### Microscopy — settings determine the view

Follow [microscopeModel.js](../src/Components/miniLabs/microscopeModel.js) → [Microscope.js](../src/Components/miniLabs/Microscope.js) → [microscopeScene.js](../src/Components/miniLabs/microscopeScene.js).

1. React owns the settings. Each change copies the latest state into a ref and requests a frame. Dragging the knob and using its accessible control must change the same value.
2. `optics()` computes the focus level as `coarse + fine / 10`. It returns a hint, readiness and three blur values. The eyepiece stacks bottom, middle and top WebPs at different simulated depths.
3. At the starting light of 65, try onion with coarse 60, fine −8 and 4×. The level is 59.2. For potato try coarse 38 and fine −9, giving 37.1. These are relative dial settings, not cell measurements.
4. `record()` saves settings for a sharp specimen. The comparison can reconstruct each view without storing a screenshot. The scene animates only the turret between positions. Reduced motion snaps it into place.

**Try a change.** To add a specimen, supply three matching layers, extend the sample list and focus targets, and initialise one empty saved slot per specimen. Check the two-view comparison layout, labels, packer and asset checks. Test that saving the same slide twice cannot finish the challenge.

## 4. Capture and pack the artwork

Use the existing WhimsyLabs models. Keep the Unity project, FBXs, lesson data and raw captures private. Treat anything the browser downloads as public.

1. Frame the interaction at **4:3**. Lock the camera, lighting and transforms. Save the eye position, target, vertical field of view and the pivots of moving parts.
2. Capture a complete still for `preview.webp`. Without moving the camera, hide everything the browser will draw and capture `bench.webp`. If the tap is visible in both, the first turn reveals a ghost handle.
3. Export only the low-detail parts that need to move. Keep their positions relative to the captured camera. For a knob, put the pivot on its shaft. For a liquid, a short vessel profile can be enough.
4. Record the separate **16:9** gallery film and poster. Keep instructions in HTML so the same media works in every language.

### Repack existing captures

These commands overwrite generated assets. Use the matching capture format and review the diff. Run from the website root with FFmpeg on PATH. Replace the example paths with local directories.

```powershell
node scripts/pack-titration.js "C:\captures\StudioReview"

npm ci --prefix docs/virtual-booth
node scripts/pack-microscope.js "C:\captures\scope" "C:\Github\Whimsylabs-Main"
```

| Packer | Capture inputs | Website outputs |
| --- | --- | --- |
| [Titration](../scripts/pack-titration.js) | `props.json`, `pose.json`, `pink.png`, `stage.png`, numbered JPEGs in `movie/` | `apparatus.json` and four files in `public/labs/titration/` |
| [Microscope](../scripts/pack-microscope.js) | `scope.json`, `still.jpg`, `bench.jpg`, `tour/0000.jpg` through `0191.jpg`, Unity colour atlas and specimen layers | `microscope.json`, four base media files and six layers in `public/labs/microscopy/` |

Both JSON outputs live in [miniLabs](../src/Components/miniLabs/). The packers expect specific private exports. They cannot turn an arbitrary FBX into a working exercise. For a new instrument, copy the closer packer and change its part names, pivots, units and validation.

**Check the coordinate conversion once.** The titration packer negates Unity Z and reverses triangle winding. It scales tap vertices by 100,000, while the microscope uses 10,000. Match the decoder to the packer. See [microscopeObject.js](../src/Components/miniLabs/microscopeObject.js) for camera reconstruction and [benchParts.js](../src/Components/miniLabs/benchParts.js) for shared helpers.

## 5. Connect React to Three.js

[LabStudio.js](../src/Components/miniLabs/LabStudio.js) renders the instructions, film poster, practice preview and teacher links in static HTML. Its enable button imports the activity and decodes the bench in parallel. Keep Three.js and geometry imports behind that boundary.

Use the same `.wl-window` for the bench, transparent canvas and controls. Use percentage positions relative to this window for fixed-camera hit targets. For example, a shaft at pixel (240, 360) in a 960 × 720 capture is at left 25%, top 50%. Centre the control there with `translate(-50%, -50%)`. Give it a keyboard-accessible HTML equivalent and a visible focus indicator.

A scene factory returns five fields to [mountRenderer](../src/Components/miniLabs/labRenderer.js). This example adapts an existing dial with a pivot already positioned on its shaft. The caller supplies the scene, camera and dial. The model holds a numeric `degrees` value.

```js
function dialScene(scene, camera, dial) {
  const target = s => -s.degrees * Math.PI / 180;
  let angle = dial.rotation.z;
  return {
    scene, camera,
    advance(s, dt) {
      const delta = target(s) - angle;
      angle += Math.sign(delta) * Math.min(Math.abs(delta), 4 * dt);
    },
    update(s, reduced) {
      if (reduced) angle = target(s);
      dial.rotation.z = angle;
    },
    moving: s => Math.abs(target(s) - angle) > 0.0001,
  };
}
```

- In a React effect, mount with `mountRenderer(canvas.current, () => dialScene(scene, camera, dial), model, sync, onFailure)`. Create fresh scene resources inside the effect. Catch initialisation errors and call `onFailure()`. Return a cleanup function that calls the returned controller’s `dispose()`.
- Change the model, then call `controller.request()`. The first frame after idle has zero elapsed time. The renderer advances time on subsequent frames while `moving()` is true. It caps a time step at 80 ms. Avoid a second animation loop.
- Use a no-op for `sync` when React already owns the settings. For timed exercises synchronise only the readouts that changed. Reuse meshes across frames. Dispose any additional textures and input listeners you own.
- The default activity component receives `copy`, `language`, `retry`, `onResult` and `onFailure`. Report `onResult('success')` on completion and `onResult('')` on reset. LabStudio awards the sticker once. The free activity does not submit a school grade or create a teacher replay.

## 6. Register a new activity

Choose a single slug, for example `balance`. Use it consistently for the challenge ID, folder, route, translations and chunk name. Search for `microscopy` and `MicroscopyChallengePage` to find the matching entries.

1. **Activity.** Add the component, model, scene and tests in `src/Components/miniLabs/`. Put `preview.webp`, `bench.webp`, `tour.webp` and `tour.mp4` in `public/labs/balance/`. Add an entry to `activities` in LabStudio with the correct subject and measured movie duration. The example assumes an eight-second film.

   ```js
   balance: {
     subject: '/physics/', duration: '0:08',
     load: () => import(/* webpackChunkName: "balance" */ './Balance'),
   },
   ```

2. **Copy.** Add the challenge to [students.json](../src/i18n/students.json) in `en`, `es`, `fr`, `de` and `jp`. Add the studio JSON and a branch in [studioWords.js](../src/i18n/studioWords.js). Check inherited strings for chemistry-specific wording. Include the task, controls, hints, error fallback and printable extension.
3. **Page.** Register `balance: LabStudio` in [StudentsPage.js](../src/Components/StudentsPage.js) and export `BalanceChallengePage` following the microscopy wrapper. Add the sticker in [StudentSticker.js](../src/Components/StudentSticker.js). Register the component in [App.js](../src/App.js) and [build.js](../build.js). Verify the static page, metadata, sitemap entry and localised paths in [404.html](../public/404.html). English uses `/students/balance/`.
4. **Discovery.** Link from the homepage and relevant subject page. Add the studio data to [metadata-injector.js](../scripts/metadata-injector.js) for the LearningResource schema. Keep the free challenge and full product clearly labelled. Review activity counts in site copy.
5. **Validation.** Extend [validate-page-content.js](../scripts/validate-page-content.js) and [check-mini-labs.js](../scripts/check-mini-labs.js), including the activity map, language data lookup and any extra expected media. The latter checks exact filenames, so keep source files outside the public folder.

## 7. Check the result

```powershell
npm test -- --watchAll=false --runInBand src/Components/miniLabs
npm run build-static
node scripts/check-mini-labs.js
npx serve build
```

Run the first command while iterating. Run the remaining commands against a full multilingual build before release. Open the challenge URL directly and refresh it. A single-page fallback would mask missing HTML.

| Symptom | First check |
| --- | --- |
| The knob drifts away from its shadow on resize | Compare capture aspect, camera and crop with the CSS window. Check at phone and desktop widths. |
| A part turns around the room | Verify the exported origin and local pivot. Check the position scale before adjusting the camera. |
| The pupil clicks and nothing moves | Check that the control changes the same model ref the renderer reads and requests a frame. |
| The laptop fan keeps running at rest | Check that every animation reaches a stopping condition and that unmount disposes the renderer. |
| The wrong result earns a sticker | Test boundary values, duplicate actions, reset and recording during a transition in the model first. |
| The first page load downloads Three.js | Trace static imports back to the page shell. Check the production manifest and Network panel. |

Finally, complete the exercise with keyboard alone, then touch. Test reduced motion, backgrounding the tab, resetting mid-action and disabling WebGL 2. A pupil who cannot open the 3D view should still be able to read the task and reach the teacher notes.
