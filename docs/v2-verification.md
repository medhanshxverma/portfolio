# V2 verification

The V2 design pass started from commit 70dc086. It preserves the original ten routes and adds three expandable experiences to the homepage. The previous implementation, screenshots and measurements are available in [the V1 revision](https://github.com/medhanshxverma/portfolio/tree/70dc086704d0db29955b22f8a715353f5678ecb4).

## Build and interactions

ESLint, strict TypeScript, all 9 unit tests, the Next.js production static export and all 45 Playwright tests passed locally on December 4, 2026. Tests retained the original suite and covered all 49 graph endpoint pairs, real detection coordinates, synchronized video scrubbing, overlay toggles, error recovery, worker-event navigation, computed search order and costs, touch controls, deep links and the three experience anchors.

Headless Chromium checked 320, 390, 768, 1280 and 1440 px widths, both themes and reduced motion. Axe scans covered the existing routes and each open Playground mode. The tagged scans reported zero violations. A second visual pass corrected the 320 px header and portrait-stamp spacing, cricket-ball overlap risk and accessible names for the graph selectors. Screen-reader sessions and physical-device testing were outside this run.

## Data and release checks

The 14-second Vision excerpt contains 112 sampled frames at 8 fps. Its 686 observed person boxes span 38 track segments. The SVG overlay uses 1280 × 720 detector coordinates on a 960 × 540 encoding of the same clip. The tactical-map subset contains 600 in-window points. Both models of position and their original sources are recorded in the [asset ledger](pitch-sources.md).

Faultline reuses the six durable event records from Job 1. The Algorithms graph is an illustrative weighted graph. Every visitor selection recomputes the trace. Recorded video and its box file load on demand.

Local HTML/fragment checks found zero missing targets. The résumé bytes and Pages workflow match the V1 commit. Public assets, source and Git history were checked for credential patterns, private résumé contact fields and absolute user-directory paths. The command-line external-link checker reached both flagship demos and project evidence. Medium and LinkedIn declined automated requests. Their owner-verified URLs remain in use.

## Lighthouse

The following single-run measurements used Lighthouse 13.7.0, Chromium 159 and the local production export, with the mobile and desktop presets. Field performance and individual accessibility needs vary.

| Preset | Performance | Accessibility | SEO | LCP | Blocking time | Layout shift |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 100 | 100 | 100 | 1.2 s | 50 ms | 0.001 |
| Desktop | 100 | 100 | 100 | 0.3 s | 0 ms | 0.002 |
