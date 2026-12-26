# Homepage implementation handoff

**Checkpoint:** 26 December 2026  
**Repository:** https://github.com/leenusdarnal/leenusdarnal.github.io  
**Default branch at checkpoint:** `main`  
**Production code/assets checkpoint at start of this continuation:** `f11750a7a725e009fc5a77eedac57accb9894495`  
**Latest homepage audit/code commit:** `cb634de51549fc5b2b1f0bc0e6fc5cdaf9cf0ee5`  
**Latest deployed preview/assets commit:** `ddd1f6568965fffdd2a22a6f4b624758d1d5a880`  
**Historical baseline (11 November):** `8ce2c9813018d4ac141f82edf40c71bf8315dec5`  
**Production URL:** https://leenusdarnal.github.io/  
**Purpose:** Resume implementation later without repeating discovery or treating unverified work as complete.  
**Hosting decision (23 November 2026):** GitHub Pages is the only intended deployment target for this repository. Do not configure or deploy this site to Vercel.

## Executive status

The homepage is release-verified and deployed on GitHub Pages. The latest homepage audit/code change is `cb634de51549fc5b2b1f0bc0e6fc5cdaf9cf0ee5`; main verification [#51987272503](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987272503), Pages deployment [#51987272495](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987272495), and expanded clean-profile runtime audit [#51987272513](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987272513) passed. Responsive browser QA [#51987391993](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987391993), live-site monitoring [#51987392007](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987392007), and Lighthouse [#51987392029](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987392029) also passed. The authentic preview job [#51987392048](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987392048) recaptured all eight project screens (HTTP 200) and rebuilt responsive variants while preserving source masters; screenshot/assets commit `ddd1f6568965fffdd2a22a6f4b624758d1d5a880` was deployed successfully by [#51987742754](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987742754).

This is **not certified as 100% complete**. Automated homepage implementation is current; the remaining work is evidence that cannot be inferred from a homepage build: physical-device and manual assistive-technology review, clean-profile runtime privacy traces for linked applications, independent domain/product correctness reviews and ongoing maintenance.

Do not equate a green CI run or a Lighthouse score with complete privacy, accessibility, device compatibility or product correctness.

## Historical repository and release baseline — 11 November 2026

The repository is a SvelteKit + Svelte 5 + Tailwind CSS 4 static site. It uses the SvelteKit static adapter with a `404.html` fallback. Project discovery is intentionally filter-free; the audience is hybrid (people using the tools and developers inspecting how they are built). The site is not intended to be a résumé or government-employment showcase.

At the time of this checkpoint:

- `main` was at `8ce2c9813018d4ac141f82edf40c71bf8315dec5`.
- No open pull requests were returned by the repository's open-PR query.
- PR #74 (image optimization) and PR #59 (GitHub Actions artifact action update) had been merged.
- PR #60 (TypeScript 7.0.2) was closed without merging. The recorded reason is that `svelte-check@4.7.8` declares peer compatibility with TypeScript `^5 || ^6`, and `npm ci` fails with ERESOLVE on TypeScript 7. Keep TypeScript 6 until the Svelte toolchain explicitly supports TypeScript 7 and the clean-install pipeline passes.
- GitHub Pages is the only deployment target configured in this repository's checked-in workflow. The owner confirmed on 23 November 2026 that GitHub Pages must remain the sole deployment target; Vercel setup and deployment are intentionally out of scope.

### Historical CI evidence — 11 November baseline

These were the latest relevant workflow runs visible during the checkpoint:

| Workflow | Run | Result |
| --- | --- | --- |
| Build and deploy SvelteKit site to GitHub Pages | [#42991798095](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42991798095) | Success |
| Verify SvelteKit site | [#42991797941](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42991797941) | Success |
| Lighthouse quality audit | [#42991899830](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42991899830) | Success |
| Responsive browser QA | [#42991899862](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42991899862) | Success |
| Capture live project preview screenshots | [#42991899832](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42991899832) | Success |

The workflow list showed these runs on `main` at the baseline commit above. Recheck run details and current branch state before relying on them after future changes.

### Existing implementation inventory

The current tree contains:

- SvelteKit homepage and project case-study routes.
- Filter-free project discovery, hybrid hero/visitor paths, developer diagnostics, command palette and theme switcher.
- Personal Space configurator and guarded configuration-publishing workflow.
- Authentic project previews, local icons/fonts, social preview assets, sitemap, robots file, RSS feed and custom 404.
- Responsive browser QA, axe-core WCAG scans, keyboard checks, Lighthouse audit, generated-site smoke tests and internal-link validation.
- Security guidance, compatibility, quality, licensing and privacy registers.

See [README](../README.md), [homepage roadmap](./HOMEPAGE-IMPROVEMENT-ROADMAP.md), [privacy review](./PROJECT-PRIVACY-REVIEW.md), [browser compatibility](./BROWSER-COMPATIBILITY.md), [quality standard](./PROJECT-QUALITY-STANDARD.md) and [licensing inventory](./PROJECT-LICENSING-INVENTORY.md).

## Remaining work — resume in this order

### P0 — confirm GitHub Pages production state

- [x] Confirm the latest successful GitHub Pages build/deploy workflow corresponds to current reviewed main commit da014d7 — [deployment #51912424726](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912424726).
- [x] Verify the production homepage and linked-app availability after deployment — [monitor #51912511046](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912511046); the homepage and linked-app jobs both passed.
- [x] Keep GitHub Pages as the sole deployment path. No Vercel project or secondary production target is configured for this repository.

The production path is verified for this release checkpoint. Recheck it after every future merge; this is an operational gate, not a permanently completed task.

### P0 — complete the linked-app privacy/runtime audit

The current privacy register is a targeted source/documentation review, not a complete runtime audit. For PixelForge Studio, PixelCutout and the Salary Calculator:

- [ ] Use a clean browser profile and capture DevTools network logs for first load and each important workflow.
- [ ] Cover import/input, processing, AI model download where applicable, autosave, restore, export, reset/deletion and secondary tools.
- [ ] Confirm whether user images, salary/payroll data, or other entered content appear in any outbound request. Distinguish necessary third-party model/runtime downloads from user payload transmission.
- [ ] Inventory localStorage, sessionStorage, IndexedDB, Cache Storage, cookies and service-worker state, including keys, purpose, retention and deletion paths.
- [ ] Review all app routes, workers, service workers, API clients, analytics/error-reporting SDKs and production dependency requests.
- [ ] Record exact repository commit, browser/version, date, workflow and evidence for every conclusion.
- [ ] Keep homepage privacy copy conservative until the evidence supports a stronger statement.

### P1 — human accessibility and physical-device checks

- [ ] Test with at least one Android physical device and one iOS device if available; record actual device/OS/browser versions.
- [ ] Test touch targets, zoom/reflow, orientation, virtual keyboard interactions, theme, menus, command palette and case-study flows.
- [ ] Manually test a screen reader (for example TalkBack on Android and VoiceOver on iOS/macOS) through navigation, project cards, disclosures, theme control, command palette and forms/configurator.
- [ ] Review the axe-incomplete items recorded by the latest accessibility artifact: dynamic/variable contrast, ARIA states and link distinction in text blocks.
- [ ] Record unsupported combinations as **Not tested**, not passed.

### P1 — content and product correctness

- [ ] Recheck all four case studies against the current live applications and repositories. Verify features, limits, offline behaviour, browser support, export, recovery and privacy statements.
- [ ] Verify Salary Calculator formulae, effective dates and deductions against the applicable signed Government orders. Keep example data fictional.
- [ ] Refresh screenshots only from authentic current application interfaces; never fabricate screenshots or imply that a static screenshot proves interaction behaviour.
- [ ] Confirm every outbound link, demo URL, source repository, social metadata URL and contact path.
- [ ] Review the project licensing register; do not add licences or imply permission where the owner decision is unresolved.

### P2 — polish and ongoing maintenance

- [ ] Review the latest Lighthouse JSON artifact, not only the workflow conclusion. Keep scores measured and date-stamped; do not optimize solely for a perfect score.
- [ ] Review bundle size, image sizes, fonts, caching and Core Web Vitals. GitHub Pages has limited response-header configuration; document hosting constraints rather than adding ineffective configuration.
- [ ] Check Dependabot PRs individually. Do not auto-merge major dependency upgrades that break peer dependency constraints.
- [ ] Review GitHub Actions permissions, pinned action SHAs, workflow triggers, artifact retention and secrets exposure when workflows change.
- [ ] Keep the master ecosystem roadmap synchronized with this repository's actual state.

## Commands for a local continuation

Use Node.js 24 and the committed npm lockfile. Start from a clean checkout of the current `main`, then:

```sh
npm ci --no-audit --no-fund
npm audit --audit-level=high
npm run check
npm run build
node scripts/check-static-links.js
npm test
```

For live browser QA, use the existing workflow or install the same pinned test tools used by `.github/workflows/responsive-browser-qa.yml`:

```sh
npm install --no-save --package-lock=false --ignore-scripts playwright@1.62.1 axe-core@4.14.0
npx playwright install --with-deps chromium
SITE_URL=https://leenusdarnal.github.io/ node scripts/check-responsive.mjs
SITE_URL=https://leenusdarnal.github.io/ node scripts/check-accessibility.mjs
```

Do not commit the temporary no-save QA dependencies. Keep generated artifacts out of the repository unless the relevant workflow explicitly requires them.

## Resume protocol for the next session

1. Read this file first, then the homepage roadmap and privacy review.
2. Fetch the latest `main` SHA, open PR list, recent workflow runs and live deployment status. The baseline above is a checkpoint, not a guarantee that main has not moved.
3. Inspect any changes made since the baseline before editing. Do not overwrite newer work.
4. Pick the first unchecked P0 item. Keep changes small and verifiable.
5. Implement on a feature branch, run the local/CI checks, review the diff and open a PR.
6. Merge only when required checks pass and the change is safe. Do not merge failed or incompatible major dependency updates.
7. Verify the GitHub Pages production deployment after a merge.
8. Update this handoff, the homepage roadmap and privacy register with dated evidence, exact commit SHAs and run links. Mark an item complete only when its stated acceptance evidence exists.

## Definition of done

The homepage can be called release-complete for a given checkpoint only when:

- the production build and tests pass from a clean lockfile install;
- the GitHub Pages production site is live from the reviewed commit (no secondary deployment target is required);
- critical routes, links, metadata, assets and 404 behaviour are verified on production;
- responsive, keyboard and automated WCAG checks pass, with human screen-reader/device checks recorded;
- privacy claims are backed by source review and clean-profile runtime evidence for the linked applications;
- project facts, salary-calculator caveats, licensing and data-handling statements are current;
- all outstanding work is either completed or explicitly accepted as a documented limitation by the owner.

A future maintenance task does not automatically mean the implementation is incomplete. Conversely, a green CI run alone does not establish 100% completion.


## Continuation update — 23 November 2026

A repeatable static privacy source-pattern audit has been implemented for PixelForge Studio, PixelCutout and the Salary Calculator. See [PROJECT-PRIVACY-REVIEW.md](./PROJECT-PRIVACY-REVIEW.md) for its scope and limitations. The workflow report is a review aid only; the next P0 evidence step is to review its first artifact, then complete clean-profile request/payload and browser-storage traces. Do not mark runtime privacy as verified based on a source scan.


## Content correction — 23 November 2026

The PixelCutout case study was corrected to match the current app README and Project Tracker v1.4 (updated 22 November 2026): one image at a time, AI-assisted or manual colour removal, transparent PNG export, and no batch queue/ZIP or crop tools in the current scope. The previous homepage note claiming batch processing for 20 images and ZIP export was withdrawn. The updated catalogue regression test guards against those unsupported claims.


## Case-study FAQ implementation — 23 November 2026






## Lighthouse accessibility follow-up — 23 November 2026

The 22 November Lighthouse artifact identified a visible-label/accessibility-name mismatch on the mobile menu disclosure. Removed its explicit `aria-label` so the visible “Menu” text supplies the control name, and added a regression assertion against the generated homepage HTML. The next Lighthouse and responsive accessibility runs should confirm the result after deployment.


## Responsive project-preview optimisation — completed 23 November 2026

Added a shared `ProjectPreviewImage.svelte` component that offers AVIF first, WebP second and the authentic original JPG/PNG as the final fallback. The component selects 480, 768, 1200 or 1440-pixel sources using per-placement `sizes`, with lazy loading and intrinsic dimensions retained. The repeatable optimizer uses pinned Sharp 0.35.5 as a temporary CI-only tool; it is not added to the application's dependencies.

The branch-specific CI job is set to generate and commit all 32 modern variants to this pull request branch, then build the static site and run strict presence tests. See [PROJECT-PREVIEW-ASSET-PIPELINE.md](./PROJECT-PREVIEW-ASSET-PIPELINE.md). Merge only after reviewing the size report and successful CI. A new deployed Lighthouse run is required to measure the real result.


## Preview refresh consistency — 23 November 2026

The live project screenshot workflow now regenerates responsive AVIF/WebP variants immediately after capturing updated original screenshots and before its single asset commit. This prevents the source screenshot and its optimized variants from drifting apart on a later scheduled/manual refresh. Its workflow test checks the ordering and pinned optimizer version.


## PixelCutout preview-capture selector fix — 23 November 2026

The first post-deployment capture after modern image delivery failed while waiting for the stale expected phrase `Make your subject`. The current PixelCutout source page uses the heading “Keep the subject. Lose the background.” The capture selector now waits for the current heading text “Keep the subject.” and a regression test guards it. The capture workflow also now regenerates the AVIF/WebP derivatives after screenshots change, so the original and optimized assets are committed together.


## Final preview refresh and QA evidence — 23 November 2026

The PixelCutout live preview selector is fixed and the capture workflow completed successfully in [#45134276090](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/45134276090). All four authentic screenshots and their AVIF/WebP variants were refreshed together in commit `5134ca2d8694bd5c884ec5560cb008971e73713f`; the GitHub Pages deployment passed in [#45134474049](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/45134474049).

The current screenshot originals total 253,456 B and their 1440px AVIF versions total 79,069 B (68.8% lower). Post-optimization image audits passed in Lighthouse run [#45134276087](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/45134276087): modern formats, responsive images and efficient image encoding each scored 1.0. That run measured Performance 98, Accessibility 100, Best Practices 100 and SEO 100; LCP 1.5 s, TBT 170 ms and CLS 0. Cache-lifetime policy for 25 static resources remains a GitHub Pages hosting limitation.

Responsive/browser and accessibility QA passed in [#45134276100](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/45134276100): five viewport profiles, eight axe-core WCAG A/AA scans with zero violations, and keyboard/focus checks. The latest screenshot-refresh deployment and static build passed. The Lighthouse run was just before the final screenshot recapture commit; image generation/commit/deployment then succeeded using the same verified pipeline.


## Project structured data — 23 November 2026

Added one schema.org `SoftwareApplication` JSON-LD block per prerendered project case study. It is built only from the shared catalogue's name, summary, case-study category, live URL and source URL. No ratings, prices or platform claims are asserted. The serializer escapes HTML-significant characters; smoke tests parse the emitted JSON for all four project pages and check required fields.


## Current continuation checkpoint — 14 December 2026

**Active blueprint:** [Homepage engineering blueprint and phased implementation plan](./HOMEPAGE-ENGINEERING-BLUEPRINT-2026-12-14.md)  
**Current inspected main commit:** `2c0df36d939c13fce87ceb73c396292abe2028e0`  
**Production host:** GitHub Pages only.

The active blueprint supersedes the sequencing in older homepage roadmaps while preserving them as historical design and implementation evidence. The existing implementation is not to be rebuilt: the current site already includes the static SvelteKit architecture, shared project catalogue, project detail routes, theme/navigation, command palette/developer tools, Personal Space configurator, SEO/feed assets, responsive preview pipeline and multiple quality workflows.

### Verified current baseline

- The push-triggered SvelteKit verification and GitHub Pages deployment both succeeded for the inspected commit.
- The post-deployment Lighthouse workflow completed successfully.
- The current homepage also keeps source/architecture experiments separate from the five project records.

### Open failures and exact evidence

- [Responsive browser QA run #49156170501](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49156170501) failed at the 360px profile because the assertion expected four cards but found five. Update the assertion to follow the catalogue; do not remove GuitarLab to satisfy a stale test.
- [Preview capture run #49156170512](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49156170512) captured PixelForge and PixelCutout, then stopped when the old Salary Calculator Vercel URL returned HTTP 404.
- [Scheduled monitor run #49350490477](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49350490477) recorded HTTP 200 for the homepage and four other linked applications; the old Salary Calculator Vercel URL returned HTTP 404. This was an external project URL failure, not a homepage outage.
- The old Salary Calculator source path `leenusdarnal/SIKKIM-GOVERNMENT-SALARY-CALCULATOR` also returns 404. The replacement repository is `leenusdarnal/sikkim-govt-salary-calculator-`, with GitHub Pages enabled and a successful historical Pages deployment. Its README names `https://leenusdarnal.github.io/sikkim-govt-salary-calculator-/` as the homepage. A live rendered-page fetch on 14 December 2026 confirmed the expected Sikkim Government Salary Calculator page content at that URL; the old Vercel URL returned 404. The next Phase 0 slice can correct the homepage source/live links, with a fresh check immediately before the change.
- Three open PRs were visible at inspection: #106 (Actions setup-node 7.2.0), #89 (ImgBot) and #86 (TypeScript 7 major). Review separately; do not combine them with homepage work.

### Resume order

1. Read the active blueprint and preserve all existing verified capabilities.
2. Correct the Salary Calculator source/live references to the renamed repository and verified GitHub Pages preview; recheck the destination at implementation time.
3. Repair the responsive project-count assertion.
4. Separate homepage availability from external-project availability and make preview capture resilient to one unavailable target.
5. Run the full release gates and verify the deployed GitHub Pages site.
6. Continue the later phases only after the baseline is green; record manual accessibility and runtime privacy work as not tested until evidence exists.

Do not treat the historical 11 November checkpoint or the earlier four-project inventory above as the current repository state.


## New project repository review — 14 December 2026

The current owner repository inventory was checked against the homepage catalogue. The full disposition and evidence are recorded in [the active engineering blueprint](./HOMEPAGE-ENGINEERING-BLUEPRINT-2026-12-14.md#6a-new-project-review--14-december-2026).

- **MeshSpace** — current GitHub Pages app returned the expected viewer shell; add as a featured live project after interaction verification.
- **Gazette Desk** — live Vercel research interface; consider a research-preview card after confirming the intended public access and archive status. Keep the non-government disclaimer and source caveats.
- **PDF Utils** — live GitHub Pages URL, but deployed landing page still describes a Viewer MVP while README lists a much broader toolkit. Reconcile before making feature claims.
- **StillLex** — private-team project; Access setup and legal-source import remain incomplete; no production deployment. Do not present as live.
- **WatchMovie** — documentation/architecture stage only; no working application. Do not present as live.
- **Salary Calculator** — existing homepage entry, not a new product; the renamed repository and GitHub Pages preview were verified, so Phase 0 can correct the old source/live links.

Do not bulk-import all owned repositories. The homepage remains a curated project experience rather than a mirror of the GitHub account.


## ForgeKit homepage catalogue addition — 15 December 2026

ForgeKit is included in the homepage catalogue as a documentation/engineering guide, not as a hosted application. Its primary destination is the deployed [ForgeKit documentation website](https://leenusdarnal.github.io/ForgeKit/), with the GitHub repository as its canonical source. The entry describes the language-agnostic lifecycle, reusable skills, templates and evidence-led quality gates, and uses the action “Read Guide”.

- [PR #107](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/107) merged the engineering blueprint in commit `3e035fe9bef04d8fa7f6661ad669e06500a2b2a8`.
- [PR #108](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/108) merged the Phase 0 baseline repair and ForgeKit catalogue entry in commit `eabb72e3645f513ce3ec3998d293e732b01da7ed`.
- [PR #106](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/106) subsequently merged the reviewed GitHub Actions setup-node pin update in commit `e7d52f57a18b04eb97d3eefb3c3f6b0b92b49a95`.
- The GitHub Pages deployment [run #49364775181](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49364775181) and site verification [run #49364775274](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49364775274) passed for that main commit.


## Current continuation checkpoint — 15 December 2026

**Current main:** `e7d52f57a18b04eb97d3eefb3c3f6b0b92b49a95`  
**Active Phase 1 pull request:** [#109 — Add MeshSpace to the homepage](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/109)  
**PR head after the test correction:** `7f8dfa95491428aa7dde7e68477198cb40d18862`  
**Production host:** GitHub Pages only.

### MeshSpace evidence

The deployed [MeshSpace viewer](https://leenusdarnal.github.io/MeshSpace/) was inspected in a real browser on 15 December. Verified interactions: switching the built-in sample models, opening a curated public preset, orbiting and zooming, selecting camera views, resetting the camera and inspecting model details. No file upload, save, download, export, login or external submission was performed.

The homepage entry documents GLB/GLTF, OBJ and STL support and the repository-listed limitations. It does not claim that import/export, full offline operation or runtime privacy/network behaviour was independently tested by this homepage review. IndexedDB and no-upload statements are explicitly attributed to MeshSpace documentation; browser storage is not a backup.

### PR #109 implementation and verification

- Updates the README project inventory and replaces stale November update cards with four items from merged PR #108.
- Adds regression coverage for the MeshSpace link, documented limits, viewer action and seven project quick-start records.
- The first verification run [#49365338011](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49365338011) exposed a stale homepage test that still expected the November update dates. The test was corrected to assert the current 15 December items.
- The subsequent verification run [#49365522990](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49365522990) completed successfully, including dependency audit, Svelte checks, static build, generated-site internal-link checks and generated-site smoke tests. The preview-optimization job was skipped because this is not an image-optimization pull request.
- PR #109 remains open. It has not been merged, and no homepage deployment from this PR is claimed.

### Resume sequence

1. Review the final diff and latest checks on PR #109.
2. After an approved merge, verify the new main-branch build, GitHub Pages deployment, homepage card, hero shortcut and `/projects/meshspace/` case-study route.
3. Continue Phase 1 project reconciliation separately: assess Gazette Desk as a possible research preview, resolve the PDF Utils MVP-versus-toolkit mismatch, and keep StillLex and WatchMovie out of the live-app list unless their status changes with evidence.
4. Keep runtime privacy/network verification, physical-device accessibility checks and the untested MeshSpace import/export/offline paths explicitly open until evidence is collected.

Do not treat the 14 December project inventory or earlier PR state above as the current repository state.


## Continuation update — 15 December 2026

### Homepage release checkpoint

- PR [#110](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/110) corrected the hero glow overflow at 1024px and was squash-merged.
- PR [#111](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/111) anchored the decorative hero watermark to the hero edge and was squash-merged.
- Current main commit: `c64608230620a610d9bcaa4bbd18a08322123d93`.
- GitHub Pages deployment [#49436430238](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49436430238) passed.
- Main-branch verification [#49436430411](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49436430411) passed.
- Post-deployment responsive/accessibility QA [#49436531689](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49436531689) passed all five configured viewport profiles and the case-study checks; the eight axe-core scans reported zero WCAG A/AA violations.
- Lighthouse [#49436531739](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49436531739) passed.
- GitHub Pages remains the only production deployment target.

### PDF Utils homepage reconciliation

The public [PDF Utils workspace](https://leenusdarnal.github.io/pdf-utils/) and [repository](https://github.com/leenusdarnal/pdf-utils) were reviewed without selecting or uploading files, entering passwords, running transformations or downloading outputs.

- The deployed page labels the viewer “MVP in progress”; its View & read card is marked Available and Annotate is explicitly marked Planned.
- Read-only empty-state inspection confirmed usable interfaces for merge, split, PDF-to-image, image-to-PDF, compression, TXT/Markdown extraction, English searchable OCR, comparison, repair, password protection, authorized unlocking and the advanced workspace. Required file inputs leave processing buttons disabled until local files are selected.
- The Organize pages card did not open a separate workspace from its empty state; the landing page does expose a separate local PDF organizer input.
- The repository's release checklist still states NOT READY FOR FINAL SIGN-OFF. Real-file operation tests, independent-reader fidelity checks, operation-level network traces, actual Safari/physical-device checks and manual assistive-technology review remain open.
- No PDF Utils application code was changed. The homepage catalogue work is limited to an early-access description, conservative feature claims, an explicit Annotate/secure-redaction caveat, a project-notes page, and independent availability monitoring.

### PDF Utils homepage integration — merged and deployed

- PR [#112](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/112) was squash-merged as `c26b086633c252609b268304133afa1c3c1a95e7`.
- GitHub Pages deployment [#49437136624](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49437136624) passed.
- Main-branch verification [#49437136734](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49437136734) passed, including Svelte checks, dependency audit, static build, generated-site links and smoke tests.
- Post-deployment responsive/accessibility QA [#49437224606](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49437224606) passed all five viewport profiles and the case-study checks; Lighthouse [#49437224620](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49437224620) passed.
- The PDF Utils catalogue card and `/projects/pdf-utils/` route were inspected after deployment. The “Open Workspace” action reached the live PDF Utils app; the notes page displayed the early-access, Annotate Planned and no-secure-redaction caveats. No files or passwords were submitted.
- The static sitemap now includes all eight project case studies. Daily linked-project monitoring now includes MeshSpace, ForgeKit and PDF Utils as well as the previously monitored destinations.

The catalogue entry deliberately avoids claims of final release readiness, annotation availability or secure redaction. PDF Utils operation-level network traces, real-file export/fidelity checks and manual device/accessibility checks remain open in the PDF Utils repository.

### Resume order

1. Continue Gazette Desk public-access and archive verification before deciding whether it belongs on the homepage. Its public-access decision and archive completeness gates must be resolved before presenting it as a research preview.
2. Keep physical-device accessibility, clean-profile runtime privacy traces and remaining project-status reconciliation open until evidence exists.
3. Recheck all linked-project destinations and the sitemap after future catalogue additions; keep GitHub Pages as the sole homepage deployment target.


### Gazette Desk public research preview — owner approved

The owner explicitly approved unrestricted public presentation as an independent research preview on 15 December 2026. A read-only browser inspection verified the public homepage, indexed archive and one record detail. The archive displayed 1,567 indexed records (79 pages; visible listed dates 04 Sep 2023–27 Nov 2026); this is a live observation, not a completeness claim. The detail record linked directly to an official `sikkim.gov.in` Gazette PDF and stated that the original PDF is authoritative.

The homepage integration keeps the independent/non-government disclaimer, metadata-only archive scope, lack of archive-wide PDF full-text search, incomplete historical reconciliation and outstanding backup/security/accessibility gates explicit. Owner approval to show a public preview does not close those release gates. No PDFs were downloaded and no data was submitted during browser verification.

Proposed integration is on branch `feat/phase-1-gazette-desk-preview`; do not merge until CI passes and the homepage preview is reviewed. GitHub Pages remains the homepage's sole production host; Gazette Desk retains its existing external live URL.

## Phase 2 project intelligence implementation — 15 December 2026

**Branch:** `feat/phase-2-project-intelligence`  
**Base main:** `6cef7a3c9780444903b6282496d342b3c8e796e8`  
**Scope:** Homepage repository only. No linked application code or deployment targets changed.

Implemented in this branch:

- Expanded the shared project record with controlled lifecycle, commit snapshot date, nullable last-verification date, verification-scope note and latest source update.
- Classified all nine curated records as live app, early access, research preview or guide.
- Queried each linked repository's default-branch latest commit and recorded its UTC timestamp, message and direct commit URL. Snapshot checked 15 December 2026; this is not live visitor-time sorting.
- Added lifecycle, repository activity and verification details plus latest source update to each prerendered project detail page.
- Added `docs/PROJECT-CATALOGUE-STANDARD.md` and a README link. It defines the metadata contract, lifecycle states, verification rules, source-update history and repeatable catalogue review.
- Added regression coverage for all nine records, lifecycle categories, unique slugs, update commit links and project detail metadata.
- Updated the engineering blueprint to mark Phase 2 complete, with the snapshot and verification limitations recorded.

**Evidence boundary:** A homepage destination check is not an app privacy audit, a feature-completeness test, a salary-rule validation or an archive-completeness certification. Those remain in the separate quality/privacy work register.

**Validation:** Final PR verification run [#49506218610](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49506218610) passed on head `df6dfc0d2f88b3c44b685c71685e78b642f88d00`: clean dependency install, high-severity advisory audit, Svelte checks, static build, internal links and generated-site smoke tests. The smoke tests cover all nine prerendered project routes, lifecycle/verification metadata, source update records and sitemap entries.

**PR:** [#118 — Complete Phase 2 project intelligence](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/118) is open and mergeable. It has not been merged. Production deployment and live verification of the updated detail pages are therefore pending. Do not begin Phase 3 until the owner approves the merge, the GitHub Pages deployment succeeds and the deployed pages are checked. Do not merge without owner approval.

## Phase 2 production closure — 15 December 2026

**Status:** Complete. Phase 2 PR #118 was squash-merged with commit `1172ab64a48faad9606d0ce467dbf38a6b2fbbec`.

- PR: [#118](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/118)
- Final PR verification: [run #49506369035](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49506369035) — passed.
- Post-merge main verification: [run #49507123172](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49507123172) — passed.
- GitHub Pages build/deploy: [run #49507123300](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49507123300) — build, generated-site checks, artifact upload and deployment all passed.
- Production homepage and all nine project detail routes were opened in a browser after deployment. The pages displayed the expected lifecycle, commit snapshot, verification scope and latest source update fields. The nine routes are represented in the homepage sitemap.

**Evidence boundary:** This production pass verifies the homepage catalogue and detail-page presentation. It does not close linked-app runtime privacy reviews, salary formula verification, human/physical-device accessibility checks, PDF processing fidelity, or Gazette Desk archive/operational gates. The catalogue continues to show these limitations rather than implying they passed.

**Next phase:** Phase 2 is closed. Phase 3 documentation and engineering transparency may now begin from the roadmap; preserve the outstanding P0/P1 verification work as separate tracked quality gates.


## Phase 3 documentation and engineering transparency — implementation candidate

**Branch:** `docs/phase-3-engineering-transparency`  
**Base main:** `8f152238d49b62008f0c5bcf9fc3cab37ac113a3`

Created the following canonical documents:

- `docs/ARCHITECTURE.md` — static SvelteKit structure, delivery path and system boundaries.
- `docs/DEVELOPMENT-AND-OPERATIONS.md` — Node/npm setup, validation commands, PR/release flow, GitHub Pages deployment and rollback.
- `docs/PRIVACY-AND-DATA-BOUNDARIES.md` — homepage versus linked-app boundaries, evidence vocabulary and minimum runtime evidence.
- `docs/PROJECT-HANDOVER.md` — ownership, release checklist and unresolved quality gates.
- `docs/decisions/ADR-0001-static-sveltekit.md` — static-first SvelteKit decision.
- `docs/decisions/ADR-0002-project-catalogue-source-of-truth.md` — shared catalogue decision.
- `docs/decisions/ADR-0003-github-pages-only.md` — sole production host decision.

README links these documents. The engineering blueprint now identifies documentation/transparency as Phase 3 and shifts the previously listed visual refinement, quality evidence and release/maintenance work to Phases 4–6. This aligns the roadmap with the agreed phase sequence without dropping the existing work.

**Evidence boundary:** This is documentation work. It does not run linked-app runtime privacy audits, validate salary formulas, certify PDF fidelity, complete Gazette Desk operational gates, or perform physical-device accessibility checks. It does not change homepage UI or deployment configuration.


## Phase 4 — visual and interaction refinement (in progress)

**Branch:** `feat/phase-4-visual-interaction-refinement`  
**Base:** `dd2a735090193ebcd01d70a399a2557174dbb892`

Initial audit reconciled the November UX findings against current source and production workflows. The stale monitor target, sequential section labels and linked hero shortcuts have already been corrected in prior work; the mobile navigation uses a disclosure at narrow widths and 44px targets.

**Current implementation slice:** improve the mobile navigation disclosure's keyboard and selection lifecycle. Selecting an in-page or external navigation link closes the disclosure. Escape closes it and returns focus to the Menu trigger. A source regression test protects both behaviours.







## Current production checkpoint — 26 December 2026 (supersedes older SHA references above)

**Current main / GitHub Pages production commit:** `c48534333951c8d605391bbc4150d99c777972fd`. The prior application-code release `69adec1a338a3409396f0d782a245665e52b45ca` includes PR #240, which validates the stored theme value against exactly `light` or `dark` before applying it and falls back to the system preference for invalid values. The regression test and release verification passed.

- [x] PR #240 merged; theme-storage validation is in production.
- [x] Verification [#51970172157](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51970172157) and initial GitHub Pages deployment [#51970172106](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51970172106) passed for `69adec1`.
- [x] Responsive browser QA [#51970262779](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51970262779), Lighthouse [#51970262645](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51970262645), live-site monitor [#51970262646](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51970262646), and live project preview capture/optimization [#51970262621](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51970262621) all passed.
- [x] Preview capture refreshed the authentic Meshspace screenshot and its six responsive AVIF/WebP derivatives in automated commit `c48534333951c8d605391bbc4150d99c777972fd`; no application source or linked repository was changed.
- [x] Follow-up GitHub Pages build/deploy [#51970613900](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51970613900) passed for the current main commit.

There were no open PRs at this checkpoint. The next work remains product/evidence focused: Salary Calculator independent formula/effective-date review; PixelCutout representative image-quality review; PDF Utils file-fidelity/network review; Gazette Desk archive/security review; broader linked-app runtime route/storage/retention/deployment-attestation work. Physical Android/iOS and manual screen-reader checks remain deferred and **Not tested**. Never infer those outcomes from browser automation.

## Resume checkpoint — 15 December 2026 (Phase 6)

**Repository:** `leenusdarnal/leenusdarnal.github.io`  
**Production branch:** `main`  
**Latest verified source/asset commit:** `5ac36ca273ebeb6c5134d7fc4f2d5b45251ed34a`  
**Production target:** GitHub Pages only — https://leenusdarnal.github.io/

### Phase status

| Phase | Status | Evidence / boundary |
| --- | --- | --- |
| 0 — baseline and inventory | Complete | Existing baseline and scope recorded in the engineering blueprint. |
| 1 — curated project catalogue | Complete | Nine curated project records and dedicated prerendered detail routes are published. |
| 2 — project intelligence | Complete | Lifecycle, default-branch commit snapshots, verification dates and source-update links are published. |
| 3 — engineering transparency | Complete | Architecture, operations, privacy boundaries, ADRs and handover documentation are present. |
| 5 — quality and evidence | Partially complete | Latest build/deploy, Lighthouse, preview capture, responsive browser QA and automated accessibility checks passed. Manual device/screen-reader checks and domain-specific independent reviews remain open. |
| 6 — release maintenance and handover | In progress | This checkpoint records the latest deployed preview assets and automated QA evidence; human acceptance gates remain explicit. |

### Latest main-branch CI and deployment evidence

All runs below completed successfully on 15 December 2026:

- [SvelteKit verification #49577844022](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49577844022) — commit `5284ea7`.
- [GitHub Pages build and deployment #49577844101](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49577844101) — commit `5284ea7`.
- [Responsive browser QA #49578018671](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49578018671) — commit `5284ea7`.
- [Lighthouse quality audit #49578018471](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49578018471) — commit `5284ea7`.
- [Live project preview capture #49578018659](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49578018659) — completed successfully.
- [GitHub Pages deployment of refreshed preview assets #49578449652](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49578449652) — commit `5ac36ca`.

The capture run produced commit `5ac36ca`, modifying `static/images/project-previews/salary-calculator.jpg` and all eight responsive optimized Salary Calculator AVIF/WebP variants (480, 768, 1200 and 1440 widths). This confirms that the live Salary Calculator preview was actually recaptured and the responsive derivatives regenerated; it was not merely preserved from the previous run. The subsequent GitHub Pages deployment succeeded.

### Responsive and automated accessibility results

The browser QA artifact was inspected, not inferred solely from the green workflow status:

- Five configured profiles ran: 360×800, 390×844, 768×1024, 1024×900 and 1440×1000.
- Each profile returned HTTP 200, displayed all nine project cards, reported no horizontal overflow, no uncaught browser errors, successful navigation and theme persistence, and same-origin image/resource loading.
- Axe-core 4.14.0 scanned 13 homepage/case-study states against WCAG 2.2 A/AA-related rules: 0 violations, 300 passed rules and 27 incomplete checks. Incomplete checks include items requiring human judgement, including contrast and link distinction; they are not recorded as passes.
- Automated keyboard checks passed for skip-link order/activation, visible focus, theme activation/persistence, developer-tools activation, command-palette opening/arrow navigation and Escape focus restoration.

These automated checks are useful evidence, not certification. The report does not replace manual screen-reader testing or physical-device checks. The 27 axe incomplete checks remain subject to human review.

The linked-application runtime audit and privacy source audit passed on the preceding main commit `9c9941d` (runs [#49561415392](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49561415392) and [#49561415389](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49561415389)). Those checks are bounded to their configured synthetic journeys and source rules; they are not universal privacy certification.

### Production route verification

A read-only production check on 15 December 2026 confirmed that the homepage, all nine project detail routes, `/sitemap.xml`, `/robots.txt`, `/feed.xml` and `/404.html` load. The sitemap contains the homepage and nine curated project detail routes. The RSS endpoint is `/feed.xml`; `/rss.xml` is not a configured endpoint and returns 404. The latest preview-only asset deployment completed successfully after that route check.

### Remaining Phase 5 acceptance gates

1. **Physical-device and assistive-technology review:** test the core homepage and navigation journeys on real Android and iOS devices; complete manual keyboard and screen-reader checks. Record device, OS, browser, date, journey and outcome. Keep untested combinations labelled Not tested.
2. **Salary Calculator independent review:** obtain a second reviewer sign-off for the 2018 Gazette Part A matrix transcription and confirm employee applicability/current rule interpretation against signed orders. Existing fixtures cover 794 cells (549 cross-checked against State Bank of Sikkim Annexure-I; 245 manually transcribed Gazette-only values), but fixture coverage is not independent sign-off.
3. **PixelCutout representative-image quality:** test representative, non-sensitive images across portraits, pets, products, fine edges and complex backgrounds; record quality limitations. Do not imply a successful synthetic runtime test proves general model quality.
4. **PDF Utils file-operation fidelity:** use representative non-sensitive fixtures, exercise real operations, inspect exported files in independent PDF readers and capture operation-level network traces. Keep the release checklist and Annotate/secure-redaction limitations visible.

### Phase 6 maintenance checklist

- [x] Confirm the homepage production host is GitHub Pages and the deploy workflow publishes only to GitHub Pages.
- [x] Confirm the latest main-branch verification, deployment, Lighthouse, responsive QA and preview-capture workflows succeeded.
- [x] Confirm the Salary Calculator original screenshot and all eight responsive optimized variants were changed and deployed.
- [x] Inspect the responsive/accessibility QA artifact and record its findings and incomplete manual-review checks.
- [x] Recheck the homepage, nine detail routes, sitemap, robots, RSS and 404 endpoints.
- [x] Reconcile phase status and replace the stale Phase 4 in-progress note.
- [ ] Refresh all nine linked repositories' default-branch commit snapshots during the next catalogue review; do not imply visitor-time live sorting.
- [ ] Complete the five Phase 5 evidence gates above or retain them as explicitly open release limitations.
- [ ] Re-run GitHub Pages deployment and production route checks after any merged homepage change.

### Resume protocol

1. Fetch `main` and confirm its current commit before starting another branch.
2. Choose one evidence gate or one narrowly scoped homepage-maintenance task; do not bundle unrelated linked-app changes into this repository.
3. Create a feature branch from the current `main`, add regression coverage for any code/content change, and run the repository's normal CI.
4. Open a pull request. Do not merge until required checks pass and the owner has approved the change.
5. After merge, verify the GitHub Pages deployment and affected production routes. Update verification dates only after the actual check.

**Scope reminder:** This repository owns the homepage, catalogue, case studies, static assets and GitHub Pages workflow. Do not move linked applications to a different host, introduce a second homepage production target, or claim linked-app release readiness from homepage CI.


## Responsive overflow regression closure — 15 December 2026

**Reviewed main commit:** `de14f961ae87a41d857694eb22ea930ad6a78d2c`  
**Production:** https://leenusdarnal.github.io/ (GitHub Pages only)

PR [#159](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/159) was merged as `de14f961`. It contains the decorative hero glow through the tablet breakpoint (up to 1023px), fixing the 8px overflow previously measured at 768px. The post-merge GitHub Pages build/deployment [#49597672511](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49597672511) and SvelteKit verification [#49597672579](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49597672579) both succeeded.

Post-deployment evidence:

- [Responsive browser QA #49597813592](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49597813592) — success. Inspected artifact `responsive-and-accessibility-qa`, tested at 360, 390, 768, 1024 and 1440 CSS pixels. Every profile returned HTTP 200, had matching document/body and viewport widths, no horizontal overflow, no detected offenders, all nine project cards, successful navigation/theme persistence, same-origin resources and no browser errors.
- Axe-core 4.14.0 scanned 13 homepage/case-study states against WCAG 2.2 A/AA-related rules: zero violations, 300 passed rules and 27 incomplete checks. Automated keyboard checks passed for skip-link order/activation, visible focus, theme activation/persistence, developer-tools activation, command-palette opening/arrow navigation and Escape focus restoration. The incomplete contrast/ARIA/link-distinction checks still require human judgement; automated results are not certification.
- [Lighthouse #49597813695](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49597813695) — success. Reviewed JSON artifact: Performance 96, Accessibility 100, Best Practices 100, SEO 100; FCP 1.7s, LCP 1.7s, TBT 170ms, CLS 0. These are a dated lab result, not field Core Web Vitals.
- [Live project preview capture #49597813541](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49597813541) — success.

### Updated release state

- Phase 5 automated responsive, accessibility and Lighthouse gates are green for `de14f961ae87a41d857694eb22ea930ad6a78d2c`.
- Phase 5 remains partially complete because physical-device/screen-reader review and domain-specific independent reviews remain open as listed above.
- Phase 6 maintenance evidence now includes the latest Pages deployment, verification, responsive/accessibility artifact and reviewed Lighthouse artifact. Keep catalogue commit snapshots as dated snapshots, not visitor-time sorting.
- No linked application code or deployment target changed. GitHub Pages remains the sole production host for this homepage.


## PixelForge Studio read-only interaction check — 15 December 2026

The live PixelForge Studio interface was inspected in a clean, isolated browser session on 15 December 2026. The check opened and closed the File, Edit and View menus; opened the Layers, Adjust and History panels; and selected the Brush tool. The visible editor included New/Open/Undo/Redo/Export controls, the drawing toolbar, layer visibility/locking and blend-mode controls, adjustment sliders, history, zoom and local-recovery controls. No image or project file was opened, no edits were made, and no save, export or recovery-clear action was triggered. No uncaught browser errors were observed during this bounded interaction session.

This check confirms only the observed interface interactions in that browser session. It does not validate image-editing output quality, imported-file compatibility, full mask/selection workflows, export fidelity, offline behaviour, device compatibility or accessibility. Existing clean-profile audit #21 remains the separate evidence for local autosave/recovery and synthetic 64×64 PNG and editable .pfs export checks.

## Latest production verification — 15 December 2026

**Main commit:** `e6659ef17ff654b0c469330e4417f06e80667421`  
**Production:** https://leenusdarnal.github.io/ (GitHub Pages only)

The responsive QA, Lighthouse and preview-capture workflows were rerun against the deployed main commit after PRs [#163](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/163) and [#164](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/164). Both Chromium installation steps completed using the bounded, no-system-dependencies installation command.

- [GitHub Pages deployment #49606359314](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49606359314) — success.
- [SvelteKit verification #49606359324](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49606359324) — success.
- [Responsive browser QA #49606513563](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49606513563) — success; inspected artifact `responsive-and-accessibility-qa` (artifact ID `16911961753`).
- [Lighthouse quality audit #49606513598](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49606513598) — success; inspected artifact `lighthouse-report` (artifact ID `16909944021`).
- [Live project preview capture #49606513473](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49606513473) — capture, optimization and responsive image generation succeeded. The workflow skipped its nested deployment step because the capture commit was already on the deployment path; no failure is implied.

### Fresh responsive and accessibility evidence


Axe-core 4.14.0 scanned 13 states (homepage dark/light, developer tools open, command palette open and all nine case studies) against WCAG 2.2 A/AA-related rules: **0 violations, 300 passed rules, 27 incomplete checks**. The incomplete checks are not passes and still require human review. Automated keyboard checks completed successfully in the workflow. This is automated evidence, not accessibility certification or a substitute for physical-device and screen-reader testing.

### Fresh Lighthouse lab evidence

The inspected Lighthouse report for the deployed homepage recorded:

- Performance: **100**
- Accessibility: **100**
- Best Practices: **100**
- SEO: **100**
- FCP: 1.5 s; LCP: 1.5 s; TBT: 11 ms; CLS: 0.002.

These are one dated Lighthouse lab run, not field Core Web Vitals or a continuous performance guarantee.

### Updated release state

- The responsive overflow regression is closed at the five tested viewport widths, including the previously failing 768px tablet profile.
- The Chromium workflow setup issue is resolved for both preview capture and responsive QA; their bounded install steps completed in the fresh runs.
- Phase 6 remains in progress. Continue to keep project commit timestamps as dated snapshots, not live visitor-time sorting.
- GitHub Pages remains the only production target. Do not introduce a secondary hosting provider.



## Phase 6 maintenance and handoff checkpoint — 15 December 2026

**Current production commit:** `c7142280daed2ff37be140c5083423843894be66`  
**Production URL:** https://leenusdarnal.github.io/  
**Production hosting:** GitHub Pages only.

### Verified release evidence

- [PR #168](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/168) repaired the preview capture target-list syntax and was merged after verification passed.
- [Main verification #49610085315](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49610085315) — success.
- [GitHub Pages deployment #49610085406](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49610085406) — success for the PR merge commit.
- [Responsive browser QA #49610245423](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49610245423) — success.
- [Lighthouse audit #49610244372](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49610244372) — success.
- [Nine-project capture #49610244290](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49610244290) — all capture, optimization, asset commit and workflow deployment steps succeeded.
- [Preview asset commit / current main #c714228](https://github.com/leenusdarnal/leenusdarnal.github.io/commit/c7142280daed2ff37be140c5083423843894be66).
- [GitHub Pages deployment #49610988806](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49610988806) — success for the current production commit.

A live browser read on 15 December confirmed the homepage title/content, ForgeKit first in the featured catalogue, all nine featured project cards, their source and launch links, project-note links, and the current recent-improvements section. A live unknown route returned the custom “Page not found” page with HTTP 404. These checks are point-in-time observations, not continuous availability guarantees.

### Phase 6 maintenance changes in review

The Phase 6 maintenance change was merged through [PR #169](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/169), with post-deployment triggering added in [PR #170](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/170). The unknown-route assertion was aligned to GitHub Pages HTTP semantics in [PR #171](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/171), [PR #172](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/172) and [PR #173](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/173). The first two monitor runs exposed test-only assumptions (client-rendered 404 copy and a stale temporary-file reference), not production route failures. The final automatic monitor run [#49614377161](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49614377161) passed: 20/20 homepage route/discovery-asset checks, including the unknown route returning HTTP 404, and 9/9 linked application endpoints returned HTTP 200. The monitor is now scheduled daily, manually triggerable and automatically triggered after a completed GitHub Pages deployment. Its homepage and linked-app jobs remain separate.
- Nine project-note routes.
- Sitemap, robots, RSS and the custom 404 document.
- The five newly introduced 1200px AVIF preview assets.
- An explicit unknown-route check requiring HTTP 404 and the custom not-found content.
- A per-endpoint timestamped job summary.

Homepage and linked-application checks remain separate. The monitor rollout is complete for this release checkpoint: PR checks passed, the Pages deployment succeeded, and the automatic post-deployment monitor passed all 20 production route/asset checks and all nine linked-app HTTP checks.

### Current Phase 5 carry-over gates

Phase 6 does not close product validation. Keep these explicit:
1. Physical Android/iOS device and manual screen-reader checks; review the 27 axe incomplete items from the current 13-state scan.
2. Independent second review of the Salary Calculator's 794-cell pay matrix, Gazette source mapping, rule effective dates and employee applicability.
3. Representative PixelCutout quality review for portraits, pets, products, fine edges and complex backgrounds.
4. PDF Utils real-file operation fidelity, independent PDF-reader output checks and operation-level network traces; secure redaction is not implemented.
6. Gazette Desk archive completeness, backup, security and accessibility review.

### Resume / maintenance protocol

1. Fetch current `main`, open PRs and the latest workflow runs before changing files.
2. Keep GitHub Pages as the sole production target.
3. Make small, evidence-backed changes on a feature branch; do not edit generated screenshots by hand or fabricate a preview.
4. Require PR verification, then confirm main verification and Pages deployment.
5. After deployment, inspect responsive QA, Lighthouse and screenshot-capture results independently.
6. Review the daily monitor summary; a linked-app failure is not a homepage outage.
7. Refresh this handoff and the roadmap with exact commit SHAs, dated evidence and unresolved risks.
8. Roll back by reverting the offending commit through a reviewed PR, then verify the Pages deployment and affected production route.

**Phase 6 definition of done:** current production commit and Pages deployment are verified; the maintenance workflows and their boundaries are documented; monitoring covers the homepage, linked apps, important routes and discovery assets; screenshots are authentic and refreshable; operational recovery and a dated handoff are recorded. Routine future maintenance and Phase 5 human/domain reviews remain ongoing work, not a reason to mislabel the checkpoint.


### Final Phase 6 acceptance evidence — 15 December 2026

- [PR #169](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/169) — expanded route/asset monitoring and reconciled maintenance documentation.
- [PR #170](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/170) — added automatic monitor execution after Pages deployments.
- [PR #171](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/171), [#172](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/172) and [#173](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/173) — corrected the unknown-route monitor to check the actual HTTP 404 status without relying on client-rendered response text.
- [Final main verification #49614207973](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49614207973) — success.
- [Final Pages deployment #49614208054](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49614208054) — success.
- [Automatic post-deployment site monitor #49614377161](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49614377161) — success. Homepage route/asset job: 20/20 passed (homepage, nine project notes, sitemap, robots, RSS, 404 document, five AVIF assets and unknown-route HTTP 404). Linked-app job: 9/9 endpoints returned HTTP 200.
- **Production main SHA:** `a2c0180ee5539a7921843c65ed77307b875b7f04`.

Phase 6 is complete for this checkpoint. The monitor is daily, manual and post-deployment; the release path and sole GitHub Pages host are documented; the preview pipeline covers all nine featured projects; the operations guide records recovery steps; and this handoff includes current evidence and the remaining Phase 5 gates. Phase 5 product and human-review gates remain open and must not be represented as completed.


## Current release checkpoint — 26 December 2026

**Repository:** leenusdarnal/leenusdarnal.github.io only  
**Production:** https://leenusdarnal.github.io/  
**Reviewed main / deployed commit:** da014d7b525f1cf471ad3ad4aa68c7051d4d6137  
**Hosting:** GitHub Pages only

### Implementation delivered in this continuation

- [PR #190](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/190) — routine Svelte/Vite toolchain patch updates.
- [PR #192](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/192) — pinned GitHub Pages artifact action patch update.
- [PR #195](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/195) — fine-pointer project-preview micro-interactions, keyboard focus support and reduced-motion handling.
- [PR #196](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/196) — optimized the eight existing project preview JPGs; no project content or links were removed.
- [PR #197](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/197) — authentic ForgeKit featured preview, accurate “Guide preview” label and state-only touch feedback. ForgeKit remains the top card.
- [PR #198](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/198) — refreshed latest source-commit snapshots for all eight catalogue records, added current source links, preserved prior update history and repaired tests for the new date/order.
- [PR #199](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/199) — corrected 24px target-size failures on shared case-study “View commit” links and added a regression test.

Routine maintenance/dependency changes were merged only after their checks passed. The proposed TypeScript 7 update in [PR #191](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/191) was closed without merging: clean install and audit succeeded, but svelte-check 4.8.1 fails without the TypeScript 7 Svelte content-mapper integration (the @sveltejs/ts-content-mapper dependency and contentMappers configuration). Keep TypeScript 6 until a dedicated migration adds and verifies that integration.

### Latest release evidence — exact deployed commit

| Check | Result |
| --- | --- |
| Main verification | [#51912424704](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912424704) — success |
| GitHub Pages build/deploy | [#51912424726](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912424726) — success for da014d7 |
| Responsive and accessibility QA | [#51912511061](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912511061) — success |
| Lighthouse | [#51912511032](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912511032) — success |
| Homepage and linked-site monitor | [#51912511046](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912511046) — both jobs success |
| Authentic project-preview capture/optimization | [#51912511025](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912511025) — success |

Responsive QA passed 320×800, 360×800, 390×844, 768×1024, 1024×900 and 1440×1000, plus the PixelForge mobile case-study scenario. Twelve axe-core scans (homepage light/dark, developer tools, command palette and all eight project case studies) reported zero WCAG 2.2 A/AA violations. Keyboard navigation/command-palette focus management and reduced-motion checks passed.

The Lighthouse lab report measured Performance **98**, Accessibility **100**, Best Practices **100** and SEO **100**; FCP 1.7 s, LCP 1.7 s, TBT 100 ms, CLS 0 and TTI 2.5 s. These are lab measurements for one run, not field Core Web Vitals or a guarantee of performance on every device.

The monitor checked homepage availability and linked-project availability independently; both jobs passed. The screenshot workflow completed successfully. Automated checks are scoped to the homepage and its case-study routes; they do not certify the linked products' runtime privacy or functional correctness.

### Catalogue activity snapshot — checked 26 December 2026

ForgeKit remains pinned first. The other seven project cards are ordered by their latest source-repository default-branch commit timestamps:

1. PDF Utils — 25 December 2026.
2. Gazette Desk — 23 December 2026.
3. Sikkim Government Salary Calculator — 15 December 2026.
4. PixelForge Studio — 15 December 2026.
5. PixelCutout — 15 December 2026.
6. MeshSpace — 14 December 2026.
7. GuitarLab — 11 December 2026.

All eight catalogue snapshots carry a 26 December 2026 checked date. Prior source-update history remains visible. These values are dated snapshots, not live visitor-time queries.

### Open work — do not mark complete without evidence

1. **Physical devices and assistive technology (deferred):** physical Android/iOS and manual TalkBack/VoiceOver testing is postponed to a future phase at the project owner's request. Keep these combinations labelled Not tested; do not run or mark them passed in this continuation.
2. **Linked-app runtime privacy (bounded flows now tested):** [runtime audit #51915537071](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51915537071) verified synthetic PixelForge autosave/recovery/export, PixelCutout manual/AI processing and Salary Calculator arithmetic/reset. Remaining work is broader routes/tools, deletion/retention, storage lifecycle and independent deployment-to-source attestation.
3. **Salary Calculator correctness:** independent second review of all 794 matrix cells, official source mapping, effective dates, deduction rules and employee applicability.
4. **PixelCutout quality:** representative human review of portraits, pets, products, fine edges and complex scenes, including AI and manual paths.
5. **PDF Utils fidelity/privacy:** real-file output comparison against independent PDF readers, operation-level network traces and file-processing/error-path review. Secure redaction remains unavailable and must not be claimed.
6. **Gazette Desk research integrity:** archive completeness, provenance, source PDF matching, backup/restore, security and application-level accessibility review.
7. **GuitarLab content:** human review of the complete learning/curriculum content, lesson correctness and essential keyboard/assistive-technology journeys.
8. **Other linked apps:** product-specific accessibility and browser/device checks remain separate from the homepage's 12 axe scans.

### Resume protocol

Start from this exact production SHA, inspect new PRs and workflow runs, and continue with the first open evidence gate. Keep all code, documentation and commits in this homepage repository only. Never claim a linked application's behaviour was verified from its homepage case study. Keep GitHub Pages as the sole deployment target.


## Linked-app runtime evidence refreshed — 26 December 2026

The fresh clean-profile audit [#51915537071](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51915537071) and source-pattern scan [#51915537143](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51915537143) passed. The runtime artifact (ID 17899019760) records HTTP 200 for all three apps, zero page/console errors, and successful synthetic workflows: PixelForge autosave/recovery plus PNG/.pfs exports; PixelCutout manual and AI removal; and Salary Calculator arithmetic/reset.

PixelCutout made 12 expected third-party model/runtime asset GETs only after AI removal began (10 Hugging Face model/CDN, two jsDelivr ONNX Runtime). No request bodies or unexpected third-party origins were observed. The audit captures names/metadata only, not payload values or storage contents. Source HEADs were recorded for traceability but are not proof of the exact deployed revisions.

**Physical-device deferral:** physical Android/iOS and manual screen-reader testing is explicitly postponed to a future phase at the project owner's request. It remains Not tested. No physical-device or screen-reader work is included in this continuation.


## Latest release and PixelForge recovery-deletion evidence — 26 December 2026

**Current reviewed main / final capture commit:** `3db9ae9a201f0561ef6bae5b6e37dda32e722456`  
**Production:** https://leenusdarnal.github.io/  
**Hosting:** GitHub Pages only

PR [#204](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/204) extends the homepage-owned clean-profile runtime audit to verify PixelForge's explicit **Clear saved recovery** action. It passed PR verification [#51917532182](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917532182) and merged as `538159843ad5602f8391d0595c593245709b0728`.

The live audit [#51917610036](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917610036), artifact ID 17900605188, passed the new deletion workflow using a synthetic 64×64 document:
- Before: latest autosave present and two retained recovery copies.
- The app's explicit confirmation was observed and accepted.
- After: no latest autosave and zero recovery copies.
- The open canvas remained 64×64 with its test title.
- Cache Storage names were identical before and after.
- The deletion flow made zero network requests.
- Subsequent PNG and editable `.pfs` exports still passed and made zero requests.

This is evidence for that one live deletion action, not a complete guarantee covering every browser-storage surface, every route, browser-shutdown retention or another device. The audit retains no storage values, request bodies, cookie values or page text. Source HEAD metadata is not a deployment attestation.

The application-code release at `5381598` passed main verification [#51917610022](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917610022) and GitHub Pages deployment [#51917609997](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917609997). Its post-deploy checks passed:
- [Responsive/accessibility QA #51917691394](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917691394): six viewport profiles; 12 axe scans with zero WCAG A/AA violations; keyboard and reduced-motion checks.
- [Lighthouse #51917691405](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917691405): Performance 95, Accessibility 100, Best Practices 100, SEO 100; FCP/LCP 1.7s, TBT 210ms, CLS 0.005.
- [Site monitor #51917691436](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917691436): homepage and linked-app checks passed independently.
- [Preview capture #51917691427](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917691427): success.

The fresh capture workflow added commit `3db9ae9`; its follow-up GitHub Pages build/deploy [#51917921426](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917921426) passed. No open PRs remained before this documentation close-out.

**Future-phase deferral:** physical Android/iOS testing and manual TalkBack/VoiceOver/screen-reader testing remain explicitly deferred at the owner's request. Keep them marked **Not tested** until that future phase. Continue with non-device product correctness/privacy evidence only; do not treat these browser-emulated checks as physical-device certification.


## Salary Calculator source recheck — 26 December 2026

A further official Department of Personnel order was found during the read-only Salary Calculator review: [Notification No. M(164)/42/GEN/DOP dated 12 August 2026](https://www.dop.sikkim.gov.in/notificationdoc/M%28164%29.pdf). It expressly supersedes Notification No. M(164)/09/GEN/DOP dated 11 April 2018 and sets consolidated monthly pay for temporary-capacity appointments, including Group C/D grade-pay bands and specified posts; temporary-post drivers are addressed separately on a daily-wage basis. This is a material source that was not listed in the linked calculator's current homepage-referenced pay-rules register when inspected.

**Action boundary:** the linked Salary Calculator repository was inspected read-only; no file, branch, issue or PR was changed there. The homepage must not encode these rates or imply that the calculator currently applies them. The calculator owner should review the superseding order, determine whether temporary-capacity scenarios are in scope, and add its source/effective-date/applicability record and tests in that project's own repository. Homepage accuracy remains unverified until that product-side review and independent check are complete.

The same review reconfirmed that the 2018 Gazette No. 333 rules are deemed effective from 1 January 2016 and contain employee-category exclusions; the 27 October 2025 EOL/increment clarification states that qualifying service and continuous six-month EOL affect the common 1 January/1 July increment date. These official sources are useful rule context, not sufficient to certify individual employee eligibility or a complete salary calculation.


## Expanded linked-app route audit — 26 December 2026

The homepage-owned clean-profile runtime audit now inventories initial-load requests, response metadata, page/console errors and storage names for all eight featured applications. It also navigates the seven public GuitarLab routes observed in the live navigation and the three public PDF Utils routes under the GitHub Pages base path (`/pdf-utils/advanced`, `/pdf-utils/protect-pdf`, `/pdf-utils/unlock-pdf`). The existing deep synthetic flows remain limited to PixelForge, PixelCutout and Salary Calculator. The source-revision lookup accepts both 40-character SHA-1 and 64-character SHA-256 commit identifiers returned by GitHub.

This is wider metadata-only route coverage, not a product certification. New route observations must be checked in the post-merge artifact. PDF file fidelity and network behaviour during actual file operations, Gazette Desk archive/provenance/security, MeshSpace model import/export, GuitarLab curriculum correctness and deployment-to-source attestation remain open pending separate review. All linked app repositories and deployments remain read-only.


## Corrected eight-app runtime evidence — 26 December 2026

The corrected clean-profile audit [#51976188573](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51976188573) passed on homepage commit `72439811094e3be7963d6b4ae9ad82262fc334c1`; artifact ID 17923365640. All eight home pages returned 200 with zero page errors. Seven GuitarLab routes and all three PDF Utils routes beneath `/pdf-utils/` returned 200. All captured requests had no body; the only third-party activity was 12 approved PixelCutout AI model/runtime asset requests. PixelForge, PixelCutout and Salary Calculator synthetic scenarios passed.

The corrected report records one console error for Gazette Desk (no message retained); do not label that app console-error-free. ForgeKit's observed 64-character GitHub commit identifier is now retained correctly. Source HEADs remain context, not deployment attestation.

Homepage verification [#51976188582](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51976188582), GitHub Pages deployment [#51976188524](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51976188524), static source scan [#51976188701](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51976188701), responsive QA [#51976296280](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51976296280), Lighthouse [#51976296384](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51976296384), preview refresh [#51976296297](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51976296297) and site monitor [#51976296288](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51976296288) passed.


## Eight-app clean-profile runtime evidence — 26 December 2026 (latest audit)

The corrected homepage-owned runtime audit [#51981420114](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51981420114) passed on main commit `6e591e2dc0654679730f31f3a22cce4fac5d6049`; artifact ID 17924328513. The audit runner now captures sanitized console and uncaught page errors, and its JavaScript syntax is checked in normal PR verification. This run supersedes the earlier audit report that counted a Gazette Desk console error without preserving its message.

- All eight featured application home pages returned HTTP 200 with zero uncaught page errors.
- Seven observed GuitarLab routes and three PDF Utils routes returned HTTP 200.
- PixelForge synthetic autosave/reload/restore, explicit recovery deletion, and PNG/editable-project export scenarios passed. Deletion cleared recovery entries while preserving the open canvas and offline cache.
- PixelCutout synthetic manual colour removal and AI model download/inference passed. The 12 third-party requests were expected model/runtime assets only: Hugging Face model/CDN and jsDelivr ONNX Runtime. No unexpected third-party origin or request body was observed.
- Salary Calculator synthetic arithmetic and clear/reset workflow passed.
- No request bodies were observed in the captured audit. Storage inventory records names only; no values, cookie contents, authorization headers, request bodies or page text are retained.
- Source repository HEADs are traceability context, not proof of the exact deployed app revisions. The audit is bounded and does not certify every route, retention path, browser or product workflow.

**Gazette Desk finding:** its homepage returned HTTP 200 and had zero uncaught page errors, but emitted one browser console CSP error. Chromium blocked an inline script at the root document (line 6, column 0) because it did not match the deployed `script-src` policy. The reported policy allows `'self'`, the jsDelivr origin, `'wasm-unsafe-eval'` and one specific SHA-256 script hash; the blocked inline script's hash was not in that allowlist. This is a concrete app-side CSP/inline-script mismatch, not evidence of data exfiltration. The linked Gazette Desk repository remains read-only; its owner should identify the inline script and either remove it, move it to a same-origin external asset, or authorize its exact stable hash/nonce through the app's CSP generation. Do not weaken the policy with broad `'unsafe-inline'` merely to silence the error. Re-audit after an app-owner fix.

**Remaining product/evidence gates:** PDF Utils real-file fidelity and operation-specific network review; Gazette Desk archive completeness, provenance, backup and security review plus CSP remediation; MeshSpace model import/export; GuitarLab curriculum correctness; PixelCutout representative image-quality review; Salary Calculator independent formula/effective-date/applicability review (including the superseding 12 August 2026 DOP temporary-pay notification already recorded above); exact deployed-revision attestation. Physical Android/iOS and manual screen-reader testing remain deferred and **Not tested**.

The run's syntax/unit tests, browser observation and artifact upload all succeeded. Main verification [#51981420040](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51981420040) and GitHub Pages deployment [#51981419973](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51981419973) passed for the same main SHA. GitHub Pages remains the only homepage deployment target.

## Continuation update — 26 December 2026 (preview and CSP review)

**Homepage repository:** `leenusdarnal/leenusdarnal.github.io` only. All linked application repositories remain read-only.

### Production and authentic preview refresh

- [x] Confirmed the Pages deployment for documentation/app release `f09f67be0a0ad9d299c1aa3ae6d254f794e4ac20`: [deployment #51982769396](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51982769396) succeeded; matching main verification [#51982769379](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51982769379) succeeded.
- [x] Confirmed responsive browser QA [#51982863705](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51982863705), Lighthouse [#51982863768](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51982863768), and independent homepage/linked-app monitoring [#51982863809](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51982863809) all succeeded for the release.
- [x] Authentic preview workflow [#51982863704](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51982863704) refreshed all eight configured live application screenshots (8/8 HTTP 200), then regenerated responsive AVIF/WebP variants with the checked-in Sharp optimizer. The report records `originalsPreserved: true`; the follow-up GitHub Pages deployment [#51983223285](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51983223285) succeeded for screenshot/asset commit `f11750a7a725e009fc5a77eedac57accb9894495`.
- [x] Reviewed open ImgBot PR [#246](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/246). Its branch is based on the older `e67a863f0c359dc67a0f3ae45a056e8bf38fe1e0` checkpoint and replaces all eight source JPEGs with different blobs than the current freshly captured source assets. Those source screenshots are intentional masters; responsive derivatives are already generated separately. The stale PR was closed rather than merged, avoiding replacement of current authentic captures with older compressed versions. If further JPEG optimization is considered, it must preserve the source captures and be reviewed separately.

### Gazette Desk CSP source diagnosis (read-only)

The corrected linked-app runtime audit [#51981420114](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51981420114) reported one blocked inline script on Gazette Desk's root page. A subsequent read-only inspection of `leenusdarnal/sikkim-gazette-research-desk` at source HEAD `a2bb87f6f8e9bf74acb7d55c4a2db3f3caf0aede`, together with the live root HTML, identified the matching code:

- `src/app.html`, line 6: an inline theme-initialization script reads `gazette-desk-theme` from localStorage and sets the document theme before rendering.
- `vite.config.ts` imports `src/lib/csp-config.js`; that configuration sets CSP `mode: "hash"` and `script-src` to same-origin, jsDelivr and `wasm-unsafe-eval`, without broad `unsafe-inline`.
- The live browser finding points to the root document at line 6, matching the app-shell theme script. This is a policy/source mismatch, not evidence of user-data transmission.

**App-owner action:** move the theme bootstrap into a same-origin external script referenced in the app shell (preserving its early execution to avoid theme flash), or authorize the exact stable script hash/nonce through the CSP generation path. Do not solve this by broadly adding `unsafe-inline`. The linked repository was not edited; re-run the homepage-owned audit after its owner ships a fix.

### Remaining gates

PDF Utils real-file fidelity and operation-specific network review; Gazette Desk archive completeness/provenance/backup/security and CSP remediation; MeshSpace model import/export; GuitarLab curriculum correctness; PixelCutout representative image-quality review; Salary Calculator independent formula/effective-date/applicability review; exact deployed-app revision attestation. Physical Android/iOS and manual screen-reader testing remain deferred at the owner's request and **Not tested**. Homepage automation and the bounded linked-app audit do not close these product-specific gates.


## Continuation update — 26 December 2026 (PDF Utils runtime probe and preview refresh)

**Latest homepage audit/code commit:** `e040568874bafd0e3f42a3aecec01f801ef39486`. **Latest deployed preview/assets commit:** `15e36997977d5161b172915a103c7e1e61ab51b9`. All implementation and documentation changes in this continuation are confined to this homepage repository; linked app repositories remain read-only.

### Expanded clean-profile runtime evidence

- [x] Homepage-owned synthetic PDF probe merged in [PR #251](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/251). It creates a generated one-page PDF, opens PDF Utils' text-export tool, uploads only that synthetic fixture into the browser, verifies the extracted preview and verifies the downloaded TXT contents. Its fixture header and cross-reference offsets are covered by unit tests.
- [x] Exact-head PR verification passed: [#51984578644](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51984578644). Main verification [#51984816728](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51984816728) and GitHub Pages deployment [#51984816726](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51984816726) passed for code/audit commit `e040568874bafd0e3f42a3aecec01f801ef39486`.
- [x] Eight-app clean-profile runtime audit [#51984816729](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51984816729), artifact ID `17926049703`, passed. All eight app home pages returned HTTP 200 with zero uncaught page errors. All sampled GuitarLab routes (7/7) and PDF Utils base-path routes (3/3) returned HTTP 200.
- [x] PDF Utils source HEAD observed for traceability: `7e0c3c1e5b8f6a0721d011d1cc612387bb7aa61c`. Its root page had zero console/page errors in this run. The synthetic local text extraction and TXT download passed; the interaction observed 9 requests, zero third-party requests, zero request bodies, and a 54-byte downloaded TXT file containing the expected marker. The `/pdf-utils/advanced`, `/pdf-utils/protect-pdf`, and `/pdf-utils/unlock-pdf` routes each returned HTTP 200 with zero third-party requests and zero request bodies.
- [x] The same bounded audit re-passed PixelForge autosave/restore, explicit recovery deletion, PNG/editable-project export; PixelCutout manual colour removal and AI inference; and Salary Calculator synthetic arithmetic/reset. PixelCutout's 12 third-party AI asset/runtime requests were limited to Hugging Face model hosts and jsDelivr ONNX Runtime assets; zero unexpected third-party origin and zero request bodies were observed.
- [x] The run again found the Gazette Desk CSP issue: home page HTTP 200, zero uncaught page errors, and one console error for a blocked inline script at root document line 6. The linked source inspection and safe app-owner remediation are recorded above. No linked application source was changed.

**Scope boundary:** this proves one generated text-export workflow, not real-world PDF fidelity, all 16 app tools, upload privacy for all formats or universal PDF reader compatibility. PDF Utils still requires representative real-file testing and broader operation-specific network review; its separately documented desktop-reader acceptance and broad corpus work remain open. The observed repository HEAD is not proof of the exact deployed code revision.

### Latest authentic screenshot refresh and stale ImgBot proposals

- [x] Capture workflow [#51984894405](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51984894405) refreshed all 8/8 live project screenshots (all returned HTTP 200), then regenerated responsive AVIF/WebP variants. The optimizer reported `originalsPreserved: true`; source JPEG masters remain distinct from responsive derivatives.
- [x] Screenshot/assets commit `15e36997977d5161b172915a103c7e1e61ab51b9` was deployed by [#51985203582](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51985203582) successfully.
- [x] Closed stale [ImgBot PR #252](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/252) without merging. It was based on the earlier `e040568...` snapshot and replaced all eight newly captured source JPEGs with different blobs. The older [PR #246](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/246) was also closed unmerged for the same source-master preservation reason.
- [x] Responsive QA [#51984894334](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51984894334), Lighthouse [#51984894278](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51984894278), and live-site monitor [#51984894296](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51984894296) passed for the code/audit release.

### Remaining gates

PDF Utils representative real-file fidelity, broader tool/operation network review and manual desktop-reader interoperability; Gazette Desk archive completeness/provenance/backup/security plus the app-owner CSP fix; MeshSpace model import/export; GuitarLab curriculum correctness; PixelCutout representative image-quality review; Salary Calculator independent formula/effective-date/applicability review; exact deployed-app revision attestation. Physical Android/iOS and manual screen-reader testing remain deferred and **Not tested**. Homepage runtime automation remains bounded and is not a product-wide privacy certification.

## Continuation update — 26 December 2026 (MeshSpace offline library / PNG export and GuitarLab source consistency)

**Latest homepage audit/code commit:** `cb634de51549fc5b2b1f0bc0e6fc5cdaf9cf0ee5`. **Latest deployed preview/assets commit:** `ddd1f6568965fffdd2a22a6f4b624758d1d5a880`. Work in this update is limited to `leenusdarnal/leenusdarnal.github.io`; linked application repositories were inspected read-only.

### MeshSpace local-library and viewport export evidence

- [x] Homepage-owned generated GLB scenario merged through [PR #255](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/255), then expanded through [PR #256](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/256). Main verification [#51987272503](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987272503) and GitHub Pages deployment [#51987272495](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987272495) passed.
- [x] Clean-profile runtime audit [#51987272513](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987272513), artifact ID `17927806084`, passed on the merged code. MeshSpace root returned HTTP 200 with zero page errors, zero console errors and zero third-party requests during initial load.
- [x] In a fresh browser profile the audit generated a minimal three-vertex GLB 2.0 fixture, imported it, verified the device-local save confirmation, reopened it from the local library, disabled network and reopened it offline, then removed it.
- [x] The visible **Export image** action produced a PNG file with a valid PNG signature and size of 15,816 bytes. The app showed its PNG-save confirmation. This is a rendered viewport snapshot, **not** a 3D mesh/model-file export.
- [x] The entire interaction recorded zero network requests, zero third-party requests, zero request bodies and zero POST/PUT/PATCH mutations. The storage inventory recorded the `meshspace-library` IndexedDB database name; after removal, no personal model remained in the library. Storage inventory records names only, not stored values.
- [x] The source HEAD observed for traceability was `9a3e86251e31f75f500b7b64f30e990c10fc72e9`. This is not proof that the exact same revision was deployed at the public URL.

**Scope boundary:** one generated GLB import/local-library round-trip, one offline reopen and one viewport PNG download passed. This does not verify all model formats, real-world complex-model fidelity, performance/resource limits, or 3D model-file export; no such export was found in the inspected MeshSpace UI/source. Any future claim about model export must wait for a separate implementation and test. Physical-device acceptance remains separately deferred.

### GuitarLab read-only source consistency finding

Read-only inspection of `leenusdarnal/guitarlab` at source HEAD `c6d69797133ca49c9dad6ceb30376968e9668c00` found a documentation version mismatch:

- `content/curriculum/release.json` declares active immutable release `curriculum-v1.0.19` (published 11 December 2026).
- `docs/CURRICULUM_DOCUMENTATION_INDEX.md` also names v1.0.19 as active and identifies the manifest and lesson JSON files as authoritative sources.
- `docs/CURRICULUM.md` still says in its opening status paragraph that the active machine-readable release is `curriculum-v1.0.13`. That overview is stale relative to the manifest and source-of-truth index; the GuitarLab owner should reconcile it to v1.0.19 or point readers directly to the authoritative manifest.
- The curriculum audit tracker reports 152 lessons, 608 exercises, 393 lesson-to-skill associations and 35 stable skills. These are structural source counts, not qualified teaching approval. Qualified musical/pedagogical/playability/ergonomic/accessibility review, mapping dispositions, prerequisite decisions and draft assessment-profile review remain open; Year 4 remains proposal-only.

No GuitarLab file was changed. Do not independently certify music correctness from schema validation, lesson counts or CI.

### Latest homepage QA and preview refresh

- [x] Responsive browser QA [#51987391993](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987391993), live-site monitoring [#51987392007](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987392007), and Lighthouse [#51987392029](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987392029) passed for code commit `cb634de...`.
- [x] Authentic preview workflow [#51987392048](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987392048) captured all eight live app previews with HTTP 200, generated responsive AVIF/WebP variants and recorded `originalsPreserved: true`. The resulting screenshot-only commit `ddd1f6568965fffdd2a22a6f4b624758d1d5a880` deployed successfully via [#51987742754](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987742754).
- [x] All open PRs were cleared at this checkpoint. Stale ImgBot PRs #246, #252 and #254 were closed without merging because each would replace the newly captured JPEG source masters with older compressed blobs; responsive derivatives remain generated separately.

### Remaining gates

PDF Utils representative real-file fidelity, broader tool/operation network review and manual desktop-reader interoperability; Gazette Desk archive completeness/provenance/backup/security and app-owner CSP remediation; MeshSpace multi-format real-file import/fidelity and any future 3D model-file export (not implemented/verified); GuitarLab app-owner correction of the stale v1.0.13 overview and qualified musical/pedagogical review; PixelCutout representative image-quality review; Salary Calculator independent formula/effective-date/applicability review; and exact deployed-app revision attestation. Physical Android/iOS and manual screen-reader testing remain deferred and **Not tested**. Homepage automation is bounded and is not a product-wide privacy certification.


## Continuation update — 26 December 2026 (Salary Calculator scope and new DOP source)

**Linked repository reviewed read-only:** `leenusdarnal/sikkim-govt-salary-calculator-`, observed source HEAD `2bd719b711678d8a0f00ab51816888c74077bcb9`. No linked application files were edited.

### Arithmetic and pay-matrix boundary

- `src/lib/salary-calculation.js` currently implements transparent arithmetic only: it normalizes non-finite/negative inputs to zero; `gross = basicPay + allowances`; deductions are capped at gross; `net = gross - deductions`. Its tests cover entered values, deductions above gross, invalid inputs and defaults. It does not determine pay level, allowances, deduction rates, eligibility, effective dates or official payroll amounts.
- `src/lib/pay-matrix.js` supplies a Gazette Part A pay-matrix lookup, not an employee applicability engine. The README/source audit reports 794 populated cells represented in tests (549 State Bank Annexure-I cross-check values and 245 manually transcribed Gazette-only cells). A second independent review of the Gazette transcription and employee-category applicability remain pending.
- README explicitly says this is an early, non-official manual arithmetic estimate and that no current DA/HRA/GIS/NPS/professional-tax or other allowance/deduction rate is asserted. This disclaimer must remain until applicable official sources and reviewer evidence are complete.

### New primary source missing from linked app's rule register

The official Department of Personnel Notification **M(164)/42/GEN/DOP**, dated **12 August 2026**, is published in the [DOP notification archive](https://www.dop.sikkim.gov.in/visitor/notifications) and its [official two-page PDF](https://www.dop.sikkim.gov.in/notificationdoc/M%28164%29.pdf). The document expressly supersedes Notification M(164)/09/GEN/DOP dated 11 April 2018 and prescribes consolidated monthly pay for persons appointed to State Government posts in temporary capacity (Adhoc/Contract/Consolidated basic, etc.); it covers Group C/D equivalent-grade categories, separately enumerated specific posts and daily-wage treatment for drivers at the Labour Department-notified rate.

The current calculator README, `docs/PAY_RULES_REGISTER.md` and `docs/PRODUCT_PLAN.md` inspected at the same source HEAD do not mention the 12 August 2026 instrument. This is an app-owner source-register gap, not evidence that the calculator currently implements any of those temporary-capacity rates. The notification governs a distinct appointment category and must not be conflated with regular Part A pay-matrix cells or automatic individual eligibility.

**Recommended owner action:** add the notification and its supersession relationship to the pay-rules register; decide explicitly whether temporary-capacity appointments are in product scope; document the employee/post applicability and effective date; obtain an independent second-source/reviewer check; and add appropriately bounded tests before any rate or flow is implemented. Do not infer eligibility from a job title alone, do not insert these consolidated rates into the regular pay-matrix lookup, and do not present the manual arithmetic helper as an official payroll engine.

### Remaining Salary Calculator gates

Independent review of the 794-cell Gazette matrix transcription; employee category/cadre/post applicability; the new M(164)/42 source-register gap; verification of the referenced 2020/2019 regularisation instruments; annual-increment qualifying-service/EOL edge cases; any current DA/HRA/GIS/NPS/professional-tax or other applicable rates; formula/rounding/effective-date tests for rules actually in scope; and exact deployed-revision attestation. No official allowance/deduction rates are asserted by the homepage or added to its implementation.
