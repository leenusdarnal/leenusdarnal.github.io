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
- [x] Add repeatable source-pattern audits for PixelForge, PixelCutout and Salary Calculator; these identify candidate code locations, not privacy verdicts ([#51915537143](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51915537143)).
- [x] Capture bounded clean-profile traces for PixelForge autosave/recovery/PNG/.pfs export, PixelCutout manual/AI removal, and Salary Calculator synthetic arithmetic/reset ([#51915537071](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51915537071)). Broader routes, retention/deletion and deployment attestation remain open.
- Verify salary calculations and effective dates against the calculator's cited Government orders; add regression cases for the main pay levels, DA and deductions.
- Publish only privacy claims tied to a tested commit and dated evidence.

### P1 — visitor experience
- [x] Capture authentic screenshots for PixelForge, PixelCutout and Salary Calculator. PR [#77](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/77) integrated the real Playwright captures as same-origin JPEG assets in the homepage cards and case studies; the post-deployment workflow refreshes them.
- [x] Improve each project card's what-it-does / who-it-helps / first-action hierarchy with shared, catalogue-driven audience and first-step guidance.
- [x] Keep technical diagnostics collapsed and clearly labelled for developers.
- [x] Ensure project cards and case studies have clear feedback/source paths.

### P2 — project trust and discoverability
- Add project-specific social images only when genuine project assets are available.
- [x] Add a dated What's New section with verified 11 November 2026 project and quality updates.
- [x] Expand case-study FAQs with browser support, offline behaviour, backups and limitations where confirmed.
- [x] Add conservative SoftwareApplication JSON-LD to all four case studies using the existing catalogue's name, summary, category, live URL and source repository; omit ratings, prices and unsupported platform claims.

### P3 — quality and performance
- [x] Add responsive browser-level end-to-end checks for navigation, theme switching and persistence, project links, FAQ and the PixelForge case-study path at 320, 360, 390, 768, 1024 and 1440 CSS-pixel viewport widths.
- [x] Add automated axe-core WCAG 2.2 A/AA checks for the homepage (light/dark), developer panel, command palette and all eight curated case studies.
- [x] Add keyboard-only checks for skip navigation, visible focus, theme activation/persistence, developer tools, command-palette arrow navigation and Escape focus restoration.
- [ ] Complete manual screen-reader testing and review axe-incomplete checks for colour contrast, ARIA states and text-link distinction. **Deferred to a future phase at the project owner's request; keep Not tested.** Automated scans remain necessary but are not a substitute.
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
- [x] Add a deployed Playwright guard that fails if homepage images or initial resource loads use a cross-origin origin.
- [~] Perform a targeted source-pattern scan of key application modules for network APIs and browser storage; findings and scope are recorded in PROJECT-PRIVACY-REVIEW.md. This is not a complete dependency or deployed-network audit.
- [x] Capture authentic PixelForge, PixelCutout and Salary Calculator interfaces with Playwright, commit compressed screenshots as same-origin assets, and integrate them into homepage cards and case studies. A post-deployment GitHub Actions job refreshes the captures.
- [ ] Complete physical-device and manual screen-reader testing. **Deferred to a future phase at the project owner's request; keep physical Android/iOS and assistive-technology combinations marked Not tested.**
- [ ] Capture clean-profile live network traces and inspect deployed browser storage for all data-sensitive apps.
- [x] Re-run Lighthouse on the deployed commit and review the new artifact before closing performance work.

## Release verification — 11 November 2026

The final homepage release is deployed at commit `dea5bb2ebd912600800a0479fa39d4db49ebf78b`.

- PR [#72](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/72) fixed the tablet text-size defect and established the 12px floor for utility/technical labels. The follow-up extended that floor to every viewport profile after the 1024px desktop profile exposed the same small labels.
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


The automated QA results do not substitute for physical Android/iOS testing, manual screen-reader review or clean-profile network/storage inspection across the linked applications. Those remain explicitly unverified evidence gates rather than homepage implementation blockers.

## Resume checkpoint — 11 November 2026

A resume-first implementation register is now maintained in [HOMEPAGE-IMPLEMENTATION-HANDOFF.md](./HOMEPAGE-IMPLEMENTATION-HANDOFF.md). It records the baseline commit, latest successful GitHub Actions runs, current feature inventory, ordered remaining work, local verification commands and a restart protocol. The current main baseline at the time of writing was `8ce2c9813018d4ac141f82edf40c71bf8315dec5`; re-fetch `main` before continuing.

The latest observed main-branch runs succeeded: GitHub Pages deployment #42991798095, verification #42991797941, Lighthouse #42991899830, responsive/accessibility QA #42991899862 and live preview capture #42991899832. These automated results do not close manual physical-device/screen-reader checks or clean-profile privacy network/storage checks for linked applications. The current checked-in deploy workflow configures GitHub Pages only; Vercel deployment parity remains unverified and is explicitly tracked in the handoff.

No open PRs were returned by the repository query at this checkpoint. PRs #74 and #59 are merged. TypeScript 7 PR #60 was closed without merging because `svelte-check@4.7.8` does not accept TypeScript 7 and clean installation fails; retain TypeScript 6 until compatibility is confirmed.


## Source-backed case-study FAQs — 23 November 2026






## Lighthouse accessible-name remediation — 23 November 2026

The 22 November Lighthouse JSON artifact reported a failed `label-content-name-mismatch` audit for the mobile navigation disclosure: its visible text was “Menu” while its explicit accessible name was “Open main navigation”. Removed the unnecessary `aria-label` so the native `summary` control exposes its visible “Menu” label as its accessible name, and added a generated-HTML regression test to keep the visible label and accessible name aligned. The audit report remains available from workflow run [#45056125512](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/45056125512).


## Responsive project-preview delivery — 23 November 2026

PR [#98](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/98) adds responsive AVIF/WebP variants for the four authentic application screenshots. Each source is encoded at 480, 768, 1200 and 1440 pixels wide in both formats. The shared picture component prefers AVIF, then WebP, then falls back to the original JPG/PNG. The original screenshots are unchanged.

The optimizer report from GitHub Actions run [#45132643426](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/45132643426) records these 1440px comparisons:

| Project | Original | AVIF | Reduction |
| --- | ---: | ---: | ---: |
| PixelForge Studio | 103,501 B | 33,017 B | 68.1% |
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



### Phase 6 release verification — 15 December 2026

The monitor rollout passed its first corrected post-deployment run [#49614377161](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49614377161): 20/20 homepage route/discovery-asset checks passed, including the unknown-route HTTP 404, and all 9/9 linked application endpoints returned HTTP 200. Main verification [#49614207973](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49614207973) and GitHub Pages deployment [#49614208054](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49614208054) passed for production SHA `a2c0180ee5539a7921843c65ed77307b875b7f04`.

**Phase 6 is complete for this release checkpoint.** Daily/manual/post-deploy monitoring, nine-project preview maintenance, GitHub Pages-only release operations and a dated resume/rollback handoff are implemented. Phase 5 human and domain-specific review gates remain open as documented above.


## December 26, 2026 implementation and release closeout

The focused continuation has been merged and deployed to GitHub Pages. The release commit is da014d7b525f1cf471ad3ad4aa68c7051d4d6137.

- [x] Add restrained project-preview hover/focus feedback; respect coarse pointers and reduced-motion (PR #195).
- [x] Optimize the existing eight project preview images without replacing authentic source captures (PR #196).
- [x] Add the existing authentic ForgeKit screenshot to the featured card; label it as a guide preview, not a live app (PR #197).
- [x] Add no-motion touch-active feedback to project cards and actions (PR #197).
- [x] Refresh dated latest-commit snapshots and current source-update links for all eight catalogue records while retaining prior update history (PR #198).
- [x] Keep ForgeKit explicitly pinned first; sort the remaining catalogue by source commit date.
- [x] Correct the shared project-update link target size to 24px after the live axe run identified five case-study failures (PR #199).
- [x] Pass main verification [#51912424704](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912424704) and GitHub Pages deployment [#51912424726](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912424726).
- [x] Pass six responsive profiles and all 12 axe scans with zero WCAG A/AA violations; keyboard and reduced-motion checks passed ([#51912511061](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912511061)).
- [x] Re-run Lighthouse on the current deployed commit: Performance 98, Accessibility 100, Best Practices 100, SEO 100 ([#51912511032](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912511032)).
- [x] Verify homepage and linked-app availability in separate monitor jobs ([#51912511046](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912511046)).
- [x] Complete the authentic project-preview capture/optimization workflow ([#51912511025](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912511025)).

The earlier 26 December axe run [#51912052230](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912052230) found undersized “View commit” targets on five case studies. The issue was fixed in PR #199; the subsequent run #51912511061 reports zero violations on all 12 scans. The failed run is retained here as evidence of detection and correction, not hidden.

**Implementation status:** the current homepage code/design and automated release checks are complete for this checkpoint. **Human and linked-product evidence remains open:** physical Android/iOS and screen-reader checks; linked-app runtime privacy/storage traces; Salary Calculator independent data review; PixelCutout representative image-quality review; PDF Utils real-file fidelity/network review; Gazette Desk archive/security review; and GuitarLab curriculum/human review. Do not translate the homepage's green automated suite into those separate product claims.

The TypeScript 7 dependency-only proposal was not merged. The Svelte checker requires a dedicated content-mapper migration first; TypeScript 6 remains the supported production toolchain until that migration is tested end-to-end.


## Linked-app runtime evidence refresh — 26 December 2026

The traceability-enabled clean-profile runtime audit [#51915537071](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51915537071) passed. It verified the bounded synthetic workflows for PixelForge autosave/recovery/export, PixelCutout manual and AI processing, and Salary Calculator arithmetic/reset. The matching static source-pattern scan [#51915537143](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51915537143) also passed.

The source HEADs are recorded with observation times in the runtime artifact, but they do not attest the exact revisions deployed at the live URLs. The audit recorded no request bodies in the tested interactions. PixelCutout AI mode loaded 10 Hugging Face model/CDN and two jsDelivr ONNX Runtime assets after the user started removal; this expected asset traffic must not be misrepresented as no external requests.

**Remaining work:** broader route/tool and error-path traces, storage deletion/retention and backup/restore review, deployment-to-source attestation, Salary Calculator's second reviewer/effective-date/applicability checks, and PixelCutout representative visual-quality review. Physical Android/iOS and manual screen-reader testing is explicitly deferred to a future phase at the project owner's request and remains Not tested.


## PixelForge recovery deletion and final capture close-out — 26 December 2026

- [x] Extend the clean-profile runtime audit to exercise PixelForge's explicit **Clear saved recovery** confirmation using a synthetic 64×64 document (PR #204).
- [x] Verify the app's post-delete inventory reports no autosave and zero retained recovery copies; keep the current canvas open and compare Cache Storage names before/after.
- [x] Verify PNG and editable `.pfs` exports still work after the deletion scenario.
- [x] Pass the post-merge runtime audit [#51917610036](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917610036), artifact ID 17900605188. It observed one latest autosave and two recovery copies before clearing, then zero autosaves/copies, the preserved canvas/cache and zero deletion requests.
- [x] Pass main verification [#51917610022](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917610022) and GitHub Pages deployment [#51917609997](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917609997).
- [x] Pass six-profile responsive and 12-scan axe QA with zero WCAG A/AA violations; keyboard and reduced-motion checks passed ([#51917691394](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917691394)).
- [x] Pass Lighthouse on the deployed app-code commit: Performance 95, Accessibility 100, Best Practices 100, SEO 100 ([#51917691405](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917691405)).
- [x] Pass homepage and linked-app monitor [#51917691436](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917691436).
- [x] Refresh authentic screenshots and responsive image variants [#51917691427](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917691427), then deploy capture commit `3db9ae9` via [#51917921426](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917921426).

**Evidence boundary:** the successful PixelForge clear scenario proves only the exercised live workflow; it does not certify every storage/retention/deletion surface or other device. Source HEAD values remain context, not proof of the actual deployed app build. Salary Calculator second review, PixelCutout image-quality review and PDF Utils/Gazette Desk product-specific work remain open.

**Future-phase deferral:** physical Android/iOS and manual screen-reader testing is deferred at the project owner's request and remains Not tested. Continue non-device implementation and validation without reopening that testing scope in this phase.


## Release and preview refresh — 26 December 2026 (current checkpoint)

- [x] PR #240 validates persisted theme values strictly as `light` or `dark`; invalid values fall back to system preference. Merged application-code commit: `69adec1a338a3409396f0d782a245665e52b45ca`.
- [x] Verification [#51970172157](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51970172157) and GitHub Pages deployment [#51970172106](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51970172106) passed.
- [x] Responsive browser QA [#51970262779](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51970262779), Lighthouse [#51970262645](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51970262645), live-site monitor [#51970262646](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51970262646), and authentic preview capture/optimization [#51970262621](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51970262621) passed.
- [x] Preview workflow refreshed Meshspace original screenshot and six responsive AVIF/WebP variants in commit `c48534333951c8d605391bbc4150d99c777972fd`.
- [x] Follow-up GitHub Pages build/deploy [#51970613900](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51970613900) passed. Current main/production SHA: `c48534333951c8d605391bbc4150d99c777972fd`.

**Remaining evidence gates are unchanged:** independent Salary Calculator formula/effective-date review; PixelCutout image-quality review; PDF Utils file-fidelity/network review; Gazette Desk archive/security review; broader linked-app runtime route, storage, retention and deployment-attestation review. Physical Android/iOS and manual screen-reader checks remain deferred and **Not tested**. Green homepage CI does not close these product-specific gates.


## Salary Calculator source recheck — 26 December 2026

A further official Department of Personnel order was found during the read-only Salary Calculator review: [Notification No. M(164)/42/GEN/DOP dated 12 August 2026](https://www.dop.sikkim.gov.in/notificationdoc/M%28164%29.pdf). It expressly supersedes Notification No. M(164)/09/GEN/DOP dated 11 April 2018 and sets consolidated monthly pay for temporary-capacity appointments, including Group C/D grade-pay bands and specified posts; temporary-post drivers are addressed separately on a daily-wage basis. This is a material source that was not listed in the linked calculator's current homepage-referenced pay-rules register when inspected.

**Action boundary:** the linked Salary Calculator repository was inspected read-only; no file, branch, issue or PR was changed there. The homepage must not encode these rates or imply that the calculator currently applies them. The calculator owner should review the superseding order, determine whether temporary-capacity scenarios are in scope, and add its source/effective-date/applicability record and tests in that project's own repository. Homepage accuracy remains unverified until that product-side review and independent check are complete.

The same review reconfirmed that the 2018 Gazette No. 333 rules are deemed effective from 1 January 2016 and contain employee-category exclusions; the 27 October 2025 EOL/increment clarification states that qualifying service and continuous six-month EOL affect the common 1 January/1 July increment date. These official sources are useful rule context, not sufficient to certify individual employee eligibility or a complete salary calculation.


## Expanded linked-app route inventory — 26 December 2026

The clean-profile runtime workflow now observes all eight featured applications at first load, including request/response metadata, page and console errors, and names-only browser-storage inventories. It additionally follows seven observed public GuitarLab routes and the three publicly linked PDF Utils secondary routes under `/pdf-utils/`. Source commit lookup accepts GitHub's 40-character SHA-1 and 64-character SHA-256 object identifiers. Detailed synthetic interactions cover PixelForge Studio, PixelCutout and the Salary Calculator, and now add one PDF Utils local text-extraction/TXT-download workflow using a generated single-page PDF. This is a homepage-owned evidence expansion; linked repositories remain read-only.

The post-merge artifact must be reviewed before recording outcomes. The wider route inventory does not close PDF file-fidelity/upload-flow testing, Gazette Desk archive and provenance validation, GuitarLab curriculum review, MeshSpace model import/export validation, or exact deployed-revision attestation.


## Corrected linked-app audit evidence — 26 December 2026

- [x] Expanded clean-profile audit [#51976188573](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51976188573) passed on 72439811094e3be7963d6b4ae9ad82262fc334c1; artifact ID 17923365640.
- [x] All eight app home pages returned HTTP 200 with zero page errors; 7/7 GuitarLab routes and 3/3 PDF Utils routes returned HTTP 200 after the /pdf-utils/ base-path correction.
- [x] All captured request bodies were absent; only PixelCutout AI's 12 approved model/runtime asset requests used third-party hosts. Synthetic PixelForge recovery/export, PixelCutout manual/AI, and Salary Calculator arithmetic/reset scenarios passed.
- [x] ForgeKit's 64-character SHA-256 repository commit identifier is now recorded by the source lookup.
- [x] Exact-commit homepage verification, GitHub Pages deployment, source scan, responsive QA, Lighthouse, preview refresh and site monitor all passed (run IDs are recorded in the implementation handoff/privacy review).

**Still open and not implicitly closed by this audit:** Gazette Desk had one console error counter with no retained message; MeshSpace model import/export; PDF Utils real-file fidelity and operation-specific network review; Gazette Desk completeness/provenance/backup/security; GuitarLab qualified curriculum review; Salary Calculator independent formula/rule applicability review. Exact deployed-revision attestation remains unavailable. Physical-device and manual screen-reader checks remain deferred / Not tested.


## Eight-app runtime audit results — 26 December 2026

- [x] Repair the runtime audit diagnostic runner and add `node --check` validation for both audit scripts to PR CI (PRs #247 and #248).
- [x] Pass the corrected eight-app clean-profile runtime audit [#51981420114](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51981420114), artifact ID 17924328513, on homepage main SHA `6e591e2dc0654679730f31f3a22cce4fac5d6049`.
- [x] Observe all eight app home pages at HTTP 200 with zero uncaught page errors; all seven sampled GuitarLab routes and all three sampled PDF Utils routes returned HTTP 200.
- [x] Pass PixelForge autosave/restore, explicit recovery deletion, and PNG/editable-project export with synthetic content.
- [x] Pass PixelCutout manual colour-removal and AI inference with synthetic content; all 12 third-party requests were expected model/runtime assets from Hugging Face/CDN and jsDelivr, with no unexpected third-party origin or request body observed.
- [x] Pass Salary Calculator synthetic arithmetic and clear/reset workflow.
- [x] Capture sanitized console and uncaught page errors; include syntax validation in routine PR checks.

**New app-owner finding — Gazette Desk:** the live root page produces one CSP console error: an inline script is blocked by the current `script-src` allowlist (root document, line 6). No uncaught page error occurred and the page returned HTTP 200. This is not fixable within the homepage repository without changing the external app; keep its repository read-only. The Gazette Desk owner should remove/externalize the inline script or explicitly authorize its exact stable hash/nonce. Do not broadly enable `'unsafe-inline'`. Re-run the audit after remediation.

**Still open:** Gazette Desk archive/provenance/backup/security review and CSP remediation; PDF Utils real-file fidelity and operation-specific network review; MeshSpace import/export; GuitarLab curriculum review; PixelCutout representative image-quality review; Salary Calculator independent formula/rule applicability review; exact deployed-revision attestation. Storage inventories are names-only and the run is bounded, not a privacy certification. Physical Android/iOS and manual screen-reader testing remain deferred and **Not tested**.


## PDF Utils runtime probe and latest preview evidence — 26 December 2026

- [x] Merged [PR #251](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/251): add a homepage-owned generated single-page PDF fixture and a live PDF Utils text-export runtime scenario. The fixture's PDF header, xref table and object offsets are tested; no real document data is used.
- [x] Exact-head verification [#51984578644](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51984578644), main verification [#51984816728](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51984816728), and GitHub Pages deployment [#51984816726](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51984816726) passed.
- [x] Clean-profile audit [#51984816729](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51984816729), artifact `17926049703`: all eight app home pages HTTP 200; zero uncaught page errors; GuitarLab routes 7/7 and PDF Utils routes 3/3 HTTP 200.
- [x] PDF Utils generated text-export workflow passed. The TXT preview and downloaded file contained the expected fixture text; 9 workflow requests, 0 third-party requests and 0 request bodies. The three secondary routes had zero third-party requests and zero request bodies as well. The PDF Utils source HEAD recorded for context was `7e0c3c1e5b8f6a0721d011d1cc612387bb7aa61c`; this does not attest the live deployed revision.
- [x] PixelForge, PixelCutout and Salary Calculator synthetic scenarios passed again. PixelCutout's 12 third-party model/runtime assets came only from the expected Hugging Face/jsDelivr destinations; no unexpected third-party requests or request bodies were observed.
- [x] Gazette Desk still emits one CSP console violation for the root inline theme script; no uncaught page error. The app-owner fix remains open and must not be replaced with broad `unsafe-inline`.
- [x] Authentic preview workflow [#51984894405](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51984894405) captured all eight live screenshots and rebuilt responsive variants with source masters preserved. Resulting asset commit `15e36997977d5161b172915a103c7e1e61ab51b9` deployed successfully ([#51985203582](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51985203582)).
- [x] Close stale ImgBot PRs #246 and #252 unmerged: both replace authentic source captures; optimized responsive derivatives are generated separately.

**Still open:** broader PDF real-file fidelity and operation coverage, Gazette Desk provenance/backup/security/CSP, MeshSpace model import/export, GuitarLab curriculum validation, PixelCutout representative image-quality review, Salary Calculator independent rule applicability, exact deployed-app revision attestations. Physical-device and manual screen-reader checks remain explicitly deferred / **Not tested**.


## MeshSpace local-library / viewport PNG verification and GuitarLab source consistency — 26 December 2026

- [x] Merged homepage-only synthetic GLB fixture and MeshSpace interaction probe in [PR #255](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/255). It imports a generated triangle GLB, verifies the local save, reopens from the IndexedDB library and removes it.
- [x] Expanded the probe in [PR #256](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/256) to reopen the same local model while network-offline and verify the visible **Export image** action downloads a valid 15,816-byte PNG. This is a viewport snapshot, not 3D geometry export.
- [x] Main verification [#51987272503](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987272503), Pages deployment [#51987272495](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987272495), and clean-profile runtime audit [#51987272513](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987272513) passed. Runtime artifact ID: `17927806084`.
- [x] MeshSpace scenario passed end-to-end: generated GLB import; local IndexedDB save; online and offline reopen; PNG signature/size and success-notice verification; explicit removal. The interaction had 0 network requests, 0 third-party requests, 0 request bodies and 0 POST/PUT/PATCH mutations. MeshSpace home returned HTTP 200 with zero page/console errors and zero third-party initial-load requests.
- [x] Traceability source HEAD observed: `9a3e86251e31f75f500b7b64f30e990c10fc72e9`; not an exact deployed-code attestation. No linked app code was edited.
- [x] Homepage responsive QA [#51987391993](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987391993), live monitor [#51987392007](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987392007) and Lighthouse [#51987392029](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987392029) passed; authentic capture [#51987392048](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987392048) refreshed all eight screenshots and preserved source masters. Screenshot-only commit `ddd1f6568965fffdd2a22a6f4b624758d1d5a880` deployed via [#51987742754](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987742754).
- [x] Read-only GuitarLab review found an inconsistency at source HEAD `c6d69797133ca49c9dad6ceb30376968e9668c00`: `content/curriculum/release.json` and `docs/CURRICULUM_DOCUMENTATION_INDEX.md` say active `curriculum-v1.0.19`, while `docs/CURRICULUM.md` opening paragraph still says `curriculum-v1.0.13`. Record for app-owner documentation correction; no linked repo edits.

**Remaining:** MeshSpace multi-format real-file acceptance and any 3D mesh export (not verified or claimed); GuitarLab v1.0.13/v1.0.19 overview consistency correction, and qualified instructor/curriculum-owner review of musical correctness, playability, mapping, prerequisite and assessment profiles. PDF Utils real files, Gazette Desk CSP/provenance/backup/security, PixelCutout representative image quality, Salary Calculator independent applicability and exact deployed-revision attestation remain open. Physical-device and manual screen-reader testing remain deferred / **Not tested**.


## Salary Calculator: arithmetic boundary and August 2026 DOP notification — 26 December 2026

- [x] Read-only review of `leenusdarnal/sikkim-govt-salary-calculator-` at source HEAD `2bd719b711678d8a0f00ab51816888c74077bcb9` confirmed the current salary helper is arithmetic-only: non-negative finite input normalization, basic pay plus manually entered allowances, deductions capped at gross, and net as gross less deductions. Its tests cover arithmetic examples, excessive deductions, invalid values and defaults. It does not compute employee eligibility, pay-level selection, allowance/deduction rates or increment dates.
- [x] The pay matrix code is a source lookup; the project reports 794 tested Gazette Part A cells, of which 549 overlap the State Bank annexure and 245 are manually transcribed from Gazette-only levels. Independent second-review sign-off and employee applicability review remain open.
- [x] Official DOP Notification [M(164)/42/GEN/DOP dated 12 August 2026](https://www.dop.sikkim.gov.in/notificationdoc/M%28164%29.pdf) was compared with the linked app README and `docs/PAY_RULES_REGISTER.md` / product plan. The DOP archive lists it, but the linked app documents do not. The notification expressly supersedes M(164)/09/GEN/DOP (11 April 2018) and sets consolidated-pay provisions for temporary-capacity Group C/D equivalents and enumerated posts, with drivers handled by Labour Department daily-wage rates.
- [x] Logged this as a read-only app-owner gap. It is not a general pay-matrix revision, and no rate or eligibility rule was added to the homepage or the linked app. Owner should add the official source and supersession relationship to the source register, determine temporary-capacity product scope and category mapping, obtain independent review, and only then consider tested implementation.

**Still open:** full Gazette matrix second review and employee applicability; temporary-capacity notification register entry and scope decision; 2020/2019 regularisation source verification; increment/EOL edge cases; any DA/HRA/GIS/NPS/professional-tax or other current rates with effective dates and eligibility; official rounding/calculation tests; and exact deployed app revision evidence. The app remains an early non-official manual arithmetic estimate, not payroll calculation. Do not add unsupported statutory rates or conflate temporary-capacity consolidated pay with regular employee matrix pay.
