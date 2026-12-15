# Project preview asset pipeline

**Updated:** 23 November 2026

## What this does

The homepage and case studies use screenshots captured from the real project applications. This pipeline keeps each original JPG screenshot as a compatibility fallback and creates responsive AVIF and WebP variants from each source. The capture script isolates target failures, preserves last-known-good files for unavailable targets and records per-target outcomes.

Nine authentic source screenshots are processed:

- PixelForge Studio
- PixelCutout
- Sikkim Government Salary Calculator
- Metronome
- MeshSpace
- GuitarLab
- ForgeKit
- PDF Utils
- Gazette Desk

Each source is resized to 480, 768, 1200 and 1440 pixels wide. The AVIF and WebP files are stored under `static/images/project-previews/optimized/` and referenced through a shared `ProjectPreviewImage.svelte` component. Browsers choose AVIF first, then WebP, then the original screenshot.

The component sets `sizes` per placement, keeps the intrinsic width/height attributes, and retains lazy loading and asynchronous decoding.

## Regenerate the variants

Create an internal branch whose name starts with `optimize-project-previews-`, then open a pull request to `main`. The existing SvelteKit verification workflow runs an additional image-optimization job for that branch. It installs the pinned build-time-only `sharp@0.35.5` tool, generates the variants, commits them to the pull request branch, builds the static site, and requires all 72 responsive variants in the generated output.

The optimizer does not add Sharp to the site's runtime or package manifest. The original screenshot files remain committed and unchanged. The optimization report is uploaded as the `optimized-project-previews` workflow artifact and records source/variant byte counts and per-image savings for the 1440-pixel AVIF/WebP versions.

For a local regeneration after installing dependencies:

```sh
npm install --no-save --package-lock=false sharp@0.35.5
node scripts/optimize-project-previews.mjs
```

## Hosting constraint

GitHub Pages remains the sole production host for this homepage. The site can ship hashed static filenames but does not provide a per-path response-header configuration for custom cache lifetimes. This pipeline therefore improves the image bytes and responsive selection; it does not claim to change GitHub Pages cache headers.

## Quality checks

- `npm run check`
- `npm run build`
- `node scripts/check-static-links.js`
- `REQUIRE_OPTIMIZED_PREVIEWS=1 npm test`

The normal verification suite checks the component and prerendered srcsets. The image-optimization job and Pages deployment set `REQUIRE_OPTIMIZED_PREVIEWS=1`, which fails unless all four formats/sizes for all nine screenshots are present in the static build.


## First generated result — 23 November 2026

The first report was produced by GitHub Actions run [#45132287829](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/45132287829); the clean final verification run is [#45132643426](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/45132643426). The four 1440px AVIF assets total 89,772 B versus 273,902 B for the four original JPG/PNG files, a combined reduction of 67.2%. At 1440px the per-image AVIF reductions are 68.1% (PixelForge), 76.1% (Metronome), 69.4% (Salary Calculator) and 61.3% (PixelCutout). Original files remain as fallbacks. The variants were visually inspected at full width and show no obvious interface-text degradation.

The first run exposed two test/build integration issues: SvelteKit prerender correctly rejected missing responsive source-set assets before they were generated, and an older CI test disallowed any `npm install` string. The final pipeline now generates the variants before the ordinary PR build, runs a specialized branch-only generation/commit job, and explicitly permits only the pinned no-save Sharp install. Both workflow jobs and the strict 32-asset static-build test passed in run #45132643426.


## Refresh lifecycle integration — 23 November 2026

The post-deployment live screenshot capture workflow also runs the pinned Sharp optimizer after capturing all source screenshots and before committing image assets. Thus, if a live application UI changes and the JPEG/PNG originals are refreshed, the matching AVIF/WebP derivatives are regenerated in the same commit. The subsequent Pages deployment publishes both together. The optimizer is temporary CI tooling and is not part of the site's runtime dependencies.


## Capture selector maintenance — 23 November 2026

The live capture script waits for “Keep the subject.” on the current PixelCutout homepage. This was updated from the obsolete “Make your subject” phrase after the 23 November capture timed out; the source of truth is the app's current `src/routes/+page.svelte` heading. A smoke assertion protects the new string.


## Latest live screenshot refresh and production checks — 23 November 2026

The corrected live capture workflow passed in [run #45134276090](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/45134276090). It captured PixelForge Studio, PixelCutout, the Salary Calculator and Metronome, regenerated all 32 responsive variants, and committed the original screenshots plus derivatives as `5134ca2d8694bd5c884ec5560cb008971e73713f`. The follow-up GitHub Pages deployment succeeded in [run #45134474049](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/45134474049).

The latest refresh report measured:

| Project | Original screenshot | 1440px AVIF | Reduction |
| --- | ---: | ---: | ---: |
| PixelForge Studio | 103,501 B | 33,017 B | 68.1% |
| Metronome | 19,704 B | 4,706 B | 76.1% |
| Salary Calculator | 78,113 B | 23,927 B | 69.4% |
| PixelCutout | 52,138 B | 17,419 B | 66.6% |
| **Combined** | **253,456 B** | **79,069 B** | **68.8%** |

The live Lighthouse report from [run #45134276087](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/45134276087), on the homepage code commit immediately before the final screenshot recapture, recorded Performance 98, Accessibility 100, Best Practices 100 and SEO 100. LCP was 1.5 s, TBT 170 ms and CLS 0. The modern-format, responsive-image and efficient-encoding audits each scored 1.0. The long-cache-lifetime audit remained at 0.5 (25 resources), a GitHub Pages response-header limitation. These Lighthouse numbers are a measured run, not a guarantee across devices or later runs.

Responsive browser QA passed in [run #45134276100](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/45134276100): all five viewport profiles passed; eight axe-core WCAG A/AA scans reported zero violations; keyboard navigation and command-palette focus checks passed. The final screenshot-refresh deployment #45134474049 also passed build, dependency audit, Svelte checks, generated links and static-site smoke tests.


## Metronome preview composition refinement — 15 December 2026

The live Metronome application is a deliberately compact single-purpose interface. Its previous 1440×900 viewport capture placed the heading and controls in the upper third, leaving most of the image as empty page background. The capture target now uses a project-specific 1440×400 viewport while the other application targets retain the 1440×900 default. This preserves an unaltered screenshot of the real application, avoids synthetic cropping or mock UI, and lets the homepage's `object-contain` preview show the controls at a more useful scale. The catalogue's intrinsic preview dimensions are updated to match. The capture and catalogue configuration are regression-tested; the main-branch capture workflow regenerates the PNG and its responsive AVIF/WebP derivatives after an approved merge.


## Nine-project capture and maintenance checkpoint — 15 December 2026

The pipeline now captures all nine featured project interfaces. The target list and expected page markers are maintained in `scripts/capture-project-previews.mjs`; each capture is an authentic browser screenshot and target failures are isolated so one unavailable app cannot prevent other captures or replace its last-known-good image.

The successful refresh ran in [capture workflow #49610244290](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49610244290). It validated the script, captured all configured live interfaces, regenerated responsive image variants, committed the five newly added source screenshots and their 40 AVIF/WebP derivatives, and completed its deployment step. The resulting asset commit is [c7142280daed2ff37be140c5083423843894be66](https://github.com/leenusdarnal/leenusdarnal.github.io/commit/c7142280daed2ff37be140c5083423843894be66). The follow-up GitHub Pages deployment [#49610988806](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49610988806) passed.

The current set is nine originals plus 72 responsive AVIF/WebP variants (four widths × two formats × nine projects). This records capture and asset-generation success only; it does not certify application workflows, content correctness, privacy, or uptime.
