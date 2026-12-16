# embedded-art

UI art that ships with the GitHub Pages site itself, as
base64 text (`<name>.<ext>.b64`), decoded into
`dist/embedded-art/` by `scripts/build-pages.mjs`.

Currently: avatar types m31-m50 / f31-f50 (added
2026-12-16, WebP quality 82, ~1.7MB total). They were added
after the current card-art pack (`art-pack.json`) was
issued, so they are not on the art-0 / art-1 branches yet.
Embedding them here makes the 50-per-gender avatar
selection work on Pages without re-issuing the ~1.7GB art
pack or touching the art branches. Card illustrations and
audio still load from the art branches via jsDelivr
(`public/config.js` artBase).

When the art pack is next re-issued it will include the
original avatar PNGs; these embedded copies can then be
removed (the build falls back to artBase automatically).
