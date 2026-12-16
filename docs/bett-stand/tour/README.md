# Bett UK 2027 · SM72 visitor tour

This English preview is separate from the stand layout editor and the public site build. It has its own HTML document and requests no indexing. The page has no public navigation entry.

## Preview

Run these commands from `docs/bett-stand` with Node.js 20 or later and the Whimsylabs-Main Unity checkout next to the website checkout. Set `WHIMSY_UNITY` to its root if it lives elsewhere.

```sh
npm ci
npm test
npm run build:tour
npm run preview:tour
```

Open [the local preview](http://127.0.0.1:4178/bett/tour/). The generated web files are under `preview/site/bett/tour/`. For a self-contained copy open `preview/bett/tour/index.html`. Links and form delivery need a connection.

Scroll, choose a stop in the bottom bar or use the arrow keys. Hover over a display, poster, counter, cat or VR mat to see the corresponding stop light up. On the opening view the main screen and SafeLab show short previews. Selecting either takes you to the full panel. The pause control switches to still views, also used by default for reduced motion. If WebGL is unavailable, the tour keeps the opening image, text, floorplan and forms.

For an optional offline browser test install Python Playwright and its Chromium browser. Run `python tour/smoke.py` after building. It checks picking, focus, navigation, playback, form validation and recovery, and mobile layout. It intercepts form submissions.

## Media and launch checks

- The original Whimsycat FBX and colour atlas are read at build time. The scene reuses the existing stand and tints the original linework from `public/images/Transbackground.png` across all three walls.
- In `build.mjs`, change `clip` to the approved Cloudinary public ID for the VR demo. Both monitors share one video. The education station and video player reuse `/labs/titration/tour.mp4` from the website. To host that clip externally too, update `hosted.titration` to the CORS-enabled URL. Only the offline export embeds local video files. The SafeLab laptop shows an illustrative dashboard pending real footage.
- Check the two map extracts against the latest organiser plan before public use. These are from the supplied 14 December 2026 floorplan. If the crop changes, update the SM72 marker positions in `style.css`.
- The QR signs start addressed email drafts. The two staff forms use the existing Bett Web3Forms key with separate programme tags. Check delivery to the intended inbox before launch. There is no checkout, guaranteed place or fixed price. Keep paid Founding Schools enquiries separate from the free SafeLab pilot funded by Ufi VocTech Trust.
