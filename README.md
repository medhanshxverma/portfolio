# Medhansh Verma

A personal portfolio for a UVA computer science undergraduate studying economics. Two interactive case studies anchor the homepage. PitchVision replays observed football tracks. Faultline follows one recorded job through worker loss, lease recovery and a rejected stale result.

[Portfolio](https://medhanshxverma.github.io/portfolio/) · [PitchVision](https://github.com/medhanshxverma/pitchvision) · [Faultline](https://github.com/medhanshxverma/faultline)

![Desktop portfolio homepage](docs/screenshots/desktop-light.png)

## Explore

- **Home** pairs the introduction with real project controls. Visitors can filter and rearrange personal cards using mouse, touch or keyboard.
- **The Playground** opens on demand. Vision overlays recorded person boxes and trajectories on a 14-second clip. Systems replays the six precommit events. Algorithms runs BFS, DFS and Dijkstra on selectable endpoints and shows exploration order, paths and cost.
- **Work** links the project case studies, research and internship timeline. Both studies connect software decisions to specific experiment records and limitations.
- **About** covers education, competitive programming, leadership and cricket. The scoring calculator uses legal balls remaining.
- **Notes** lists verified Medium writing from local Markdown. **Résumé** includes a print layout and a separately generated public PDF.
- Use the visible search control or Cmd/Ctrl+K for local search. Theme and layout preferences stay in the browser.

## Run locally

Tested with Node.js 26.13.1 and npm 11.20.0. Use the checked-in npm lockfile.

```sh
npm ci
npm run dev
```

The development server prints its local URL. To inspect the production export at the site root:

```sh
npm run build
npm run preview
```

The static server listens at http://127.0.0.1:4173/. For the exact Pages configuration:

```sh
export NEXT_PUBLIC_BASE_PATH=/portfolio
export NEXT_PUBLIC_SITE_URL=https://medhanshxverma.github.io/portfolio
npm run build
npm run preview
```

Open the matching /portfolio/ path on the local server. The build writes the static site to out/.

## Quality checks

```sh
npm run lint
npm run typecheck
npm test
npx playwright install chromium
npm run build
npm run test:browser
```

The browser suite starts its own local static server when needed. Keep the same base-path setting for build, preview and tests. Automated checks cover both themes, five viewport widths, axe scans, navigation, search focus, drag persistence, the public PDF, error handling and both project recordings. [V2 verification](docs/v2-verification.md) · [First release verification](docs/verification.md).

## Architecture

Next.js App Router statically generates ten routes. TypeScript uses strict mode. Server-rendered content supplies the biography, articles, experience, benchmark tables and an initial recording frame. Small client components handle interactive controls. Search and arrangement modules load on demand. Self-hosted fonts, precomputed data and local assets keep the site independent of a running backend.

| Directory | Contents |
| --- | --- |
| app | Static routes, metadata, sitemap, robots, global design tokens |
| components | Navigation, cards, procedural illustrations, controls and case-study templates |
| content | Source-backed project and profile records, published note metadata |
| lib | Shared routes, time zones, card-order validation, scoring math and Markdown loading |
| public | Fonts, credits, footage, observations, figures and the public PDF |
| tests, scripts | Regression tests, preview server and asset generators |
| docs | Provenance, design decisions, screenshots, maintenance and verification |

## Publication and attribution

GitHub Actions builds, checks and deploys the static export to GitHub Pages. The project uses free public repository hosting. Update the canonical URL and base path together if the deployment moves.

Medhansh supplied the portfolio direction, design reference, project priorities and verified personal history. Codex implemented the site and ran its checks. The two case studies record the distinct authorship and AI-assisted development history of the underlying projects.

[Design system](docs/design.md) · [Content maintenance](docs/maintenance.md) · [Asset provenance and licenses](THIRD_PARTY_NOTICES.md) · [Original work terms](LICENSE)
