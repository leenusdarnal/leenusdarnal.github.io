# Project privacy review — 11 November 2026

## Scope and evidence level

This review checked the README and published project documentation for the three data-sensitive applications linked from the personal site. It is a **documentation-level audit**, not a source-code or network-traffic certification. The repositories' own statements are recorded as claims, not independently proven guarantees.

## Findings

| Project | What the project documentation says | Important caveat | Homepage treatment |
| --- | --- | --- | --- |
| PixelForge Studio | IndexedDB stores autosaves and recovery copies on the current device; no account, cloud sync or artwork upload is provided. | Browser storage may be cleared or evicted. The active editor's full network behaviour has not been independently traced. | Describe local autosave and separate .pfs backup; explicitly qualify the statement. |
| PixelCutout | Image pixels are processed in the browser and are not uploaded. AI mode downloads model/runtime assets from public model hosts; no-AI mode does not download the model. | Model downloads are third-party network requests. Independent runtime/network verification has not been completed. | Explain the distinction between image pixels and model downloads; avoid an absolute no-network claim. |
| Sikkim Government Salary Calculator | README describes browser-only calculations, browser-local employee records, session-only metadata in selected workflows, and no payroll credential collection. | This is not proof that every route/dependency is free of outbound requests. Local storage on a shared device is still sensitive. | Warn users not to treat the app as an official payroll system and to protect local records. |

## Site-level observation

The homepage previously called the public GitHub API from the visitor's browser to display repository stars and last-push dates. This was a non-essential metadata feature and did not provide a visitor workflow that justified the additional third-party request.

The implementation branch for the current review removes the RepoMetadata component, its homepage references, and its sessionStorage cache. Project source links remain available as visitor-initiated links. The pull request includes a regression test requiring the homepage to contain no repository-metadata API call or related cache write.

**Evidence limitation:** the source-level change and the homepage-only browser resource check below do not certify the runtime behaviour of the linked applications. Clean-profile traces for PixelForge, PixelCutout and the Salary Calculator remain outstanding.

## Homepage-only resource verification — 11 November 2026

A live extraction after the final deployment showed the three homepage project visuals served from the personal site's own origin:

- `/images/project-icons/pixelforge-icon.svg`
- `/images/project-icons/pixelcutout-icon.svg`

PR [#73](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/73) replaced the prior Vercel-hosted app-icon URLs and raw GitHub screenshot URL with these same-origin static assets. The deployed [responsive browser QA run](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42974411330) now inspects image origins and Resource Timing entries in a fresh browser context at all five viewport profiles and passed without a cross-origin homepage resource.

**Scope limitation:** this check covers the personal homepage's initial resource load and its image references. It does not follow project links, process user images, download PixelCutout AI models, inspect all routes/dependencies of the other apps, or certify that user data remains local in those apps. Those runtime traces and storage inspections remain open.

## Targeted source-level observations — 11 November 2026

The following source modules were inspected after the documentation-level pass. These are **source-review observations**, not proof from a clean-profile browser network capture. The review was targeted to the data/storage modules listed below; it is not an exhaustive review of every route and dependency.

### PixelForge Studio

Inspected `src/lib/editor/storage.ts` and `src/routes/+page.svelte` at the merged recovery-management implementation.

- The app uses IndexedDB database `pixelforge-studio-local`, object store `snapshots`.
- The current autosave is stored as `current`; up to three retained records use `backup-<timestamp>` identifiers.
- The editor exposes a **Manage local recovery** panel. It reports the latest autosave date and number of recovery copies and can clear the snapshot store after an explicit confirmation.
- Clearing snapshots does not delete the canvas currently held in memory or the service-worker app cache. New edits can create fresh recovery snapshots.
- Autosaves and clear operations are sequenced through one task queue to reduce the chance of an in-flight save racing with deletion. A new edit observed during a clear is scheduled for a fresh save afterward.
- IndexedDB connection handling closes on `versionchange` and resets the cached connection after open failures.

**Evidence and limits:** PixelForge PR #16 was merged after Svelte/TypeScript checks, unit tests, production build and generated-site smoke checks passed. The smoke checks assert that the recovery manager and confirmation control exist. A real-browser IndexedDB delete/reload test has not yet been captured. The source change does not itself prove all application network activity.

### PixelCutout

Inspected `src/lib/workers/remove-background.ts`, `src/service-worker.js` and the main route.

- The Transformers.js runtime is dynamically imported only when the AI removal path is requested. The no-AI colour-removal path does not load the AI runtime.
- The worker configures `allowLocalModels = false` and `useBrowserCache = true`, then loads `Xenova/modnet`. It prefers the `q4f16` WebGPU model and falls back to `uint8` WASM if WebGPU loading or inference fails.
- The selected image is passed to the worker as a Blob and processed using browser image APIs/OffscreenCanvas. The visible route enforces a 20 MB image limit and revokes temporary object URLs when they are replaced or the editor is reset/unmounted.
- The service worker intercepts only same-origin GET requests. Its cache contains compiled app assets, selected PWA assets and the app entry route; comments and conditions exclude Blob URLs, cross-origin model downloads and non-GET requests.
- The AI model/runtime downloads remain network requests to their public model host(s). They are not the same thing as uploading the selected image.

**Evidence and limits:** These findings support the intended distinction between local pixel processing and remote AI model downloads at source level. No clean-profile DevTools trace has yet verified the actual runtime request list or confirmed the absence of image payloads in all outbound requests.

### Sikkim Government Salary Calculator

Inspected `src/lib/pay-history-storage.ts`, `src/lib/pay-history-management.ts` and `src/lib/arrears-storage.ts`.

- Pay-history data uses localStorage key `sikkim-salary-pay-history:v1`. Its versioned JSON backup has a 1,000,000-character limit and a maximum of 500 entries.
- Pay-history imports are structurally checked and validated against the pay-progression rules before being accepted. The management module supports editing and deleting individual entries, and re-validates the edited chronology.
- Arrears scenarios use localStorage key `sikkim-salary-arrears-scenario-v1`. Backups are limited to 2 MiB and validated for supported schema version, dates, salary fields, event types, monthly records and historical-rate structure before restore.
- These are separate tools and storage records; this targeted review does not imply that every calculator route uses only these keys or that all transient values have the same retention behaviour.

**Evidence and limits:** The source contains validation and data-management code, but the complete storage-key inventory and a clean-profile network trace across all calculator routes have not been completed. The salary-calculation formula/effective-date review against signed Government orders remains separate from this privacy review.

## Additional targeted source scan — 11 November 2026

A targeted pattern scan was run over source files in the linked application repositories. The scan looked for explicit fetch, XMLHttpRequest, sendBeacon, WebSocket, EventSource, remote URLs, browser storage and service-worker cache use. It helps locate code paths, but it is not a review of every transitive dependency, compiled bundle or runtime request.

### PixelForge Studio

- Scanned 17 JavaScript, TypeScript, Svelte and HTML source files, including the current editor route, engine, storage module, service worker and legacy static entry.
- No direct app-level fetch, XHR, beacon, WebSocket or EventSource usage was found in the scanned UI/editor modules.
- The service worker uses fetch only after rejecting non-GET requests and requests whose origin differs from its own origin. It caches same-origin app assets and navigations.
- Recovery records use IndexedDB through the storage module; the current route also exposes the recovery summary and explicit clear control.
- This confirms the intended first-party source structure, not the absence of all third-party requests or image/document transmission in a deployed browser session.

### PixelCutout

- Scanned 16 JavaScript, TypeScript, Svelte and HTML source files, including the main route, editor components, worker and service worker.
- The AI worker dynamically imports @huggingface/transformers only when AI removal is requested and loads Xenova/modnet; model/runtime assets therefore require third-party network downloads on first use.
- The no-AI path uses the local colour-removal worker. The route's fetch(cutout) is used for clipboard export after cutout is created with URL.createObjectURL from the worker's generated Blob; this is not a request to a remote HTTP endpoint.
- The service worker explicitly ignores non-GET and cross-origin requests, so its cache path does not intercept remote model downloads.
- No XHR, beacon, WebSocket or EventSource API usage was found in the scanned source files. Runtime request logging is still required before making an absolute no-upload claim.

### Sikkim Government Salary Calculator

- Scanned 15 key JavaScript, TypeScript, Svelte and HTML files covering the calculator route/component, arrears planner, pay-progression, payslip, retirement, GPF and temporary-pay routes, plus the main storage and source-reference modules.
- The reviewed files use browser-local storage for the theme, pay history and arrears scenarios. The inspected storage modules validate backup shape and size before restore.
- The reviewed routes and calculation modules contained no app-level fetch, XHR, beacon, WebSocket or EventSource calls. sources.ts and the UI contain outbound links to Government orders and reference material; these are user-initiated link navigations rather than automatic data submissions.
- The source scan did not cover every module in the repository, every npm dependency or the production browser runtime. It does not establish that all employee-entered data stays local under every route and dependency.

## Not yet verified

- Exhaustive source-code search for outbound requests, analytics, error reporting and third-party scripts across every active route and dependency in each application. The source review above is targeted, not exhaustive.
- Clean-profile browser DevTools network trace for each primary workflow, including first-run AI model download, export, autosave, restore and secondary tools; confirm no user image or payroll record is transmitted unexpectedly.
- Browser-runtime inspection of localStorage, IndexedDB, Cache Storage, cookies and service-worker caches to confirm the source-level inventory and actual retention/deletion behaviour.
- Third-party dependency and CDN inventory for each app.
- Salary calculator's effective-date and formula correctness against signed Government orders.

## Recommended next audit steps

1. Inspect each application's active routes, service worker, API calls, workers and dependency imports.
2. Run clean-profile browser tests with network logging for each core workflow.
3. Verify that user image/document payloads never appear in outbound requests.
4. Document exact storage keys, retention, deletion and backup/restore behaviour.
5. Record the audit date and tested app commit for each verified claim.
6. Keep privacy copy conservative until those checks are complete.

## Source repositories reviewed

- https://github.com/leenusdarnal/pixelforge-studio
- https://github.com/leenusdarnal/pixelcutout
- https://github.com/leenusdarnal/SIKKIM-GOVERNMENT-SALARY-CALCULATOR


## Homepage visual capture update — 11 November 2026

The three previously missing interface previews were captured from the live production applications with Playwright in GitHub Actions and committed to the homepage repository as compressed same-origin JPEG assets. The capture workflow checks the HTTP response and expected visible page text before saving each screenshot. It uses a fresh browser context per application and does not upload user images or salary records as part of the capture operation.

These screenshots document the initial interface appearance only. They are not a clean-profile network audit, an exhaustive dependency review, a privacy certification, or proof that every interactive workflow behaves as intended. The runtime network/storage and formula validation items under **Not yet verified** remain open.

The capture workflow was run again after the 11 November deployment in [GitHub Actions run #42982484773](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/42982484773). PixelForge, PixelCutout and the Salary Calculator each returned HTTP 200 and passed the workflow's expected-visible-content check. The generated JPEGs were unchanged, so the workflow correctly skipped creating a redundant commit. A live check of the homepage and its four preview image URLs also returned HTTP 200 from the personal site's origin. These checks confirm availability and initial rendering only; they do not replace the runtime network/storage review above.


## Homepage and case-study wording precision — 11 November 2026

- The PixelCutout case-study category now describes its actual modes (AI and no-AI) rather than making a broad "privacy-first" label claim.
- The architecture summary says image editing/export are designed to run in the browser and explicitly leaves independent runtime/network verification pending. The adjacent privacy note attributes the no-upload statement to the project's README and retains the documentation-level evidence qualification.
- The Runtime Inspector footnote now states only that the inspector itself does not send diagnostics to a remote service and that report data is copied only on user action. It does not claim that every script or application linked from the homepage is incapable of making external requests.
- Regression tests cover the exact copy and prevent the old overbroad wording from returning.

## Resume checkpoint — 11 November 2026

The homepage now links to [HOMEPAGE-IMPLEMENTATION-HANDOFF.md](./HOMEPAGE-IMPLEMENTATION-HANDOFF.md), which records the exact next privacy-audit steps. The targeted source review above remains **not a runtime privacy certification**. The following are still open: clean-profile request traces for PixelForge, PixelCutout and Salary Calculator; verification that user-provided images/payroll data are absent from outbound payloads; runtime storage/cookie/service-worker inventory; exhaustive dependency/SDK review; and salary calculation/effective-date verification against signed orders. Keep all privacy wording qualified until those tests are documented against exact application commits.


## Repeatable linked-app source-pattern scan — 23 November 2026

A repeatable source-pattern scanner has been added at `scripts/audit-linked-app-privacy.mjs`, with workflow `.github/workflows/privacy-source-audit.yml`. It checks out the current `main` revisions of PixelForge Studio, PixelCutout and the Sikkim Government Salary Calculator, records each exact commit SHA, and scans bounded first-party source/config files for candidate patterns in:

- Network APIs and common HTTP clients.
- Analytics/telemetry globals, SDK names and package dependencies.
- Browser storage, cookies, Cache Storage and service-worker references.
- FormData/multipart patterns, worker messaging and local file-processing APIs.
- Literal remote URLs that may identify model, CDN, or other external references.

The workflow runs monthly, on relevant changes to the scanner/audit record on this repository's `main`, or by manual dispatch. It publishes JSON and Markdown reports as a 90-day GitHub Actions artifact and adds the Markdown summary to the workflow job summary. The scanner does not install app dependencies or execute the linked applications.

**Interpretation:** every match is a candidate code location for human review. A same-origin service-worker fetch, comment, example, dead code, model URL or user-initiated link can match without transmitting user data. Aliased APIs, transitive dependencies, dynamic code and indirect SDK use can be missed. The scanner does not observe browser requests, request bodies, cookies or actual browser storage.

**Evidence update — 15 December 2026:** [workflow run #4](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49477887172) completed successfully and uploaded a dated source-pattern report for the checked-out PixelForge Studio, PixelCutout and Salary Calculator revisions. The scan surfaced candidate message-passing, IndexedDB/storage, file-processing and object-URL locations for review. A successful scan means the scanner ran; it does not prove the absence or presence of data transmission. The report is not a runtime trace, exhaustive dependency audit or privacy certification. The clean-profile network/storage and formula checks below remain open.

## Runtime evidence still required

- Run and review the first source-scan artifact against its recorded app revisions.
- Capture clean-profile browser network traces for first load and core workflows; inspect request methods, destinations and payloads, not just the presence of a fetch call.
- Confirm that user images and payroll/employee records do not appear in unexpected outbound payloads.
- Inspect actual localStorage, sessionStorage, IndexedDB, Cache Storage, cookies and service-worker behaviour, including deletion and restore.
- Review the linked apps' transitive dependency and remote runtime/model inventories.
- Keep homepage privacy language qualified until these tests have dated browser/OS evidence.

## Clean-profile runtime audit automation — 15 December 2026

A repeatable Playwright runner has been added at `scripts/audit-linked-app-runtime.mjs`, with redaction/report helpers in `scripts/privacy-runtime-audit-core.mjs` and regression tests in `tests/privacy-runtime-audit.test.js`. The workflow `.github/workflows/privacy-runtime-audit.yml` runs monthly, on relevant audit changes to the homepage repository's `main`, or by manual dispatch.

Each target is opened in a new browser context with an empty cookie jar and fresh browser storage. The first implementation covers the initial page load for PixelForge Studio, PixelCutout and the Salary Calculator. It records request origin/path, query-parameter names, method, resource type, whether a body exists and its byte length, response status, failed request destinations, error counts, and browser storage/database/cache/service-worker/cookie **names only**.

The runner intentionally does not save request bodies, authorization headers, cookie values, local/session storage values or page text. Query values and URL fragments are discarded. Reports are uploaded as a 90-day GitHub Actions artifact.

**Scope boundary:** this is the first-load baseline only. It does not yet trigger PixelCutout AI model loading, upload a test image, exercise PixelForge autosave/recovery/export, submit calculator scenarios, or verify deletion/restore. A POST request with a body is a review lead, not proof of an image/payroll upload. The first live artifact must be reviewed against exact application revisions before any privacy statement is strengthened.

### Runtime evidence and PixelCutout manual-mode finding — 15 December 2026

The first clean-profile initial-load run is [run #3](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49538348381). It observed 81 GET requests across the three applications: 38 for PixelForge Studio, 30 for PixelCutout and 13 for the Salary Calculator. All navigations returned HTTP 200; there were zero third-party requests, request bodies, failed requests or page/console errors during initial load. The report artifact is `linked-app-clean-profile-runtime-audit` (ID `16879830524`).

The first PixelCutout manual-mode interaction attempt is [run #5](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49539542866). The synthetic image was selected, the manual colour was sampled and the apply action was reached, but the app could not start local image processing. The same interaction recorded zero third-party requests and zero request bodies. Diagnostic [run #6](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49540292837) confirmed the app alert: “This browser could not start local image processing.”

The cause was a reactive RGB object passed directly to `Worker.postMessage()`. PixelCutout fixed this in [PR #57](https://github.com/leenusdarnal/pixelcutout/pull/57) by copying RGB channels into a plain structured-clone-safe message and adding a Proxy/structuredClone regression test. The PR verification passed. Vercel production deployment [`dpl_2v96gE4xF6kx2GxgTqnwJrxZxGya`](https://vercel.com/leenusdarnals-projects/pixelcutout/2v96gE4xF6kx2GxgTqnwJrxZxGya) is READY at commit `feaa7aa4558457498e1a9e3905a5fba697982dd6`, and the `pixelcutout-three.vercel.app` alias is attached.

**Next verification:** rerun the clean-profile workflow against that deployed commit. The manual-mode scenario is not marked passed until the synthetic full-resolution PNG result is produced and the interaction trace remains free of cross-origin requests and request bodies. AI model download/inference, PixelForge autosave/export and Salary Calculator scenarios remain separate untested workflows.

### Interactive runtime findings and PixelForge production alignment — 15 December 2026

[Runtime audit run #11](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49545425487) exercised the PixelCutout manual workflow and Salary Calculator arithmetic workflow against production. Both passed:
- PixelCutout manual removal completed with a synthetic PNG. Four interaction requests were observed; zero were third-party and zero carried request bodies.
- Salary Calculator entered synthetic values (₹56,000 basic, ₹12,000 allowances, ₹8,000 deductions), displayed ₹60,000 net, and cleared all inputs. The interaction emitted zero requests and created no storage entries.
- The run also created and locally autosaved a synthetic PixelForge document, then reopened the recovery prompt. The restore handler ran, but the visible title and dimensions remained stale. The interaction produced 17 same-origin requests, zero request bodies and no third-party requests.

PixelForge fixed the stale metadata in [PR #18](https://github.com/leenusdarnal/pixelforge-studio/pull/18) by calling `updateTitle()` after restoring document state. Its Svelte/TypeScript checks, unit tests, production build and generated-project smoke checks passed. The updated Vercel production deployment is [READY](https://vercel.com/leenusdarnals-projects/pixelforge-studio/31TWWqLtocBPSv5xHmDdaVrSuAGX) at commit `3bfc9f2fa11afe2246beeaa2299cd636066204ab`, with `pixelforge-studio-pied.vercel.app` attached as a production alias.

**Next verification:** [runtime audit run #12](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/workflows/privacy-runtime-audit.yml) will be triggered by this review update. It must confirm PixelForge's restored title and `64 × 64 px` dimensions against the new production deployment before local recovery is marked passed. The audit still does not invoke PixelCutout AI inference, PixelForge image export, or any official payroll determination.

### PixelForge local recovery verified end-to-end — 15 December 2026

The corrected clean-profile audit [run #16](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49555072930) passed all three linked-app scenarios. For PixelForge, it created a synthetic 64×64 document named “Privacy audit fixture”, observed the fresh local autosave, reloaded the page, observed the recovery prompt and verified the restored document title and dimensions.

Run #16 recorded:
- PixelForge Studio: HTTP 200; 55 total requests; 17 during create/autosave/reload/restore; zero third-party requests, zero request bodies, zero page errors and zero console errors.
- PixelCutout: HTTP 200; manual removal generated a synthetic PNG; four interaction requests; zero third-party requests, zero request bodies, zero page errors and zero console errors.
- Salary Calculator: HTTP 200; synthetic ₹56,000 + ₹12,000 − ₹8,000 arithmetic produced ₹60,000 and the clear action reset the inputs; zero interaction requests, zero request bodies and zero storage entries.

The report artifact is `linked-app-clean-profile-runtime-audit` (ID `16887261418`). This supersedes the earlier pending PixelForge recovery verification note. It does not cover PixelCutout AI inference/model download, PixelForge image export, official payroll-rule correctness, or manual device/screen-reader testing.

### PixelForge export verified end-to-end — 15 December 2026

The expanded clean-profile audit [run #18](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49556143280) passed both export workflows after the verified local recovery:
- PNG export: downloaded a valid PNG with 64 × 64 dimensions (272 bytes).
- Editable project export: downloaded a valid `PixelForgeProject` file with 64 × 64 dimensions, one layer and 681 bytes.
- Both export interactions generated zero network requests, zero third-party requests and zero request bodies.

Run #18 also reconfirmed PixelForge recovery, PixelCutout manual removal and Salary Calculator arithmetic/reset. The report artifact is `linked-app-clean-profile-runtime-audit` (ID `16887352331`). This supersedes the previous note that PixelForge export remained untested.

Still outside this run: PixelCutout AI model download/inference, official payroll-rule correctness, and physical-device/screen-reader checks.

### PixelCutout AI model and ONNX Runtime network audit — 15 December 2026

The expanded clean-profile audit [run #21](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49559253226) passed all four interactive scenarios across the linked applications.

PixelCutout AI mode produced a decoded 64×64 result from the synthetic 64×64 PNG. During the AI action, the audit observed 10 GET requests for model assets from `huggingface.co` / `us.aws.cdn.hf.co`, and two GET requests for ONNX Runtime WASM assets from `cdn.jsdelivr.net`. These were the only third-party origins; all 12 requests had no body. No model-host requests occurred during initial page load, confirming the model/runtime is loaded only after the user starts AI removal. The manual mode remained local-only in the tested interaction (four requests, zero third-party).

PixelForge local recovery, PNG export and editable `.pfs` export passed again; both export steps generated zero network requests. The Salary Calculator synthetic arithmetic/reset passed with zero interaction requests. All three apps returned HTTP 200 with zero page errors and zero console errors.

The report artifact is `linked-app-clean-profile-runtime-audit` (ID `16887219067`). This is bounded evidence for the synthetic test path, not a segmentation-quality benchmark or a complete privacy certification.


### Runtime audit report sanitization and preview credential verification — 16 December 2026

The homepage runtime audit now redacts recognized GitHub/GitLab/Slack/npm/AWS-style token formats, JWTs, UUIDs and high-entropy opaque path segments before writing request destinations into evidence reports. Query values and fragments remain discarded; query parameter names, origins and ordinary route/file segments remain available. The sanitizer change merged in [PR #181](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/181) at commit `0bc4849d18fe0537133e090a9a4e0c84386e1384`; its verification [#49693100919](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49693100919) passed. This reduces accidental disclosure risk in audit artifacts but does not guarantee detection of every secret format. Treat reports as potentially sensitive.

The scheduled preview-capture workflow was exercised after its credential-scope fix: [run #49693075774](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49693075774) completed live screenshot capture, responsive image regeneration, the trusted preview commit and GitHub Pages deployment. Checkout credentials were not persisted. This verifies the restricted write token remained available to the trusted publishing step.

The merged runtime-audit sanitizer also triggered a fresh clean-profile run, [#49693358573](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49693358573). Its unit-test and setup steps passed; the live interaction capture was still running when this record was prepared. Do not treat that runtime run as complete until its final conclusion and uploaded report are reviewed.

**Remaining privacy limits:** the runtime audit is a bounded synthetic workflow observation, not exhaustive source/dependency analysis or a privacy certification. Manual review of report artifacts, broader app workflows, retention/deletion behaviour and unexpected request destinations remains necessary.


## Runtime audit report reviewed — 26 December 2026

The existing [clean-profile runtime audit run #21](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49559253226) was reviewed from its retained artifact `linked-app-clean-profile-runtime-audit` (artifact ID `16887219067`). The generated report is dated 15 December 2026 and uses synthetic image/document/pay amounts in fresh browser contexts.

Observed interactive results:

- **PixelForge Studio:** local 64×64 synthetic document creation, autosave, reload and restore passed; the restored title and dimensions matched. PNG and editable `.pfs` exports passed format/dimension/layer checks. The report records 17 same-origin recovery requests and zero export requests; no third-party requests or request bodies were observed in those scenarios.
- **PixelCutout manual mode:** synthetic 64×64 PNG removal passed with four requests, zero third-party requests and no request bodies.
- **PixelCutout AI mode:** the synthetic 64×64 output decoded successfully. Twelve third-party GET requests were observed for approved Hugging Face model assets and ONNX Runtime WASM assets (10 model/CDN asset requests and two ONNX Runtime requests in the report). No request bodies were observed, and no model-host requests were observed during initial page load; the model/runtime was loaded after the AI action.
- **Salary Calculator:** synthetic values (₹56,000 basic + ₹12,000 allowances − ₹8,000 deductions) produced ₹60,000 net; Clear reset the inputs. The interaction recorded zero requests, third-party requests or request bodies.

All three live navigations returned HTTP 200, with zero page errors and zero console errors in that run. The storage inventory recorded names only: PixelForge had an IndexedDB database and Cache Storage/service-worker entries; PixelCutout had Cache Storage/service-worker entries; the Salary Calculator had no browser storage entries in the observed context. The audit did not capture values, request bodies, cookies, authorization headers or page text.

**Interpretation:** this is useful bounded evidence for those synthetic paths, not an exhaustive privacy certification. The 12 AI-mode third-party requests are expected model/runtime asset downloads in the observed path, not evidence that user images were uploaded. The tool intentionally does not retain payload contents. The report did not independently verify data retention after browser shutdown or every secondary route.

### Runtime audit source-revision traceability — 26 December 2026

The runtime runner now records each linked application's public source repository and the latest default-branch commit SHA observed through the GitHub API at audit time. This gives each report a traceable source context. It **does not prove that the live deployment is built from that exact commit**; deployments must still be independently matched to their source revisions before making build-specific claims.

The clean-profile runtime workflow was triggered by the source-revision traceability change and has now completed on 26 December. Its artifact and source HEAD observations are recorded in the following section; the source SHAs are context only, not proof of the live deployments' exact build revisions.


## Fresh clean-profile runtime audit — 26 December 2026

The traceability-enabled [runtime audit #51915537071](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51915537071) completed successfully against the live destinations. Its retained artifact is [linked-app-clean-profile-runtime-audit, ID 17899019760](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51915537071/artifacts). The matching current source-pattern scan [#51915537143](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51915537143) also completed successfully and retained artifact ID 17899725346.

### Source revisions observed (not deployment attestations)

| Application | Public default-branch HEAD observed | Observation |
|---|---|---|
| PixelForge Studio | `d101ed705edfa0bd96d28011fac71c61b82d1707` | 26 Dec 2026 |
| PixelCutout | `feaa7aa4558457498e1a9e3905a5fba697982dd6` | 26 Dec 2026 |
| Sikkim Government Salary Calculator | `2bd719b711678d8a0f00ab51816888c74077bcb9` | 26 Dec 2026 |

The audit runner fetches the latest public repository HEAD and records the SHA and timestamp. These SHA values provide source context only; the live deployment was not independently attested to those exact commits. Keep this distinction in any feature or privacy claim.

### Observed live scenarios

All three live navigations returned HTTP 200; the report recorded zero page errors and zero console errors.

- **PixelForge Studio:** synthetic 64×64 document creation, local autosave, reload, recovery, PNG export and editable `.pfs` export all passed. The recovery flow used 17 requests, all same-origin; exports made zero requests. No third-party requests or request bodies were observed in these interactions. Storage inventory recorded names only: IndexedDB `pixelforge-studio-local`, Cache Storage `pixelforge-1797359874370` and a service-worker registration.
- **PixelCutout:** synthetic 64×64 manual removal and AI inference both passed; the AI result decoded at 64×64. Manual mode used four same-origin requests. AI mode used 17 requests, including 12 third-party GETs: 10 Hugging Face model/CDN assets and two jsDelivr ONNX Runtime WASM assets. No request bodies or unexpected third-party origins were observed; no model-host requests occurred during initial page load. Storage inventory recorded Cache Storage names and a service-worker scope only.
- **Salary Calculator:** synthetic values (₹56,000 basic + ₹12,000 allowances − ₹8,000 deductions) produced ₹60,000 net, then Clear reset the inputs. The interaction made zero requests, third-party requests or request bodies. No browser storage names or cookies were observed in this clean context.

The report records request metadata and body presence/byte length only. It does not store request bodies, storage values, cookie values, authorization headers or page text. The 12 PixelCutout third-party requests were expected model/runtime asset retrievals in the tested AI path; they are not evidence of image upload. The audit does not prove that every route or deployment behaves identically, and it does not inspect storage retention after browser shutdown or every deletion workflow.

### Remaining privacy and product-validation work

- Expand coverage to secondary routes/tools, failure cases, explicit deletion/retention and restore behaviour, and a fuller dependency/runtime inventory.
- Independently attest deployed revisions before attributing a live observation to an exact source SHA.
- Complete the Salary Calculator's independent second review of all 794 matrix cells, official source mapping, effective dates and employee applicability.
- Review PixelCutout segmentation quality with varied images; this runtime audit checks that a synthetic result is produced, not its visual quality.
- Preserve the separate PDF Utils real-file/network and Gazette Desk archive/security reviews.
- **Physical Android/iOS and manual screen-reader testing is deferred to a future phase at the project owner's request.** It remains Not tested and is not a current implementation gate.


## Explicit PixelForge recovery deletion verified — 26 December 2026

The expanded clean-profile runtime audit [#51917610036](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917610036) passed on homepage commit `538159843ad5602f8391d0595c593245709b0728`. Its retained artifact is [linked-app-clean-profile-runtime-audit, ID 17900605188](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917610036/artifacts).

The new PixelForge scenario uses a synthetic 64×64 document and exercises the app's explicit **Manage local recovery → Clear saved recovery** flow:

- Before clearing, the audit observed a latest autosave and **two** retained recovery copies.
- The app displayed its confirmation dialog; the audit explicitly accepted it.
- After clearing, the panel showed no latest autosave and **zero** retained recovery copies.
- The same synthetic 64×64 canvas remained open with its original title and dimensions.
- The Cache Storage name list was unchanged before/after (`pixelforge-1797359874370`).
- The clear operation generated **zero network requests**, zero third-party requests and zero requests with bodies.
- PNG and editable `.pfs` export were then repeated successfully after the deletion scenario; both generated zero requests.

This verifies the tested deletion action's stated boundary in the current live application: saved recovery copies were cleared while the in-memory canvas and offline app cache remained. It does not establish deletion from every browser storage surface, behaviour after browser shutdown, backup/restore on other devices, retention in every app route, or the exact source revision deployed at the live URL. The source HEAD in the report remains context only, not deployment attestation.

The same run again passed the PixelCutout manual/AI synthetic paths and Salary Calculator arithmetic/reset. PixelCutout AI continued to fetch the approved model/runtime assets after the AI action; this remains disclosed above and is not classified as zero external traffic.

### Evidence and remaining boundaries

- Runtime audit: [#51917610036](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917610036), artifact ID 17900605188.
- Main verification: [#51917610022](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917610022).
- GitHub Pages deployment: [#51917609997](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917609997).
- Post-deployment six-profile responsive/axe/keyboard/reduced-motion QA: [#51917691394](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917691394) — 12 scans, zero WCAG A/AA violations.
- Lighthouse: [#51917691405](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917691405) — 95 Performance, 100 Accessibility, 100 Best Practices, 100 SEO.
- Homepage/linked-app availability monitor: [#51917691436](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917691436) — both jobs passed.
- Fresh project-preview capture/optimization: [#51917691427](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917691427) — success; capture asset commit `3db9ae9a201f0561ef6bae5b6e37dda32e722456` subsequently deployed in [#51917921426](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51917921426).

Physical Android/iOS and manual screen-reader testing remains **deferred to a future phase** at the project owner's request and remains Not tested. Other open product-validation work is unchanged: broader linked-app routes/error paths and storage retention, independent Salary Calculator matrix/rule review, PixelCutout representative visual-quality review, PDF Utils real-file/network review and Gazette Desk archive/security review.


## Expanded clean-profile inventory — 26 December 2026

The homepage-owned runtime audit has been extended from three sensitive applications to all eight featured applications. Every target now gets a fresh browser context, an initial-page request/response inventory, page/console error counters and a names-only browser-storage inventory. The extension also follows seven observed public GuitarLab routes (`/learn`, `/practice`, `/tools`, `/skills`, `/repertoire`, `/onboarding`, `/settings/data`) and three publicly linked PDF Utils routes (`/pdf-utils/advanced`, `/pdf-utils/protect-pdf`, `/pdf-utils/unlock-pdf`).

The deeper synthetic workflows remain unchanged and limited to PixelForge recovery/restore, explicit saved-recovery deletion and exports; PixelCutout manual and AI processing; and Salary Calculator arithmetic/reset. MeshSpace, GuitarLab, ForgeKit, PDF Utils and Gazette Desk receive route/load/storage observation only in this iteration. A successful route response does not establish a route's complete functional correctness, uploaded-file handling, PDF fidelity, archive completeness, educational accuracy, or privacy for every interaction.

This change is homepage-owned only. All linked application repositories remain read-only. The expanded audit will run from the homepage main-branch push workflow; inspect its retained report before treating any new observations as evidence. No deployment-to-source attestation is implied by separately observed repository HEADs.


## Corrected eight-app clean-profile runtime results — 26 December 2026

The expanded audit completed successfully on homepage main commit `72439811094e3be7963d6b4ae9ad82262fc334c1`.

- Runtime workflow [#51976188573](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51976188573) passed; retained evidence artifact [linked-app-clean-profile-runtime-audit, ID 17923365640](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51976188573/artifacts).
- Homepage verification [#51976188582](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51976188582), GitHub Pages deployment [#51976188524](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51976188524), and linked-app source scan [#51976188701](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51976188701) passed.
- Post-deployment responsive browser QA [#51976296280](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51976296280), Lighthouse [#51976296384](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51976296384), preview capture/optimization [#51976296297](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51976296297), and homepage/linked-site monitor [#51976296288](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51976296288) passed.

| Application | Observed repository HEAD | Home page | Page errors | Console errors | Additional route result |
|---|---|---:|---:|---:|---|
| PixelForge Studio | `d101ed705edfa0bd96d28011fac71c61b82d1707` | 200 | 0 | 0 | — |
| MeshSpace | `9a3e86251e31f75f500b7b64f30e990c10fc72e9` | 200 | 0 | 0 | — |
| Salary Calculator | `2bd719b711678d8a0f00ab51816888c74077bcb9` | 200 | 0 | 0 | — |
| PixelCutout | `feaa7aa4558457498e1a9e3905a5fba697982dd6` | 200 | 0 | 0 | — |
| GuitarLab | `c6d69797133ca49c9dad6ceb30376968e9668c00` | 200 | 0 | 0 | 7 of 7 routes returned 200 |
| ForgeKit | `beeefcb3349506c6de33624fb88b0365042e92c38bf9c0edbfc7a95c51963e89` | 200 | 0 | 0 | — |
| PDF Utils | `7e0c3c1e5b8f6a0721d011d1cc612387bb7aa61c` | 200 | 0 | 0 | 3 of 3 base-path routes returned 200 |
| Gazette Desk | `a2bb87f6f8e9bf74acb7d55c4a2db3f3caf0aede` | 200 | 0 | 1 | — |

The observed request totals were PixelForge 55, MeshSpace 58, Salary Calculator 13, PixelCutout 51, GuitarLab 266, ForgeKit 16, PDF Utils 88 and Gazette Desk 15. All requests in the captured report had no request body; all fresh profiles reported no cookie names. No application other than PixelCutout made third-party requests in this run. PixelCutout's AI workflow made 12 expected asset/runtime requests: model assets from Hugging Face and `us.aws.cdn.hf.co`, plus ONNX Runtime assets from `cdn.jsdelivr.net`. The manual PixelCutout workflow made no third-party requests. No unexpected third-party destinations were observed.

The tested synthetic scenarios passed:
- PixelForge local autosave/reload/restore, explicit saved-recovery deletion while preserving the open canvas and offline cache, and PNG plus editable-project export.
- PixelCutout manual colour removal and AI background removal with a synthetic 64×64 PNG; the resulting image was verified.
- Salary Calculator synthetic arithmetic and clear-input workflow.

Names-only browser storage inventories were observed: PixelForge and GuitarLab used local IndexedDB plus Cache Storage/service workers; MeshSpace used its local model-library IndexedDB plus Cache Storage/service worker; PixelCutout used Cache Storage/service worker; ForgeKit exposed a reader-preferences localStorage key; PDF Utils exposed SvelteKit sessionStorage keys; Gazette Desk exposed saved-item/theme localStorage keys. Salary Calculator had no browser storage names in this fresh-profile run. Values were not read or retained.

**Route correction history:** the first expanded report (run [#51975556622](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51975556622), artifact ID 17923145460) incorrectly resolved PDF Utils secondary paths from the domain root and returned 404. PR [#244](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/244) corrected the harness to preserve `/pdf-utils/`, added regression coverage, and allowed GitHub's 64-character SHA-256 commit identifiers. This corrected run confirms all three PDF Utils routes returned 200 and records ForgeKit's 64-character source identifier as observed.

**Limits:** these source HEADs are repository context at observation time, not exact live-deployment attestations. Only PixelForge, PixelCutout and Salary Calculator received deeper synthetic interactions. MeshSpace model import/export, PDF Utils real-file fidelity and operation-specific network behaviour, Gazette Desk archive completeness/provenance/backup/security, and GuitarLab curriculum/teaching accuracy remain unverified. Gazette Desk's single console error was counted but its message was not retained, so it remains an unresolved diagnostic item. A passing runtime workflow is not a privacy certification.


## Expanded linked-app runtime evidence — 26 December 2026 (PDF Utils local text export)

The homepage-owned clean-profile audit [#51984816729](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51984816729) passed on homepage audit/code commit `e040568874bafd0e3f42a3aecec01f801ef39486`; artifact ID `17926049703`. A generated one-page PDF (not a real or user document) was used for one production PDF Utils text-export workflow.

| Application | Observed repository HEAD | Home HTTP | Page errors | Console errors | Requests | Third-party requests |
|---|---|---:|---:|---:|---:|---:|
| PixelForge Studio | `d101ed705edfa0bd96d28011fac71c61b82d1707` | 200 | 0 | 0 | 55 | 0 |
| MeshSpace | `9a3e86251e31f75f500b7b64f30e990c10fc72e9` | 200 | 0 | 0 | 58 | 0 |
| Salary Calculator | `2bd719b711678d8a0f00ab51816888c74077bcb9` | 200 | 0 | 0 | 13 | 0 |
| PixelCutout | `feaa7aa4558457498e1a9e3905a5fba697982dd6` | 200 | 0 | 0 | 51 | 12 expected AI assets |
| GuitarLab | `c6d69797133ca49c9dad6ceb30376968e9668c00` | 200 | 0 | 0 | 266 | 0 |
| ForgeKit | `beeefcb3349506c6de33624fb88b0365042e92c38bf9c0edbfc7a95c51963e89` | 200 | 0 | 0 | 16 | 0 |
| PDF Utils | `7e0c3c1e5b8f6a0721d011d1cc612387bb7aa61c` | 200 | 0 | 0 | 97 | 0 |
| Gazette Desk | `a2bb87f6f8e9bf74acb7d55c4a2db3f3caf0aede` | 200 | 0 | 1 | 15 | 0 |

The PDF Utils scenario passed the generated fixture, extracted-text preview and downloaded TXT checks. Its interaction used 9 requests, all same-origin, with zero requests carrying bodies. The three sampled secondary routes `/pdf-utils/advanced`, `/pdf-utils/protect-pdf` and `/pdf-utils/unlock-pdf` each returned HTTP 200 with zero third-party requests and zero requests carrying bodies. This is a single representative workflow, not coverage of every PDF tool or real-world file-fidelity acceptance.

The same run re-passed PixelForge local autosave/reload/restore, explicit recovery deletion and PNG/editable-project exports; PixelCutout manual colour removal and AI inference; and Salary Calculator arithmetic/reset. PixelCutout's 12 third-party requests were limited to Hugging Face model assets and jsDelivr ONNX Runtime assets; no unexpected third-party origin and no request body was observed. All eight home pages returned HTTP 200 with zero uncaught page errors. Repository HEADs are traceability context only and are not attestations of exact deployed app revisions.

**Gazette Desk remains an open CSP finding:** one console error reports that the root inline script is blocked by `script-src`; the page still returned HTTP 200 with zero uncaught page errors. Source review identified its early theme bootstrap in `src/app.html`. The app owner should move it to an early same-origin external script or authorize its exact stable hash/nonce. Broad `unsafe-inline` is not recommended. No linked application repository was edited.

**Limits / remaining evidence:** PDF Utils real-world files, broader operation-specific uploads/exports and independent desktop-reader results remain unverified. Gazette Desk archive completeness, provenance, backup/security and CSP remediation remain open. MeshSpace model import/export, GuitarLab curriculum accuracy, PixelCutout representative image quality, Salary Calculator independent formula/effective-date/applicability, and exact deployed-app revision attestation remain open. Physical Android/iOS and manual screen-reader checks remain deferred and **Not tested**. Request metadata and names-only storage inventories are bounded observations, not a complete privacy certification.


## MeshSpace synthetic personal-library and viewport-export runtime evidence — 26 December 2026

The homepage-owned clean-profile runtime audit [#51987272513](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51987272513) passed on homepage code/audit SHA `cb634de51549fc5b2b1f0bc0e6fc5cdaf9cf0ee5`; artifact ID `17927806084`.

| Observation | Result |
|---|---|
| MeshSpace home page | HTTP 200; zero page errors; zero console errors |
| Initial-load requests | 58; zero third-party requests |
| Synthetic private GLB import | Passed; generated three-vertex GLB 2.0 fixture only |
| Device-local IndexedDB save and reopen | Passed |
| Offline reopen of saved model | Passed with browser network disabled |
| Viewport image export | Passed; 15,816-byte PNG with valid signature and app success notice |
| Explicit local-library removal | Passed; no saved model remained in the visible library |
| Requests during full synthetic interaction | 0 total; 0 third-party; 0 with bodies; 0 POST/PUT/PATCH mutations |
| Storage inventory | IndexedDB database name `meshspace-library`; keys/values are not recorded |

The observed source HEAD was `9a3e86251e31f75f500b7b64f30e990c10fc72e9` for traceability only; it is not an attestation of the exact deployed application revision. The test verifies a single generated GLB workflow and one rendered viewport PNG. It does not prove compatibility with every real GLB/GLTF/OBJ/STL file, large-model resource safety, or 3D mesh-file export. The UI's Export image action is a viewport PNG snapshot, not an exported model.

### GuitarLab source-consistency observation (read-only)

At GuitarLab source HEAD `c6d69797133ca49c9dad6ceb30376968e9668c00`, the active manifest `content/curriculum/release.json` and `docs/CURRICULUM_DOCUMENTATION_INDEX.md` both name `curriculum-v1.0.19`; `docs/CURRICULUM.md` still names `curriculum-v1.0.13` in its opening paragraph. This is a documentation discrepancy for the linked repository owner to reconcile. No GuitarLab source was changed. Its tracker describes 152 authored lessons, 608 exercises, 393 mappings and 35 skills, while qualified musical/pedagogical/playability/ergonomic/accessibility review and mapping/prerequisite/assessment-profile decisions remain open. Structural validation does not establish musical correctness.

**Scope:** this is bounded synthetic runtime evidence, not complete privacy certification, multi-format model acceptance or physical-device testing. Physical Android/iOS and manual screen-reader testing remain deferred / **Not tested**.
