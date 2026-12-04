# PitchVision sources and asset terms

The audit used public main revision `494831413a8e72f1d4bd2f3c9a796bf0b9362275`, the v2.0.0 release, and the public preview. Field Edition measurements, the two-sequence online preview and this portfolio’s overhead excerpt are different scopes. [Source tree](https://github.com/medhanshxverma/pitchvision/tree/494831413a8e72f1d4bd2f3c9a796bf0b9362275) · [Field Edition release](https://github.com/medhanshxverma/pitchvision/releases/tag/v2.0.0) · [Online preview](https://medhanshxverma.github.io/pitchvision/)

## Assets traveling with the website

| Portfolio file | Source path at the audited revision | Credit, changes and terms |
| --- | --- | --- |
| `public/demos/two-goals.mp4` | `site/overhead.mp4` | Maximilian Schönherr, *Amateurfußball Torschuss von oben.webm*. PitchVision excerpted, muted, resized and sampled the recording. The portfolio preserves the exact MP4 bytes. CC BY-SA 4.0. |
| `public/demos/pitch.json` | `site/observations.js` | PitchVision saved observations on the same overhead recording by Maximilian Schönherr. The portfolio extracts normalized positions inside the recorded goal window and rounds to five decimal places. The annotated presentation retains CC BY-SA 4.0. |
| `public/demos/vision-boxes.json` | `site/observations.js` | Recorded image-space detections from PitchVision on Maximilian Schönherr’s overhead recording. Repackaged by frame, converted box corners to an origin and size, rounded to 0.01 source pixels and retained the kit-color estimate and detector score. The annotated presentation retains CC BY-SA 4.0. |
| `public/images/pitch-film-room.webp` | `assets/screenshots/field/film-room.png` | PitchVision Field Edition screenshot composite, CC BY-SA 4.0. Recorded film frame from *Ajax v Real Madrid 2019* by Real Madrid, CC BY 3.0. Portfolio converted the 1440×900 PNG to WebP. |
| `public/images/pitch-occupancy.png` | `assets/evidence/madrid-occupancy.png` | PitchVision image-space occupancy chart derived from *Ajax v Real Madrid 2019* by Real Madrid, CC BY 3.0. The portfolio preserves the original chart. |
| `public/credits/teamtrack.txt` | `data/teamtrack/LICENSE.txt` | MIT notice for Atom Scott and the TeamTrack authors. The case study cites the benchmark. The portfolio contains no TeamTrack video or reference identity files. |

[Maximilian Schönherr recording](https://commons.wikimedia.org/wiki/File:Amateurfu%C3%9Fball_Torschuss_von_oben.webm) · [Real Madrid recording](https://commons.wikimedia.org/wiki/File:Ajax_v_Real_Madrid_2019.webm) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) · [Project notices](https://github.com/medhanshxverma/pitchvision/blob/494831413a8e72f1d4bd2f3c9a796bf0b9362275/THIRD_PARTY_NOTICES.md) · [TeamTrack v6](https://www.kaggle.com/datasets/atomscott/teamtrack/versions/6)

PitchVision's implementation is AGPL-3.0. The portfolio has its own interaction code. The two Creative Commons media licenses and the MIT data notice continue to apply to their respective materials.

## Reproduce the tracking excerpt

Read the saved JSON following the assignment in `site/observations.js`. Each row carries frame index, segment-qualified track ID, four image box coordinates, confidence, kit-color class, normalized x and normalized y. Group the rows by their original frame index, retain positions within [0, 1] on both axes, and carry the original kit class and ID. Keep the frame clock at eight samples per second. The source has 686 person boxes across 112 frames. Filtering yields 600 mapped observations across 35 segment-qualified tracks. Other boxes lack a usable in-window position. Use consecutive observed frames for trails and never connect a missing interval. The source MP4 lasts 14 seconds. The last sampled frame begins at 13.875 seconds. [Original observations](https://github.com/medhanshxverma/pitchvision/blob/494831413a8e72f1d4bd2f3c9a796bf0b9362275/site/observations.js) · [Landmark definitions](https://github.com/medhanshxverma/pitchvision/blob/494831413a8e72f1d4bd2f3c9a796bf0b9362275/configs/goal_window.json)

| Upstream input | SHA-256 |
| --- | --- |
| Saved observations | `60aa4da79ecd09afddbe8ddcbd2ab3a4b8442e298f43ae5fc6f0d986b6b45d2e` |
| Overhead video | `72d3905dcb518646c398c00c65d15f22e634d1a815c1129d4202cf70b8dd3e36` |
| Film Room PNG | `f7a6a8c1ba452f2d9842fc05094c754fdbaabb3312a883c8426834fdad3c4532` |
| Occupancy plot | `56458e7d71e9a3f1d8cf03155fdafdc2ac17d4cfaab1d264dced96d67e93e27d` |

## Reproduce the Vision overlay

The same saved observations supply all 686 image-space boxes and 38 segment-qualified track IDs. A box can remain visible in the video while its projected footpoint falls outside the goal window. Keep every original frame/track pair for the Vision view. For each row, take the left and top edges as `x` and `y`, and subtract the left/top edges from the right/bottom edges to get `w` and `h`. Round those four values to two decimal places, preserve the source ID and kit-color class, and round detector confidence to four decimal places. A and B are estimated kit-color groups. Unknown is a retained classifier result. The viewer cannot infer a player’s real identity from these labels. [Export schema and footage encoding](https://github.com/medhanshxverma/pitchvision/blob/494831413a8e72f1d4bd2f3c9a796bf0b9362275/scripts/build_preview.py)

The detection canvas uses the original 1280 × 720 coordinate system. The published H.264 clip is a 960 × 540 resize of the same 16:9 image. Scale the overlay and video together inside one rectangle. A viewBox of `0 0 1280 720` handles the conversion. Letterboxing or cropping must affect both layers identically. Select the nearest preceding sample with `min(111, floor(mediaTime × 8))`. An empty set of observations at any time should remain empty.

The asset audit parsed the MP4’s H.264 sample description, track display size, media timescale, sample count and timing tables, presentation offsets and edit list. After applying the edit-list offset, all 112 presentation times exactly matched samples at 1/8-second intervals, beginning at 0 and ending at 13.875 seconds. Source and served MP4 bytes matched. Re-reading the exported JSON reproduced all 686 frame/ID keys, all kit classes, and all four rectangle edges to within 0.01 source pixels. This validates the transfer and synchronization of the model observations. The independent identity and recall evaluation uses different recordings from TeamTrack.

## Measurement ledger

The Field Edition table totals 15 processed sequences, 464 seconds, 3,100 sampled frames and 25,263 observed person boxes. A person detected across ten frames contributes ten boxes. A cut or missed detection can change the track ID. Several sequences share source recordings. [Measured runs](https://github.com/medhanshxverma/pitchvision/blob/494831413a8e72f1d4bd2f3c9a796bf0b9362275/docs/field/run-table.md)

The TeamTrack benchmark uses two disjoint windows of one university match. Each has 150 frames sampled at 5 Hz and 3,300 labeled person boxes. Matching requires IoU ≥ 0.5. On the first window the matched fractions are 183/3,300 and 1,378/3,300. Across the paired timing subset, full-frame inference and association took 5.72 seconds and tiled took 32.32 seconds on three CPU threads. [Benchmark CSV](https://github.com/medhanshxverma/pitchvision/blob/494831413a8e72f1d4bd2f3c9a796bf0b9362275/docs/field/reference-results.csv) · [Timing receipt](https://github.com/medhanshxverma/pitchvision/blob/494831413a8e72f1d4bd2f3c9a796bf0b9362275/evidence/timing.json)

The inferred counts above came from upstream experiments. The distribution with both provider samples recorded 44 passing Python tests, two expected historical-stock skips and 140 full-viewer Chromium checks. The shipped provider configuration recorded 43 Python passes with three skips and 139 Chromium checks. The older full archive recorded 45 Python passes. Keep those configurations attached to any counts used in the portfolio. [Verification receipts](https://github.com/medhanshxverma/pitchvision/blob/494831413a8e72f1d4bd2f3c9a796bf0b9362275/docs/publication/VERIFICATION.md)

The reconstruction history credits Medhansh with the historical description, goals and specifications, and Codex with the reconstruction, execution, footage/settings selection, tests and draft documentation. [Authorship history](https://github.com/medhanshxverma/pitchvision/blob/494831413a8e72f1d4bd2f3c9a796bf0b9362275/docs/reconstruction_history.md)
