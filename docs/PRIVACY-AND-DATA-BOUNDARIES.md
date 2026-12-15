# Privacy and data boundaries

**Scope:** This document describes the homepage repository and its evidence boundaries. It is not a privacy certification of linked applications.

## Homepage data model

The homepage is statically generated. Project catalogue content is committed to this repository and compiled into the published files. The site does not need a homepage application server or database to render its public pages.

Some browser features may retain user preferences or drafts locally. The Personal Space editor saves drafts in the current browser and can export JSON. Publishing a draft is a separate, explicit GitHub Actions workflow that validates supported fields and opens a pull request; it does not deploy directly. Users should review exported configuration before sharing or publishing it.

The homepage's browser resource checks and local asset hosting describe the homepage's own initial page load. They do not follow links into linked applications or inspect those applications' network traffic.

## Linked applications are separate trust boundaries

A link from this site is a navigation to an independently built and operated application. The homepage does not control its runtime, dependencies, storage, outbound requests, hosting, or retention policy.

The existing [Project Privacy Review](./PROJECT-PRIVACY-REVIEW.md) records documentation and targeted source-level observations for PixelForge Studio, PixelCutout and the Salary Calculator. It explicitly lists missing clean-profile browser traces, exhaustive dependency review and runtime storage verification. The recurring linked-app workflow is a source-pattern scanner; it does not execute applications or observe requests and payloads.

Important distinctions already documented:

- PixelForge Studio source uses IndexedDB for autosave/recovery. Runtime deletion/reload and full request tracing remain unverified.
- PixelCutout's AI path downloads model/runtime assets from external model hosts. Source review distinguishes those downloads from image processing, but a clean-profile request trace is still required before making an absolute no-upload claim.
- Salary Calculator source review identifies selected localStorage records. It is not an exhaustive inventory of every route or dependency; payroll data on a shared device remains sensitive.
- PDF Utils operation-level network traces and independent-reader fidelity checks remain outstanding.
- Gazette Desk is an independent research preview, not an official government service. Archive reconciliation, fingerprint coverage, backup/restore, independent security review, monitoring ownership and manual browser/accessibility checks remain open.
- StillLex is private/non-production; WatchMovie is documentation-stage. Neither should be presented as a live public application.

## Evidence vocabulary

Use precise labels in public copy and review notes:

- **Documentation claim:** stated in a repository README or project documentation.
- **Source-reviewed:** specific source files or a bounded source scan were inspected; this does not prove runtime behaviour.
- **Browser-observed:** a named route or workflow was observed in a browser at a stated date/commit; this does not imply exhaustive coverage.
- **Runtime network/storage verified:** clean-profile request and browser-storage evidence was captured for stated workflows and exact app commits.
- **Certified/complete:** avoid this language unless a formal, scoped independent assessment actually supports it.

A passing homepage build, static source scan, URL check, screenshot, or Lighthouse run must not be described as proof of linked-app privacy, security, data locality, formula correctness, archive completeness, or feature completeness.

## Minimum evidence for a linked-app privacy claim

Before making a strong claim, record:

1. Exact repository and application commit SHA.
2. Browser, version, operating system and audit date.
3. Clean-profile setup and tested route/workflow.
4. Network request list, methods, destinations and relevant payload inspection; explicitly verify whether user files or sensitive records are transmitted.
5. Storage inventory covering localStorage, sessionStorage, IndexedDB, Cache Storage, cookies and service-worker state as applicable.
6. Retention, export, deletion and restore behaviour exercised in the browser.
7. Third-party scripts, dependencies, model downloads, telemetry and error-reporting services.
8. Findings, limitations, reviewer and follow-up action.

Do not include real user images, payroll records, credentials or private records in audit artifacts. Redact identifiers and payloads; use synthetic test data.

## Reporting and response

Report homepage-repository security issues using [SECURITY.md](../SECURITY.md). Issues in linked applications belong in their respective repositories. Never put secrets or personal records in a public issue.
