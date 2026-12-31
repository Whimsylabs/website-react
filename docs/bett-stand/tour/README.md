# Bett UK 2027 · SM72 visitor tour

The website builds a translated HTML guide at `/bett/` for each language. The previous page lives at `/bett-2026/`. The guide opens this English tour, map and enquiry forms on demand. Only the 3D button loads the scene. The embedded document points back to the guide as its canonical page.

After changing the stand, run `npm run build:tour -- --site` from `docs/bett-stand` (and `npm run posters` first if a page in `posters/` changed) and commit the generated files in `public/bett-stand/` with the sources. This keeps the Unity checkout out of the site build. When artwork changes, refresh `tour/stand.png` and `tour/stand.jpg` from the opening camera view with `python tour/stand_picture.py`, then run the build again: the JPEG becomes `public/bett-stand/sm72.jpg`, the picture social networks show. Run `npm run build-static` at the repo root to update the local review site. These steps do not deploy.

## Preview

Run these commands from `docs/bett-stand` with Node.js 20 or later and the Whimsylabs-Main Unity checkout next to the website checkout. Set `WHIMSY_UNITY` to its root if it lives elsewhere.

```sh
npm ci
npm test
REACT_APP_FORM_SCRIPT_URL=https://sheet.example/exec npm run build:tour
npm run preview:tour
```

Open [the local preview](http://127.0.0.1:4178/bett/tour/). The generated web files are under `preview/site/bett/tour/`. For a self-contained copy open `preview/bett/tour/index.html`. Links and form delivery need a connection.

The stand details, six stops and programme links are in the initial HTML. Maps and videos load on demand. The web version requests `tour.js` with Three.js, Whimsycat and the stand textures only when someone selects **Load 3D booth**. This saves routine transfers. A client can still request public files directly.

In 3D, scroll through the whole tour or select a stop to fly straight there. Hover over the stand or focus the navigation for highlights. The pause control switches to still views, also used by default for reduced motion. **Read guide** stops the render loop and returns to the current chapter. Without WebGL the guide remains available.

For the browser tests install Python Playwright and its Chromium browser (`posters/requirements.txt`), then run `npm run test:browser`. It builds the tour into `preview/` with a stand-in form address and runs two scripts. `tour/smoke.py` opens the single-file copy and checks picking, focus, navigation, playback and intercepted form submissions. `tour/guide_test.py` serves the website copy and checks its requests (the 3D code and the eight sheets are fetched as files, once each), mobile layout, switching views and the guide without JavaScript or WebGL. Run them after any change to the tour or the stand: they are not part of `npm test`, which needs no browser.

Run `python tour/site_test.py http://localhost:8796` against the built website to test both routes and the embedded booth.

## Media and launch checks

- The original Whimsycat FBX and colour atlas are read at build time. The scene reuses the existing stand and tints the original linework from `public/images/Transbackground.png` across all three walls.
- In `build.mjs`, change `clip` to the approved Cloudinary public ID for the VR demo. Both monitors share one video. The education station and video player reuse `/labs/titration/tour.mp4` from the website. To host that clip externally too, update `hosted.titration` to the CORS-enabled URL. Only the offline export embeds local video files. The SafeLab laptop shows the spill response still.
- Check the two map extracts against the latest organiser plan before public use. These are from the supplied 14 December 2026 floorplan. If the crop changes, update the SM72 marker positions in `style.css`.
- The QR signs start addressed email drafts. The two staff forms submit general enquiries to the contact sheet with separate programme tags. The website build supplies the endpoint for the published tour. Set REACT_APP_FORM_SCRIPT_URL when building a standalone copy. The example URL above is intercepted by tour/smoke.py. For a live event use the deployed Apps Script URL and check the intended sheet before launch. There is no checkout, guaranteed place or fixed price. Keep paid Founding Schools enquiries separate from the free SafeLab pilot funded by Ufi VocTech Trust.
