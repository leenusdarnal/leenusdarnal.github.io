# Project handover and maintenance ownership

**Repository:** `leenusdarnal/leenusdarnal.github.io`  
**Production URL:** https://leenusdarnal.github.io/  
**Production branch:** `main`  
**Production host:** GitHub Pages only

## Product and technical purpose

This repository owns a static personal homepage, a curated project catalogue, prerendered project notes, static assets and the workflows that verify and publish the site. It is a practical tools hub and maker's notebook, not a résumé site or a mirror of every repository.

See [Architecture](./ARCHITECTURE.md), [Development and Operations](./DEVELOPMENT-AND-OPERATIONS.md), [Privacy and Data Boundaries](./PRIVACY-AND-DATA-BOUNDARIES.md), and the [Engineering Blueprint](./HOMEPAGE-ENGINEERING-BLUEPRINT-2026-12-14.md).

## Ownership and change authority

The repository owner is the decision-maker for product scope, public claims, merge approval and production release. Contributors may prepare branches and pull requests, but a merge requires owner approval. No automated process should silently broaden project claims, change hosting, or publish unreviewed configuration.

No staffed on-call rota or response-time SLA is defined in this repository. Workflow alerts and monitoring reports are signals for maintainer review, not a guaranteed incident-response service.

## Release checklist

- [ ] Scope and affected routes/files are identified.
- [ ] Project status, links and public claims are supported by current evidence.
- [ ] No secrets, private records or user files are committed.
- [ ] `npm ci` succeeds.
- [ ] `npm run check` succeeds.
- [ ] `npm run build` succeeds.
- [ ] `node scripts/check-static-links.js` succeeds.
- [ ] `npm test` succeeds against the generated site.
- [ ] Relevant browser, accessibility, responsive and Lighthouse workflows are reviewed.
- [ ] Owner approves the pull request before merge.
- [ ] GitHub Pages deployment succeeds from `main`.
- [ ] Published routes are checked for user-visible changes.
- [ ] Handoff records commit, workflow runs, live verification and remaining limitations.

Not every change requires every optional audit workflow. Record why a check is not relevant rather than claiming it passed.

## Current known open quality gates

These items are not closed by Phase 3 documentation work:

- Clean-profile runtime network and browser-storage audits for PixelForge Studio, PixelCutout and Salary Calculator.
- Exhaustive third-party dependency/SDK review for those linked applications.
- Salary Calculator formula and effective-date verification against signed official orders.
- Manual accessibility and physical-device checks.
- PDF Utils real-file operation, independent-reader fidelity and operation-level network checks.
- Gazette Desk historical ingestion reconciliation, fingerprint coverage, backup/restore rehearsal, independent security review, monitoring ownership and manual browser/accessibility QA.
- Any linked-app feature-completeness or privacy claim not backed by scoped evidence.

## Handover update protocol

After a meaningful release, append:

- Date and branch/PR/merge commit.
- Scope and files changed.
- Verification commands and workflow run URLs/results.
- Production URL and routes checked.
- Known limitations and next owner action.

Keep this handoff concise and evidence-linked. Do not copy entire workflow logs into the document.

## Latest handover — 15 December 2026

**Main commit:** `5fdc580062f52b364e09ad84e3df0f244ff6312d`  
**Production:** [GitHub Pages](https://leenusdarnal.github.io/) — the only production target.

### Completed implementation

- [PR #123](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/123) adds a 3.6:1 Metronome preview assertion to responsive QA and checks the generated PNG is exactly 1440×400.
- Accessibility coverage now includes all nine published project case studies, with a generated-site regression test to prevent route coverage drifting.
- The existing [Responsive browser QA workflow](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/workflows/responsive-browser-qa.yml) remains the single post-deploy and scheduled browser QA pipeline; duplicate workflow work was consolidated in [PR #127](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/127).

### Evidence

- [Verify SvelteKit site — run #453](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49535638599): passed.
- [GitHub Pages deploy — run #170](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49535638797): passed.
- [Responsive browser QA — run #70](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49535743446): passed at 360, 390, 768, 1024 and 1440 CSS-pixel widths; PixelForge mobile and the same-origin Metronome preview checks passed. Thirteen axe scans reported zero WCAG 2.2 A/AA violations, and keyboard/command-palette focus checks passed.
- [Lighthouse quality audit — run #106](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49535242123): passed its quality floors — Performance 95, Accessibility 100, Best Practices 100, SEO 100. These are lab scores, not field Core Web Vitals.
- [Linked-app privacy source audit — run #4](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49477887172): completed successfully. It is a source-pattern scan that identifies candidate review locations; it is not a runtime network trace, dependency security audit or privacy certification.

### Phase status

- **Phase 4 — visual and interaction refinement:** complete.
- **Phase 5 — quality evidence and trust review:** automated responsive, keyboard, axe and Lighthouse gates are green. Manual physical-device/screen-reader checks and linked-app runtime privacy/network/storage audits remain open.
- **Phase 6 — release and maintenance handover:** in progress; dependency/permission review and final ownership/review dates remain to be recorded.

### Next bounded work

1. Capture clean-profile network and browser-storage evidence for PixelForge Studio, PixelCutout and the Salary Calculator, including first-run model downloads, image processing, autosave, export and restore.
2. Review the linked apps' transitive dependency and remote-runtime inventories.
3. Verify Salary Calculator formulas and effective dates against signed Government orders.
4. Complete PDF Utils real-file/independent-reader checks and Gazette Desk ingestion, backup/restore and security review.
5. Record physical-device and screen-reader results with exact browser/device versions.

Do not upgrade linked-app privacy, security or feature-completeness claims based only on homepage browser QA or source-pattern scans.

### Phase 5 runtime privacy work — 15 December 2026

- Added a clean-profile Playwright audit for the first-load request and storage inventory of PixelForge Studio, PixelCutout and the Salary Calculator.
- The runner records request destinations/methods/body sizes and response statuses; it stores no request body, cookie value, authorization header, or browser storage value. URL query values are redacted.
- A monthly/manual GitHub Actions workflow uploads JSON and Markdown evidence for 90 days.
- **First live initial-load artifact passed:** [runtime audit run #3](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49538348381) recorded 81 GET requests across the three apps, zero cross-origin requests, zero request bodies, zero failed requests and zero page/console errors; all three returned HTTP 200. The artifact is `linked-app-clean-profile-runtime-audit` (ID `16879830524`).
- The first PixelCutout manual-mode scenario then exposed a worker handoff bug: Svelte reactive RGB state was passed directly to `Worker.postMessage()`. [PixelCutout PR #57](https://github.com/leenusdarnal/pixelcutout/pull/57) now copies it into a structured-clone-safe plain object; CI passed and the Vercel production deployment is READY at `feaa7aa4558457498e1a9e3905a5fba697982dd6`. A fresh runtime audit must still confirm the manual PNG result.
- PixelCutout AI model loading/inference, PixelForge autosave/export, and Salary Calculator scenario submission/deletion remain open Phase 5 gates.

### Phase 5 interaction audit update — 15 December 2026

- [Runtime audit run #11](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49545425487): PixelCutout synthetic manual removal passed (four same-origin requests, no bodies); Salary Calculator synthetic arithmetic/reset passed (zero requests, no storage entries).
- PixelForge create/autosave and recovery prompt were observed, but the restore metadata labels remained stale. [PixelForge PR #18](https://github.com/leenusdarnal/pixelforge-studio/pull/18) fixed the missing `updateTitle()` call after restore; CI passed.
- PixelForge production is now deployed at commit `3bfc9f2fa11afe2246beeaa2299cd636066204ab`; Vercel reports READY and the homepage's existing PixelForge production alias is attached. The post-deploy [runtime audit run #16](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49555072930) passed: the synthetic 64×64 document was autosaved, the recovery prompt appeared after reload, and the restored title/dimensions were verified.
- Still open: PixelCutout AI inference/model-loading trace, PixelForge export path, official salary-rule verification against current Government orders, and physical-device/screen-reader checks.


### Latest runtime audit — 15 December 2026

- [Run #16](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49555072930) passed PixelForge local create/autosave/reload/restore, PixelCutout synthetic manual removal, and Salary Calculator synthetic arithmetic/reset.
- All three apps returned HTTP 200 with zero page errors and zero console errors. Across the three interaction scenarios there were zero third-party requests and zero request bodies.
- [Run #18](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49556143280) also passed PixelForge PNG export (valid 64×64 PNG) and editable `.pfs` export (valid 64×64 project with one layer); both produced zero network requests.
- Still open: PixelCutout AI model download/inference trace; verification of salary rules against current Government orders; physical-device and screen-reader checks.

### Latest linked-app audit — 15 December 2026

- [Run #21](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49559253226) passed PixelForge recovery, PNG and editable-project export; PixelCutout manual removal and AI inference; and Salary Calculator arithmetic/reset.
- PixelCutout AI mode downloaded 10 model assets from Hugging Face and two ONNX Runtime WASM assets from jsDelivr only after the user started removal. No such model/runtime requests occurred on initial page load. All 12 were GETs with no request bodies; no other third-party origins were observed.
- PixelForge recovery and exports made zero network requests; PixelCutout manual mode made zero third-party requests; Salary Calculator interaction made zero requests.
- Remaining: second independent pay-matrix/rule review, current payroll-rule applicability verification, AI segmentation quality on representative real-world images, and physical-device/screen-reader checks.
