# Bett UK 2027 · SM72 visitor tour

This English preview is separate from the stand layout editor and the public site build. The web export serves one HTML guide to readers and crawlers. The local server and single-file copy request no indexing. The web export itself allows indexing when published. The page has no public navigation entry yet.

## Preview

Run these commands from `docs/bett-stand` with Node.js 20 or later and the Whimsylabs-Main Unity checkout next to the website checkout. Set `WHIMSY_UNITY` to its root if it lives elsewhere.

```sh
npm ci
npm test
npm run build:tour
npm run preview:tour
```

Open [the local preview](http://127.0.0.1:4178/bett/tour/). The generated web files are under `preview/site/bett/tour/`. For a self-contained copy open `preview/bett/tour/index.html`. Links and form delivery need a connection.

The stand details, six stops and programme links are in the initial HTML. Maps and videos load on demand. The web version requests `tour.js` with Three.js, Whimsycat and the stand textures only when someone selects **Load 3D booth**. This saves routine transfers. A client can still request public files directly.

In 3D, scroll through the whole tour or select a stop to fly straight there. Hover over the stand or focus the navigation for highlights. The pause control switches to still views, also used by default for reduced motion. **Read guide** stops the render loop and returns to the current chapter. Without WebGL the guide remains available.

For optional browser tests install Python Playwright and its Chromium browser. Run `python tour/smoke.py` after building to check the offline copy, picking, focus, navigation, playback and intercepted form submissions. With the preview server running, use `python tour/guide_test.py` to check requests, mobile layout, switching views and the guide without JavaScript or WebGL.

## Media and launch checks

- The original Whimsycat FBX and colour atlas are read at build time. The scene reuses the existing stand and tints the original linework from `public/images/Transbackground.png` across all three walls.
- In `build.mjs`, change `clip` to the approved Cloudinary public ID for the VR demo. Both monitors share one video. The education station and video player reuse `/labs/titration/tour.mp4` from the website. To host that clip externally too, update `hosted.titration` to the CORS-enabled URL. Only the offline export embeds local video files. The SafeLab laptop shows an illustrative dashboard pending real footage.
- Check the two map extracts against the latest organiser plan before public use. These are from the supplied 14 December 2026 floorplan. If the crop changes, update the SM72 marker positions in `style.css`.
- The QR signs start addressed email drafts. The two staff forms use the existing Bett Web3Forms key with separate programme tags. Check delivery to the intended inbox before launch. There is no checkout, guaranteed place or fixed price. Keep paid Founding Schools enquiries separate from the free SafeLab pilot funded by Ufi VocTech Trust.
