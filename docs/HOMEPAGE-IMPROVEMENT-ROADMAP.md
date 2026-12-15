# Homepage improvement roadmap

**Decision profile:** hybrid audience · remove project filters · audit privacy · full roadmap.

This file records homepage-specific decisions. Cross-repository implementation is tracked in the [master ecosystem implementation roadmap](./ECOSYSTEM-IMPLEMENTATION-ROADMAP.md), with release expectations in the [shared project quality standard](./PROJECT-QUALITY-STANDARD.md).

## Completed in the homepage change

- Replace filter pills with a clear optional developer entry point; keep the command palette and diagnostics available to technical visitors.
- Reframe the hero around the visitor's two paths: use a tool or inspect how it is built.
- Rewrite project descriptions around outcomes and practical workflows.
- Add a concise FAQ covering cost/availability, privacy, offline limitations and the non-official status of salary estimates.
- Add a privacy review that separates repository documentation claims from independently verified behaviour.
- Qualify privacy statements on the project pages rather than presenting documentation as proof.
- Retain existing case studies, authentic preview assets, theme, SEO foundations, RSS, sitemap, custom 404 and configuration editor.

## Follow-up implementation sequence

### P0 — correctness and trust
- Complete source-level outbound-request and storage audits for PixelForge, PixelCutout and Salary Calculator.
- Capture clean-profile network traces for image import, AI model download, editing, export, autosave and restore.
- Verify salary calculations and effective dates against the calculator's cited Government orders; add regression cases for the main pay levels, DA and deductions.
- Publish only privacy claims tied to a tested commit and dated evidence.

### P1 — visitor experience
- [x] Keep the authentic Metronome screenshot in the homepage repository rather than requesting it from a third-party raw-image host.
- [x] Capture authentic screenshots for PixelForge, PixelCutout and Salary Calculator. PR [#77](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/77) integrated the real Playwright captures as same-origin JPEG assets in the homepage cards and case studies; the post-deployment workflow refreshes them.
- [x] Improve each project card's what-it-does / who-it-helps / first-action hierarchy with shared, catalogue-driven audience and first-step guidance.
- Keep technical diagnostics collapsed and clearly labelled for developers.
- Ensure project cards and case studies have clear feedback/source paths.

### P2 — project trust and discoverability
- Add project-specific social images only when genuine project assets are available.
- [x] Add a dated What's New section with verified 11 November 2026 project and quality updates.
- [x] Expand case-study FAQs with browser support, offline behaviour, backups and limitations where confirmed.
- [x] Add conservative SoftwareApplication JSON-LD to all four case studies using the existing catalogue's name, summary, category, live URL and source repository; omit ratings, prices and unsupported platform claims.

### P3 — quality and performance
- [x] Add responsive browser-level end-to-end checks for navigation, theme switching and persistence, project links, FAQ and the PixelForge case-study path at 360, 390, 768, 1024 and 1440 CSS-pixel viewport widths.
- [x] Add automated axe-core WCAG 2.2 A/AA checks for the homepage (light/dark), developer panel, command palette and all four case studies.
- [x] Add keyboard-only checks for skip navigation, visible focus, theme activation/persistence, developer tools, command-palette arrow navigation and Escape focus restoration.
- [ ] Complete manual screen-reader testing and review axe-incomplete checks for colour contrast, ARIA states and text-link distinction. Automated scans remain necessary but are not a substitute.
- [x] Remove the non-essential runtime GitHub repository-metadata API dependency and its sessionStorage cache; source and project links remain visitor-initiated.
- [x] Review the actual Lighthouse artifact and use its findings to guide readability fixes; rerun after this change to verify the new result.
- [ ] Reassess cache-lifetime headers only if the hosting platform allows configurable response headers; GitHub Pages does not expose a per-file cache-header configuration in this project.

### P4 — ongoing maintenance
- Recheck external project links and privacy notes after releases.
- Keep a lightweight changelog and a dated audit register.
- Revisit project filters only when the catalogue is large enough to justify them.

## Implementation update — 11 November 2026

The homepage now presents a concise **Good for** and **First step** panel on each project card and case study, driven by the shared project catalogue. The PixelForge comparison now supports clearing both images, re-selecting the same file, stale image-decode protection and cleanup of pending object URLs when the component is removed. Regression checks cover these behaviours. Authentic PixelForge, PixelCutout and Salary Calculator interface screenshots were subsequently captured from the live applications, committed as same-origin assets and integrated into the homepage and case studies in PR [#77](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/77).

Responsive browser QA was added in PR #64 and passed against the deployed GitHub Pages commit on 11 November 2026. Playwright checked phone (360×800 and 390×844), tablet (768×1024), small desktop (1024×900) and desktop (1440×1000) profiles. Each profile passed horizontal-overflow checks, primary navigation, project-card/case-study link checks, theme switching and theme persistence after reload. The PixelForge mobile case study also passed its quick-start and local-comparison checks. The run reported no uncaught page errors. Screenshots and the JSON report are retained in [responsive browser QA run #42962341179](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42962341179) for 14 days. These are browser-emulated viewport profiles, not physical-device certification.

Accessibility automation was added in PR #66. The first live run surfaced a repeated visible-label/accessibility-name mismatch on architecture disclosures and an overly strict focus-return assertion in the test. Both were corrected in PR #67. The corrected deployed run [#42963583197](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42963583197) passed eight axe-core 4.14.0 scans (homepage light/dark, developer panel, open command palette and four case studies): **184 rules passed, zero WCAG A/AA violations**. All nine keyboard checks passed, including skip-link activation, focus visibility, theme keyboard activation/persistence, developer-tools activation, command-palette opening, arrow navigation and Escape focus restoration. The report still contains axe *incomplete* checks for manual review, including dynamic/variable colour contrast, some ARIA states and link distinction in text blocks. These are not confirmed violations. Manual screen-reader testing remains open; automated scans do not establish full accessibility conformance.

## Final quality pass — 11 November 2026

- [x] Enforce a 12px minimum for small utility and technical labels across all five responsive viewport profiles (360, 390, 768, 1024 and 1440 CSS px); add a Playwright assertion.
- [x] Add a dated What's New section linking to the underlying changes and CI history.
- [x] Move the authentic Metronome preview into the site's own static assets, update the homepage to use it, and self-host the authentic PixelForge and PixelCutout app icons.
- [x] Add a deployed Playwright guard that fails if homepage images or initial resource loads use a cross-origin origin.
- [~] Perform a targeted source-pattern scan of key application modules for network APIs and browser storage; findings and scope are recorded in PROJECT-PRIVACY-REVIEW.md. This is not a complete dependency or deployed-network audit.
- [x] Capture authentic PixelForge, PixelCutout and Salary Calculator interfaces with Playwright, commit compressed screenshots as same-origin assets, and integrate them into homepage cards and case studies. A post-deployment GitHub Actions job refreshes the captures.
- [ ] Complete physical-device and manual screen-reader testing.
- [ ] Capture clean-profile live network traces and inspect deployed browser storage for all data-sensitive apps.
- [x] Re-run Lighthouse on the deployed commit and review the new artifact before closing performance work.

## Release verification — 11 November 2026

The final homepage release is deployed at commit `dea5bb2ebd912600800a0479fa39d4db49ebf78b`.

- PR [#72](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/72) fixed the tablet text-size defect and established the 12px floor for utility/technical labels. The follow-up extended that floor to every viewport profile after the 1024px desktop profile exposed the same small labels.
- PR [#73](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/73) self-hosted the two authentic project icons, switched the homepage to the already-local Metronome screenshot, and added same-origin resource regression coverage.
- [Responsive browser and accessibility QA](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42974411330) passed at 360×800, 390×844, 768×1024, 1024×900 and 1440×1000. Navigation, project links, theme switching/persistence, overflow, PixelForge case-study behaviour and the Metronome local preview passed. The new initial-resource/image origin check also passed.
- The same run passed eight axe-core 4.14.0 WCAG A/AA scans with zero violations and all nine keyboard checks. Axe incomplete checks still require manual review; automated scans are not a screen-reader certification.
- [Lighthouse quality audit](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42974411418) passed with 100/100 in Performance, Accessibility, Best Practices and SEO.
- [Static build, generated-site checks and smoke tests](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42974325867) passed.

These are automated Chromium/Playwright and Lighthouse results for the homepage and the listed case-study routes. They do not certify physical devices, other browsers, manual screen-reader use, or the network/storage behaviour of the separate linked applications.

## Acceptance criteria

- A first-time visitor can understand the homepage and open a project without using filters or developer tools.
- Technical visitors can still reach implementation notes and diagnostics.
- Privacy copy clearly distinguishes local user-data processing from model/CDN downloads and is not stronger than the evidence.
- Salary estimates remain clearly labelled as independent and non-authoritative.
- Existing SEO, RSS, theme, accessibility foundations and GitHub Pages deployment remain intact.
- npm run check, npm run build and npm test pass before merge.


## Authentic project preview capture — 11 November 2026

PR [#76](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/76) added a Playwright capture workflow, merged after all repository verification checks passed. The workflow runs after a successful GitHub Pages deployment and can also be run manually. It captures the real production interfaces for PixelForge Studio, PixelCutout and the Sikkim Government Salary Calculator in isolated Chromium contexts at 1440×900, checks the expected interface content and HTTP response, then commits compressed JPEGs to `static/images/project-previews/`.

The first production capture completed successfully in [workflow run #42981740301](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42981740301). The resulting files are approximately 103.5 KB (PixelForge), 73.8 KB (PixelCutout) and 78.1 KB (Salary Calculator). PR [#77](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/77) integrates the captured assets into the homepage cards and all four case-study pages, including the existing Metronome preview.

Screenshot captures are visual evidence of the initial interface only. They do not imply successful interaction testing, certify privacy/network behaviour, or replace physical-device and manual assistive-technology checks.


## Closure verification — 11 November 2026

The current homepage source and refreshed preview images are on `main`. The most recent deployment from the merge of PRs #74 and #59 passed the static build, Svelte checks, high-severity dependency audit, generated-link validation and smoke tests in [deployment run #42988739521](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42988739521). Subsequent live quality runs passed:

- [Responsive browser and accessibility QA #42988832856](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42988832856): five responsive profiles (360×800, 390×844, 768×1024, 1024×900 and 1440×1000), same-origin image/resource checks, navigation, theme persistence and case-study checks passed. Eight axe-core WCAG A/AA scans reported zero violations; keyboard checks passed.
- [Lighthouse audit #42988832880](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42988832880): Performance 99, Accessibility 100, Best Practices 100 and SEO 100. The report is retained as a GitHub Actions artifact. The 99 Performance result is reported as measured; no claim of a perfect 100 is made.
- [Live preview capture #42988832889](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42988832889): all three external application pages returned HTTP 200 and passed expected-content checks. Refreshed JPEG previews were committed as `43e751b93f24d4d59ae3d138eb0b67dd0c027c64`.

A workflow gap was found during closure: preview captures were committed by `github-actions[bot]`, but that commit does not automatically trigger another `push` workflow. The capture workflow now explicitly dispatches the GitHub Pages deployment when it commits changed preview images. A regression test protects this behaviour. The next homepage merge will deploy the already-refreshed preview assets.

The homepage privacy FAQ was tightened to avoid implying that model downloads prove the absence of image uploads. It now distinguishes PixelCutout's external model/runtime downloads from its intended in-browser image processing and explicitly discloses that clean-profile network and storage checks across the linked apps remain pending. PixelForge's browser-local autosave copy now also mentions browser-storage eviction and separate backups. The PixelCutout card label no longer makes an unverified "privacy-first" claim.

### Remaining non-code verification gates

The following are intentionally not marked complete by CI or source review alone:

- Physical-device touch and assistive-technology testing, including Android/iOS and manual screen-reader review.
- Clean-profile live network traces and browser-storage inspection across PixelForge, PixelCutout and the Salary Calculator.
- Exhaustive source/dependency review and signed-order verification of the Salary Calculator's formulas/effective dates.

These are evidence and human-validation tasks, not missing homepage features. The site continues to use conservative privacy language until those checks are completed. Keep untested device/browser combinations marked **Not tested** in the compatibility register.


## Final production verification — 11 November 2026

The homepage is deployed from `main` commit `56096739972e56f81b8eb3e12b5c61791f646886`. The final deployment and all post-deployment checks passed:

- [GitHub Pages deployment #42990424192](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42990424192): build, dependency audit, Svelte checks, generated internal links, smoke tests, Pages artifact and deployment all successful.
- [Responsive and accessibility QA #42990517039](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42990517039): 360×800, 390×844, 768×1024, 1024×900 and 1440×1000 passed; 8 axe-core scans returned zero WCAG A/AA violations; keyboard navigation and command-palette focus checks passed.
- [Lighthouse audit #42990517096](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42990517096): Performance 100, Accessibility 100, Best Practices 100 and SEO 100. FCP 1.3 s, LCP 1.3 s, TBT 30 ms and CLS 0.
- [Live preview capture #42990517127](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42990517127): PixelForge, PixelCutout and Salary Calculator interfaces returned HTTP 200 and the generated previews were unchanged after capture.

A separate live content check successfully extracted both the application pages and project-detail pages for PixelForge Studio, Metronome, the Salary Calculator and PixelCutout. The 11 November note in this log incorrectly stated that PixelCutout's current release supported sequential batch processing for up to 20 images and ZIP export. That claim is withdrawn: the current PixelCutout README and Project Tracker v1.4 (updated 22 November 2026) define a one-image-at-a-time product and explicitly place batch queues and ZIP export out of scope; crop tools are also outside the current release. The homepage case study and card are corrected on 23 November to match that current product scope. Regression tests prevent the unsupported batch, ZIP and crop claims from returning.

The automated QA results do not substitute for physical Android/iOS testing, manual screen-reader review or clean-profile network/storage inspection across the linked applications. Those remain explicitly unverified evidence gates rather than homepage implementation blockers.

## Resume checkpoint — 11 November 2026

A resume-first implementation register is now maintained in [HOMEPAGE-IMPLEMENTATION-HANDOFF.md](./HOMEPAGE-IMPLEMENTATION-HANDOFF.md). It records the baseline commit, latest successful GitHub Actions runs, current feature inventory, ordered remaining work, local verification commands and a restart protocol. The current main baseline at the time of writing was `8ce2c9813018d4ac141f82edf40c71bf8315dec5`; re-fetch `main` before continuing.

The latest observed main-branch runs succeeded: GitHub Pages deployment #42991798095, verification #42991797941, Lighthouse #42991899830, responsive/accessibility QA #42991899862 and live preview capture #42991899832. These automated results do not close manual physical-device/screen-reader checks or clean-profile privacy network/storage checks for linked applications. The current checked-in deploy workflow configures GitHub Pages only; Vercel deployment parity remains unverified and is explicitly tracked in the handoff.

No open PRs were returned by the repository query at this checkpoint. PRs #74 and #59 are merged. TypeScript 7 PR #60 was closed without merging because `svelte-check@4.7.8` does not accept TypeScript 7 and clean installation fails; retain TypeScript 6 until compatibility is confirmed.


## Source-backed case-study FAQs — 23 November 2026

Added native, keyboard-operable disclosure FAQs to the PixelForge Studio, PixelCutout and Sikkim Government Salary Calculator case studies. Questions and answers are maintained in the shared project catalogue so content stays alongside each project's source, constraints and privacy note. Answers cover documented local autosave/recovery and file-size guardrails, PixelCutout's one-image and AI-download behaviour, and the Salary Calculator's estimate-only status and unautomated rule-dependent cases. Metronome FAQs were added in a follow-up after inspecting its actual React components (`src/Metronome.tsx`, `Slider.tsx`, `Tempo.tsx` and `PlayButton.tsx`), which verify its 30–240 BPM range, 80 BPM default, 1/4–4/4 meter options and localStorage-backed theme choice. Regression tests inspect the built HTML for the expected questions and source-backed answers.


### Metronome FAQ source review — 23 November 2026

The initial FAQ pass omitted Metronome because its README contains only a screenshot. A subsequent review of the live source repository confirmed concrete behaviours in `src/Metronome.tsx`, `src/components/Slider.tsx`, `src/components/Tempo.tsx`, `src/components/PlayButton.tsx` and `src/App.tsx`. The case study now answers the documented tempo range (30–240 BPM), default tempo (80 BPM), available beat choices (1/4 through 4/4, default 3/4), tempo changes during playback and browser-local dark-mode preference. These are implementation facts, not broader compatibility or audio-performance guarantees.


## Lighthouse accessible-name remediation — 23 November 2026

The 22 November Lighthouse JSON artifact reported a failed `label-content-name-mismatch` audit for the mobile navigation disclosure: its visible text was “Menu” while its explicit accessible name was “Open main navigation”. Removed the unnecessary `aria-label` so the native `summary` control exposes its visible “Menu” label as its accessible name, and added a generated-HTML regression test to keep the visible label and accessible name aligned. The audit report remains available from workflow run [#45056125512](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/45056125512).


## Responsive project-preview delivery — 23 November 2026

PR [#98](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/98) adds responsive AVIF/WebP variants for the four authentic application screenshots. Each source is encoded at 480, 768, 1200 and 1440 pixels wide in both formats. The shared picture component prefers AVIF, then WebP, then falls back to the original JPG/PNG. The original screenshots are unchanged.

The optimizer report from GitHub Actions run [#45132643426](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/45132643426) records these 1440px comparisons:

| Project | Original | AVIF | Reduction |
| --- | ---: | ---: | ---: |
| PixelForge Studio | 103,501 B | 33,017 B | 68.1% |
| Metronome | 19,704 B | 4,706 B | 76.1% |
| Salary Calculator | 78,113 B | 23,927 B | 69.4% |
| PixelCutout | 72,584 B | 28,122 B | 61.3% |
| **Combined** | **273,902 B** | **89,772 B** | **67.2%** |

These are measured source/variant byte counts, not a measured page-load improvement. The browser selects an appropriate width and format; a new deployed Lighthouse run is needed to evaluate actual transfer and performance. The Lighthouse cache-lifetime finding remains a hosting limitation: GitHub Pages does not expose per-file response-header configuration in this project.


## Final responsive-preview verification — 23 November 2026

The optimized preview refresh workflow and PixelCutout capture selector fix are now merged. The final capture job [#45134276090](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/45134276090) updated all four app screenshots and regenerated the 32 responsive AVIF/WebP files in one commit. GitHub Pages deployment [#45134474049](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/45134474049) passed. The latest 1440px AVIF set totals 79,069 B against 253,456 B for the originals (68.8% lower). The latest Lighthouse image-delivery audits each scored 1.0; the measured Performance score was 98 with all other categories at 100. Responsive/accessibility QA [#45134276100](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/45134276100) passed five viewports and eight axe-core scans with zero violations.


## Conservative project structured data — 23 November 2026

Added schema.org `SoftwareApplication` JSON-LD to the four prerendered case-study pages. The payload uses only existing catalogue fields: project name, case-study summary, category, live URL and source repository. It intentionally omits ratings, prices, operating-system claims and other metadata that has not been independently established. JSON is serialized and HTML-significant characters are Unicode-escaped before being emitted in the head. Generated-site tests parse each JSON-LD block and assert its required fields and safe escaping.


## Phase 6 — maintenance, monitoring and handoff — 15 December 2026

**Status:** Implementation complete for this release checkpoint; routine maintenance remains ongoing.

- [x] Keep GitHub Pages as the only production deployment target and verify the deployed main commit after every homepage release.
- [x] Maintain clean-install, dependency audit, Svelte check, static build, internal-link and generated-site smoke checks in the release workflow.
- [x] Keep responsive browser QA, Lighthouse, live screenshot capture and source-privacy review as separate evidence-producing workflows with explicit evidence boundaries.
- [x] Refresh authentic preview screenshots for all nine featured projects; preserve last-known-good assets when an individual target is unavailable.
- [x] Document the nine-project capture targets, responsive variants, regeneration lifecycle and hosting constraints.
- [x] Extend the daily monitor to check the homepage, all nine linked application endpoints, nine project-note routes, sitemap, robots, RSS, custom 404 document, five newly introduced preview variants and the actual unknown-route 404 response.
- [x] Keep homepage availability and linked-app availability in separate jobs so an external app failure is not misreported as a homepage outage.
- [x] Keep the monitor timestamped and report per-endpoint status plus a summary in the GitHub Actions run.
- [x] Update README, implementation handoff, engineering blueprint and preview pipeline with the current production SHA, run links, workflow responsibilities and outstanding validation gates.
- [x] Record rollback and incident-recovery steps in the operations guide.

**Acceptance:** The homepage has one documented and verified production path; release and post-deploy quality workflows are reproducible; daily monitoring checks both the core site and the published routes/assets without conflating external outages; authentic previews are refreshable; and a dated handoff lets the next maintainer resume without guessing.

**Still open outside Phase 6:** Phase 5 human and domain-specific evidence gates remain open, including physical-device/screen-reader review, independent Salary Calculator rule review, representative PixelCutout quality, PDF Utils real-file fidelity and broader Metronome/GuitarLab interaction checks. Phase 6 completion does not close those product-quality gates.


### Phase 6 release verification — 15 December 2026

The monitor rollout passed its first corrected post-deployment run [#49614377161](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49614377161): 20/20 homepage route/discovery-asset checks passed, including the unknown-route HTTP 404, and all 9/9 linked application endpoints returned HTTP 200. Main verification [#49614207973](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49614207973) and GitHub Pages deployment [#49614208054](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49614208054) passed for production SHA `a2c0180ee5539a7921843c65ed77307b875b7f04`.

**Phase 6 is complete for this release checkpoint.** Daily/manual/post-deploy monitoring, nine-project preview maintenance, GitHub Pages-only release operations and a dated resume/rollback handoff are implemented. Phase 5 human and domain-specific review gates remain open as documented above.
