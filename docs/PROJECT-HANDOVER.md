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
