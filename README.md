# Shashank Sphoorthi — engineering portfolio

A static catalogue of embedded systems, electronics and application projects, with direct demonstrations and source-backed case studies.

[Open the portfolio](https://sphoorthi340-bit.github.io/Tech-Portfolio-Website/)

The first three labs cover LoRa routing, LM35 signal conditioning and authenticated ESP32 messages. The application catalogue includes real Streamlit inference, a real isolated Express guest shop, a real isolated FastAPI/SQLite/SSE incident drill with an offline React fallback, deterministic notification-task replay and actual Flutter widgets with local sample data. Each page identifies its mode, validation and limitations. Original prototype photos are retained; software animations are not presented as physical measurements.

## Reproduce and verify

```sh
npm ci
npx playwright install chromium
npm test
node tools/serve.mjs
```

The local server serves only this repository at `/Tech-Portfolio-Website/` on loopback port 4173. The browser suite checks 320, 390, 768 and 1440 px with JavaScript on/off, all eight case-study deep links, actual preview images, overflow and core hardware/replay controls. Static text navigation works without JavaScript; interactive demos clearly require their application runtime. Google Fonts on the portfolio are optional and retain system fallbacks.

## Source and release

`projects.json` records each canonical repository, inspected revision, preview and evidence link. `projects/<id>/index.html` is a static case study; `demos/<id>/` contains the owning repository's reviewed browser artifact. Source remains in the owning repository. The explicit React sample build disables service workers. Flutter uses its documented base href, local fonts and no service worker or CDN dependency.

To update an artifact, build/test it in its owning repository using that README, copy only its demo output to the matching folder here, update `projects.json` and the case-study source revision, then run the visitor suite. Do not copy a normal backend-dependent React build over its sample artifact. Do not regenerate model artifacts during routine Rice checks.

This existing public GitHub Pages site publishes `main` at the repository root, so merging a portfolio PR triggers publication. `.nojekyll` preserves compiled assets. Verify public case-study paths, refresh, controls and external app journeys after release. Rollback: revert only the affected showcase merge with a normal PR; Pages then republishes its preceding artifact. No custom DNS or billing changes are required.

GitHub's official Pages limits were checked on 2026-12-20: public repositories are eligible on GitHub Free, published sites are limited to 1 GB, and bandwidth has a 100 GB/month soft limit. This catalogue is about 35 MB before previews. There are no paid services or keepalive jobs in the static site. Streamlit and Render availability/limits remain visible in their project pages and owning READMEs.
