# Keeping the portfolio current

1. Update education, internship summaries, public links, award wording and context for skills in content/profile.json. Confirm dates and individual contributions with a primary source. Keep the public copy selective.
2. Add a published article under content/notes with the existing Markdown front matter and a short synopsis. Update the matching search entry in profile.json. The unit suite checks that both agree. Keep unpublished drafts outside this repository.
3. Update project metrics in content/pitch.json or content/fault.json together with the matching source ledger. Preserve the experiment conditions, data licenses and source commit. The homepage reads the same structured project records as the case studies.
4. For a new PitchVision recording, update the derived frame array, frame rate, duration bounds, server-rendered starting frame and source notes together. For a new Faultline recording, update the ordered events, branch states, timestamps and associated tests. Verify every step against the original experiment.
5. Compile docs/public-resume.tex with pdfLaTeX into a temporary directory. Inspect the one-page Letter result, extracted text, annotations and metadata before replacing public/resume/medhansh-verma.pdf. Update the download digest in tests/portfolio.spec.ts. Update the version query in content/profile.json with the first eight characters of its SHA-256 digest and verify the downloaded file against the source.
6. To regenerate the sharing card, run `node scripts/social.mjs` after installing headless Chromium. Preview images at 1200 × 630. After Pages publishes the tested commit, run `PREVIEW_URL=https://medhanshxverma.github.io/portfolio/ node scripts/screenshots.mjs` to refresh desktop and mobile captures in both themes. The script waits for fonts and the desk illustration. Review the captures before committing them.
7. Run lint, strict type checking, unit tests, the production build and the browser suite before pushing. The workflow publishes the tested export from main. GitHub Pages deployment history provides the build and release records.

Public contact currently goes through LinkedIn and GitHub. Add an email or photograph only after the owner approves that item for publication. Dependent code and media retain their separate terms.

## V2 homepage

The campus stamp is the default hero illustration. To publish an approved portrait, place a metadata-stripped image under public/images and set its source path and descriptive alt text in lib/portrait.ts. The role IDs, short summaries and displayed years in content/profile.json also drive the homepage internship links.

The Playground loads each experience when selected. Vision reads public/demos/vision-boxes.json, with the original detector image dimensions and frame clock. Keep its video and attribution synchronized. Systems reads the shared Faultline recording. The graph, its edge weights and traversal functions live in lib/traversal.ts. Case-study summaries and source links live in content/case-briefs.json.
