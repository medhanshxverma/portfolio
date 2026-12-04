# Portfolio verification

Executed December 4, 2026 on macOS with Node.js 26.13.1, npm 11.20.0, Next.js 16.5.0 and Playwright 1.65.2. The local checks below used the production static export served under /portfolio/. Chromium ran headlessly.

## Execution

| Check | Observed result |
| --- | --- |
| ESLint | Passed, zero warnings |
| Next route generation and strict TypeScript | Passed |
| Node test runner with tsx | 6 of 6 passed |
| Production build | Ten public routes generated, plus error pages, sitemap and robots |
| Playwright | 32 of 32 passed |
| Repeat keyboard rearrangement and persistence | 5 additional repetitions passed |
| Static internal link and fragment audit | All referenced local targets resolved in the export |
| Public résumé | Single-page PDF. Render inspected, text extracted and five link annotations checked |
| Privacy scan | Public sources, assets, extracted PDF text and exported files checked against master résumé contact fields, absolute local paths and credential signatures. Git history checked before push. |

Browser tests exercised desktop widths of 1440 and 1280 pixels, a 768-pixel tablet and 390- and 320-pixel phones. The homepage loaded in both themes at every width with reduced motion, without horizontal overflow or captured JavaScript console errors. The 320-pixel touch profile also exercised all ten public routes. Pointer, touch, keyboard and discrete move controls changed the saved card order.

The suite covers both search shortcuts, local result filtering, a missing result, Escape and focus restoration, navigation in the mobile menu, PDF download, theme persistence, timeline selection, cricket ball rotation and invalid calculator input. It checks all six incident events, track selection, playback, seeking, missing recording data and alignment of the optional video with the map. The preview server supports media byte ranges.

## Accessibility and visual review

axe-core WCAG A/AA rule scans across the ten desktop routes and ten small-screen dark profiles reported zero violations for the tags configured in the test suite. The dark desktop homepage and populated search dialog also passed. Keyboard testing confirmed that visitors can reach content, search, rearrange with keys, use discrete move buttons, reset the grid and exit the dialog. A manual screen-reader session and physical-device compatibility study were outside this test run.

The first visual pass led to a single row of recruiter actions on phones, a clearer project filter toolbar, an original sensor illustration and refinements to the award emblem. Small-screen audits led to larger targets and vertically stacked controls at 370 pixels and below. Keyboard tests led to a dialog focus correction and explicit timing checks for drag activation. A video test identified missing range support in the preview server. The final suite passed after those changes.

[Desktop light](screenshots/desktop-light.png) · [Desktop dark](screenshots/desktop-dark.png) · [Mobile light](screenshots/mobile-light.png) · [Mobile dark](screenshots/mobile-dark.png)

## Performance and SEO

Lighthouse 13.7.0, headless Chromium 159, cold navigation to the locally served homepage. The mobile preset used simulated 4× CPU slowdown and 150 ms RTT. The desktop run used the desktop preset. These are individual lab measurements. Real-user timing varies by network and device.

| Preset | Performance | Accessibility | SEO | LCP | Total blocking time | Layout shift |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 100 | 100 | 100 | 1.1 s | 40 ms | 0.001 |
| Desktop | 100 | 100 | 100 | 0.3 s | 0 ms | 0.001 |

The export includes page titles and descriptions, canonical URLs, a 1200 × 630 sharing image, Person and CreativeWork structured data, sitemap and robots. The social image is generated locally. Third-party social-feed preview caches were not tested.

## Link verification

GitHub repositories, source evidence, release records and both flagship project demos responded to direct checks. Medium returned 403 and LinkedIn returned 999 to the command-line crawler. The six article titles and destinations were checked through the public Medium author archive. LinkedIn uses the exact owner-supplied profile URL. [Medium author archive](https://medium.com/@medhanshv35)

The project evidence and distinct authorship records are documented in the [PitchVision audit](pitch-sources.md), [Faultline audit](fault-sources.md) and [profile inventory](profile-sources.md). The public deployment workflow repeats the build and browser checks before uploading its artifact.

