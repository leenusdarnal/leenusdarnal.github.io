# Homepage engineering blueprint and phased implementation plan

**Date:** 14 December 2026  
**Repository:** `leenusdarnal/leenusdarnal.github.io`  
**Baseline branch:** `main`  
**Baseline commit inspected:** `2c0df36d939c13fce87ceb73c396292abe2028e0`  
**Production target:** GitHub Pages — https://leenusdarnal.github.io/  

## 1. Outcome

Maintain a fast, dependable personal homepage that works first as a practical tools directory and second as a maker's notebook. A visitor should be able to:

1. Understand what the site offers without reading a long introduction.
2. Open a relevant, accurately labelled application or project.
3. Tell a live application from a preview, source-only experiment or documentation-only project.
4. Understand important limits, privacy caveats and the next useful action.
5. Inspect project notes and source code when they want technical detail.

The homepage should continue serving tool users and technically curious visitors. It is not being repositioned as a résumé, an admin dashboard or a directory of every connected repository.

## 2. Scope and boundaries

### In scope

- This repository only: homepage, project case-study routes, catalogue/configuration, static assets, documentation and the GitHub Actions workflows that validate or publish this site.
- Correctness of project names, descriptions, availability labels, live/source links and preview assets shown by this homepage.
- Small improvements to homepage information hierarchy, responsive behaviour, accessibility, performance and maintainability when supported by evidence.
- Homepage-specific monitoring and screenshot automation, including how failures in external project sites are reported.

### Out of scope

- Building a cross-project dashboard or a new backend, database, authentication system, analytics pipeline or content-management service.
- Moving this site to Vercel or adding a second production host. GitHub Pages remains the only production target.
- Replacing SvelteKit, Svelte 5, Tailwind CSS 4 or the current static-first architecture.
- Rewriting working components or reorganising the whole repository for aesthetic reasons.
- Making stronger privacy, security, compatibility or availability claims without evidence from the relevant application and tested commit.

## 3. Product requirements

| ID | Requirement | Acceptance intent |
| --- | --- | --- |
| HP-01 | Task-first first screen | Visitors can identify the site's purpose and reach a useful project without scanning a long biography. |
| HP-02 | Honest project status | Live, preview, source-only and documentation-only states are distinguishable; no dead or guessed destination is presented as live. |
| HP-03 | Progressive detail | Cards remain scannable; implementation notes, constraints, privacy notes and FAQs are available on the project page. |
| HP-04 | Consistent project facts | Homepage cards and prerendered case studies use the same source of truth for names, descriptions, stacks and links. |
| HP-05 | Responsive and accessible use | Core journeys work with keyboard, touch, zoom/reflow and supported viewport sizes; WCAG 2.2 AA is the target. |
| HP-06 | Static-first delivery | Public pages and project notes are prerendered and published as static assets on GitHub Pages. |
| HP-07 | Evidence-based trust | Privacy, offline, performance and compatibility statements identify known limits and do not overstate verification. |
| HP-08 | Maintainable release process | A clean install, type check, build, generated-site tests, link checks and relevant browser checks run before release. |

## 4. Experience and design direction

Preserve the already approved design decisions and the 22 November Refactoring UI pass:

- Hybrid practical-tools hub and personal project notebook.
- Slate-and-emerald palette, Inter and Fira Code, typography-led identity and no portrait/avatar.
- Existing light/dark theme behaviour and accessible mobile navigation.
- Filter-free primary project discovery.
- Featured applications first, with source-only experiments and deeper engineering detail available without competing with the primary actions.
- Clear primary actions: open the project, inspect its source, or read its project notes.
- Restrained borders, elevation and motion; respect reduced-motion preferences.
- No generic dashboard chrome, unnecessary card grids, decorative metrics or invented status badges.

The 13 December homepage hierarchy redesign is the visual baseline. Do not begin another visual redesign until a focused audit identifies a visitor problem and a testable improvement.

## 5. Existing architecture to preserve

The inspected `main` branch is a static SvelteKit site using Svelte 5, Tailwind CSS 4, the SvelteKit static adapter and Node's built-in test runner.

| Concern | Current implementation | Direction |
| --- | --- | --- |
| Homepage | `src/routes/+page.svelte` | Keep as the composition root; extract only when a real reuse or testability need appears. |
| Project data | `src/lib/projects.ts` | Continue as the shared source for project cards and prerendered case studies. |
| Site identity/content | `src/lib/personal-space.config.ts` | Keep centralised; do not duplicate editable copy across components. |
| Project detail routes | `src/routes/projects/[slug]/+page.js` and `+page.svelte` | Preserve prerendered slug generation from the shared catalogue. |
| Reusable UI | `src/lib/*.svelte` | Extend existing components before introducing parallel abstractions. |
| Source-only experiments | `src/lib/ArchitectureExperiments.svelte` | Keep their status distinct; do not imply a live application. |
| Preview delivery | `ProjectPreviewImage.svelte`, `static/images/project-previews/` and capture/optimization scripts | Keep authentic screenshots, same-origin delivery, responsive AVIF/WebP and original fallbacks. |
| Publishing | `.github/workflows/deploy.yml` | GitHub Pages only. Preserve least-privilege workflow permissions and pinned actions. |
| Quality | `tests/*.test.js`, `scripts/check-*.mjs` and quality workflows | Repair stale assertions and keep evidence tied to the deployed commit. |

Do not move files into a new directory structure merely to match a proposed architecture. The existing repository is small enough that the current layout remains understandable.

## 6. Current implementation inventory

The baseline inspected on 13 December 2026 contained five project records (before the subsequent ForgeKit catalogue addition):

- PixelForge Studio
- Sikkim Government Salary Calculator
- PixelCutout
- GuitarLab

The homepage also has a separate source/architecture experiments section. The inspected tree already includes:

- Project cards, dedicated project notes, quick-start guidance and project actions.
- A before/after image comparison, developer tools, command palette and Personal Space configurator.
- Theme persistence, responsive navigation, FAQ and dated recent-improvements content.
- Person/Website structured data, per-project SoftwareApplication JSON-LD, canonical metadata, Open Graph/Twitter assets, sitemap, robots, RSS and custom 404 handling.
- Self-hosted fonts, authentic app previews, responsive image variants and a same-origin image/resource guard.
- Build/type checks, dependency audit, generated-site smoke tests, static-link checks, responsive Playwright, axe-core/keyboard checks, Lighthouse, preview capture, privacy source scan and scheduled site monitoring.

These capabilities are existing work. Implementation slices must modify or extend them, not recreate them.

## 6A. New-project review — 14 December 2026

The owner-visible repository inventory was checked against the five homepage catalogue entries and the current source/architecture experiments. Repositories created or actively developed after the 24 November homepage checkpoint were inspected by repository metadata, README, recent commits and live destination where available.

| Project | Repository / last observed update | Evidence from source and live destination | Homepage disposition |
| --- | --- | --- | --- |
| **MeshSpace** | [MeshSpace](https://github.com/leenusdarnal/MeshSpace) · created 12 Dec; pushed 14 Dec | SvelteKit 3, Svelte 5, TypeScript, Tailwind 4 and Three.js. README documents model viewing/import, orbit/zoom, measurements, clipping, PNG export, local IndexedDB library, PWA/offline shell and format limitations. The [GitHub Pages app](https://leenusdarnal.github.io/MeshSpace/) returned the expected live viewer shell on 14 Dec. | **Add as a featured live project in Phase 1.** Strongest new candidate; validate the full interaction in a real browser before claiming every README capability. Keep its device-local storage and format caveats visible in project notes. |
| **PDF Utils** | [pdf-utils](https://github.com/leenusdarnal/pdf-utils) · created 25 Nov; pushed 12 Dec | The deployed [GitHub Pages workspace](https://leenusdarnal.github.io/pdf-utils/) was inspected on 15 Dec. The viewer is labelled “MVP in progress”; real empty-state workspaces were verified for merge, split, PDF/image conversion, compression, text extraction, English OCR, compare, repair, protect, unlock and advanced tools. Annotate is explicitly marked Planned. The repository release checklist still says NOT READY FOR FINAL SIGN-OFF. | **Add as an early-access catalogue entry with conservative claims.** Link the deployed workspace and repository, disclose local-file prerequisites and the incomplete release gates, and do not advertise annotation or secure redaction as available. Operation-level network traces and independent-reader fidelity checks remain pending. |
| **Gazette Desk** | [sikkim-gazette-research-desk](https://github.com/leenusdarnal/sikkim-gazette-research-desk) · created 1 Dec; pushed 12 Dec | SvelteKit research interface; live [Gazette Desk](https://gazette-desk.vercel.app/) returned its search landing page. README describes live official-portal search, metadata archive, stable detail pages, source PDF reader and bounded OCR. It explicitly says it is not an official government site and that completeness, fingerprint coverage, backup/restore, access decision and other release gates remain open. | **Add as a clearly labelled research preview in Phase 1**, subject to confirming the intended public access decision and live search/archive behaviour. Preserve independent/non-government disclaimer and official-PDF source attribution. |
| **StillLex** | [StillLex](https://github.com/leenusdarnal/stilllex) · created 1 Dec; pushed 1 Dec | Private-team legal/regulatory knowledge product. README reports application shell, D1 schema/FTS, source register, document catalogue, audit/history and authorization work, but Access still needs enabling/configuration, no production deployment exists and no official legal source documents have been imported. | **Do not add as a live project.** Optionally add to the source-only workshop section in Phase 1, clearly marked private-team / source-only / pre-deployment. Do not imply legal corpus completeness or production security readiness. |
| **WatchMovie** | [WatchMovie](https://github.com/leenusdarnal/WatchMovie) · created 30 Nov; pushed 9 Dec | README says documentation and architecture stage; initial implementation plan only. No deployed application or runtime is claimed. Scope is authorized media sources; it explicitly excludes DRM/subscription bypass. | **Documentation-only, defer from featured projects.** It can be listed in the workshop only if the owner wants early concepts displayed; label as specification-stage and avoid suggesting a working streaming service. |
| **ForgeKit** | [ForgeKit](https://github.com/leenusdarnal/ForgeKit) · guide-first methodology repository | README and documentation describe a language-agnostic project-starting guide, five reusable agent skills, quality gates, cross-agent guidance and copy-ready templates. It is not an application scaffold or a hosted software product. The SvelteKit documentation website is deployed on GitHub Pages at [ForgeKit Documentation](https://leenusdarnal.github.io/ForgeKit/). The canonical Markdown remains the source of truth; the website is its searchable presentation layer. The deployment guide documents automatic publishing for qualifying pushes to `main`, plus manual workflow dispatch. | **Add to the homepage catalogue as a documentation/engineering guide**, with the deployed GitHub Pages documentation site as its primary destination and the repository as its source. Label the action “Read Guide”, not “Launch App”. Do not imply that ForgeKit generates application code. |
| **Salary Calculator repository rename** | [sikkim-govt-salary-calculator-](https://github.com/leenusdarnal/sikkim-govt-salary-calculator-) · created 27 Nov; pushed 28 Nov | Existing homepage entry, not a new product. Its [GitHub Pages preview](https://leenusdarnal.github.io/sikkim-govt-salary-calculator-/) was fetched successfully on 14 Dec; the old Vercel URL returns 404. | **Correct existing links in Phase 0.** Keep the independent-preview / non-official salary-calculation caveat. |

### New-project ordering

1. MeshSpace — strongest candidate for a new featured live application.
2. Gazette Desk — strong candidate for a clearly labelled research preview after public-access and archive caveats are reflected.
3. PDF Utils — live destination exists, but the deployed page and README disagree on implementation maturity; reconcile before feature claims.
4. StillLex — optional source-only/private-team entry, not a live app.
5. WatchMovie — optional documentation-only concept; not a featured application.
6. ForgeKit — include as a documentation/engineering guide with a repository-first destination; it is not a live application.

The repository list also contains older projects (for example Breadit, Chirp, ROFC, travel and earlier learning/code repositories). Their age or homepage metadata alone does not make them current projects. Do not bulk-import every owned repository into the homepage; the homepage is a curated project experience, not a GitHub repository mirror.



## 7. Baseline audit and evidence

### Repository baseline

- Inspected `main` at `2c0df36d939c13fce87ceb73c396292abe2028e0` (13 December 2026).
- The push-triggered SvelteKit verification and GitHub Pages deployment both completed successfully for this commit.
- Lighthouse completed successfully for the post-deployment run.
- Three open pull requests were visible during inspection: #106 (Actions setup-node update), #89 (ImgBot image optimization) and #86 (TypeScript 7 major update). Review these independently; do not bundle them into homepage implementation work.

### Known failures to address before further polish

| Evidence | Observed result | Required response |
| --- | --- | --- |
| Responsive browser QA run [#49156170501](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49156170501) | The mobile profile found 5 project cards while the test expected 4. | Derive the expected count from the catalogue or assert the intended visible subset explicitly; do not hard-code a stale count. |
| Preview capture run [#49156170512](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49156170512) | Capture stopped when the Salary Calculator's old Vercel URL returned 404. | Verify the current canonical preview URL; make capture failures isolated and observable so one unavailable app does not prevent all other captures. |
| Site monitor run [#49350490477](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49350490477) | Homepage and four other app endpoints returned 200; the old Salary Calculator Vercel URL returned 404. | Separate homepage availability from external project availability. A third-party demo failure must not be reported as a homepage outage. |

### Salary Calculator link investigation

The homepage currently points to the old source path `leenusdarnal/SIKKIM-GOVERNMENT-SALARY-CALCULATOR` and the old Vercel URL. The old source path returns 404. The installed repository search found the renamed repository `leenusdarnal/sikkim-govt-salary-calculator-`:

- Its default branch is `main`.
- GitHub Pages is enabled.
- Its README identifies `https://leenusdarnal.github.io/sikkim-govt-salary-calculator-/` as its homepage.
- Its latest listed Pages deployment (28 November 2026) succeeded.

The candidate Pages URL was independently fetched on 14 December 2026 and returned the live SvelteKit application content with the expected title and description: `https://leenusdarnal.github.io/sikkim-govt-salary-calculator-/`. The old Vercel URL returned 404. The replacement source repository URL is `https://github.com/leenusdarnal/sikkim-govt-salary-calculator-`. The destination correction is therefore evidence-backed and can be included in Phase 0. Recheck it at implementation time because a successful request is a point-in-time observation, not an availability guarantee.

The replacement repository's README describes the application as an early implementation/preview and explicitly says it is not an official salary calculation. Homepage copy must preserve those caveats; this homepage project does not validate salary rules or implement calculator behaviour.

## 8. Technical and content decisions

1. **Keep the static architecture.** No runtime API is needed to render the homepage, catalogue or case studies.
2. **Keep one project source of truth.** The shared catalogue remains the source for cards and prerendered case-study routes.
3. **Do not over-model status.** First correct the existing links and the separate source-only experiment presentation. Add a typed lifecycle/status field only if a demonstrated homepage requirement cannot be expressed clearly with the current model.
4. **Avoid unverified live status.** A configured URL, successful historical deployment or source README is not equivalent to a current HTTP check.
5. **Treat external project sites as dependencies, not homepage infrastructure.** Their outages should be visible in monitoring and content review without making the homepage's own availability ambiguous.
6. **Preserve authentic visual evidence.** Capture only real interfaces; if a target is unavailable, preserve the last known-good asset and report its age rather than generating a substitute.
7. **Prefer small PRs.** One coherent outcome per slice, with a test and evidence update. Do not combine visual changes, dependency upgrades and monitoring rewrites in one change.

## 9. Phased implementation roadmap

Phases are ordered by dependency and risk, not by visual appeal. Each phase is a reviewable set of bounded slices. Start the next phase only after the previous phase's acceptance criteria are met or its remaining limitation is explicitly recorded.

### Phase 0 — Restore baseline integrity and trust (P0)

**Goal:** Make the existing site, links and quality signals agree with the actual repository state.

Slices:

- **0.1 Project destination correction:** update the Salary Calculator live URL to the verified GitHub Pages preview and its source URL to the renamed repository; update homepage-owned monitor/capture references in the same bounded slice. Recheck the live URL at implementation time.
- **0.2 Responsive regression repair:** replace the hard-coded four-card expectation with a catalogue-derived assertion and keep the five current project routes covered.
- **0.3 Monitoring separation:** report homepage health independently from linked-app health. Keep the homepage check authoritative; report external failures per project with URL, timestamp and status.
- **0.4 Resilient preview capture:** attempt each target independently, preserve last-known-good assets when a target fails, and report which captures were refreshed, skipped or stale. Do not fabricate or silently replace a screenshot.
- **0.5 Release baseline:** confirm the successful Pages deployment corresponds to the reviewed commit; run the complete local/CI gate and verify the homepage and key project routes after deployment.

Acceptance:

- The homepage, project source links and verified live links resolve to the intended destinations.
- The current five catalogue entries and their prerendered routes are tested without stale count assumptions.
- A linked-app 404 is reported as an external project failure, not as a homepage outage.
- A single preview target failure does not prevent independent targets from being checked or erase a last-known-good screenshot.
- Type check, build, static-link checks, generated-site tests and responsive/accessibility workflows pass for the reviewed commit.
- GitHub Pages deployment is verified; no other production host is introduced.

### Phase 1 — Refresh visitor-facing content and navigation (P1)

**Goal:** Ensure the first visit and all visible content reflect the current projects and the recently completed visual hierarchy.

Slices:

- Audit the hero and navigation against HP-01; retain direct access to the most useful projects.
- Update the Recent improvements section from merged, verified work only. Remove stale dates and claims that no longer describe the current site.
- Reconcile README, project catalogue, homepage cards and case-study copy for project names, status, descriptions, feature limits and links. Add MeshSpace as a featured live project; evaluate Gazette Desk as a research preview; reconcile PDF Utils maturity before adding feature claims; decide whether StillLex and WatchMovie belong in the source-only workshop.
- Check the distinction between live apps, previews, source-only experiments and documentation-only work.
- Review mobile navigation and section order using the existing responsive design; change only friction found in testing.

Acceptance:

- A first-time visitor can identify the site's purpose and reach a project in one clear action. MeshSpace is represented as a live featured application; Gazette Desk/PDF Utils are labelled according to verified preview maturity; StillLex/WatchMovie are not represented as live products.
- Every visible project status and claim is supported by a current source or dated verification.
- No duplicate or contradictory project facts appear between the homepage and project detail page.
- Navigation remains keyboard-operable, touch-friendly and understandable at narrow widths.

### Phase 2 — Project intelligence (P1)

**Status:** Completed in the 15 December 2026 catalogue slice.

**Goal:** Make project information easier to maintain and help visitors distinguish project maturity, repository activity and the scope of homepage verification without introducing a heavyweight content system.

Completed implementation:

- The shared `ProjectRecord` schema now requires a controlled lifecycle value, latest repository commit timestamp, commit-snapshot date, last homepage verification date (nullable), verification-scope note and dated source-update record.
- All nine curated projects have an explicit lifecycle: `live-app`, `early-access`, `research-preview` or `guide`.
- All nine records have a latest default-branch commit snapshot checked on 15 December 2026 and a direct commit link with the observed commit summary.
- Verification dates are populated only where the homepage destination was actually inspected. Other entries explicitly show “Not yet verified”; verification notes distinguish page-load/browser checks from runtime privacy, correctness and feature-completeness audits.
- Project detail pages show lifecycle, repository activity, metadata snapshot date, verification date/scope and latest source update.
- Existing `caseStudy.nextSteps` and constraints remain the per-project roadmap mechanism; project-specific next steps are retained only where supported by recorded evidence.
- Added [PROJECT-CATALOGUE-STANDARD.md](./PROJECT-CATALOGUE-STANDARD.md), linked from the README, to define lifecycle semantics, metadata requirements, verification rules, update-history maintenance and release checks.
- Added regression tests for complete metadata across all nine records, valid lifecycle categories, unique slugs, source-update links and project detail presentation.

Acceptance:

- One catalogue entry drives each project's homepage card and detail page.
- Status/link combinations are explicit and tested; early-access, research-preview and guide entries cannot be mistaken for ordinary fully released applications.
- Verification dates and notes state exactly what was checked; unknown checks remain unknown.
- Repository activity is a dated snapshot, not a visitor-time GitHub API call.
- Project-specific next steps and source updates are grounded in actual repository evidence.
- No unnecessary migration, backend or broad component rewrite is introduced.

Maintenance limitation: the latest-commit timestamps are a 15 December 2026 snapshot and must be refreshed during future catalogue reviews. This phase does not certify linked-app runtime privacy, accessibility, legal correctness or operational readiness.

### Phase 3 — Documentation and engineering transparency (P1)

**Goal:** Make the architecture, key decisions, developer workflow, privacy boundaries and maintainer handover understandable and reproducible without changing the homepage experience.

Slices:

- Document the current static SvelteKit architecture and system boundaries.
- Record accepted decisions for static-first SvelteKit, the shared project catalogue and GitHub Pages-only production.
- Document local setup, validation commands, pull-request flow, deployment, rollback and operational workflows.
- Clarify homepage data handling versus independently operated linked applications; preserve the distinction between documentation/source review and runtime evidence.
- Provide a concise project handover, ownership model, release checklist and open quality-gate register.
- Link canonical documents from the README and avoid duplicating ForgeKit methodology or existing quality standards.

Acceptance:

- Documentation matches the inspected repository scripts, routes and workflows.
- Hosting is explicitly GitHub Pages only.
- No linked-app privacy, security, feature completeness or availability claim is upgraded without evidence.
- A maintainer can follow the local validation and release/rollback instructions.
- No homepage visual or runtime behaviour changes are introduced by this phase.

### Phase 4 — Targeted visual and interaction refinement (P2)

**Goal:** Improve demonstrated usability issues while protecting the 13 December redesign.

Slices:

- Review hierarchy, reading measure, card density, image crops and action prominence across desktop and mobile.
- Improve progressive disclosure only where technical detail competes with the primary visitor task.
- Check command palette, developer tools, Personal Space configurator, theme control and project comparison for keyboard/focus/state consistency.
- Refine empty, loading and failure states for optional/lazy-loaded controls.

Acceptance:

- Each visual change addresses a documented observation or usability issue.
- Existing features remain available and behave as before unless a change is explicitly specified.
- No new decorative dashboard patterns or unnecessary animations are introduced.
- Reduced-motion and both theme variants remain supported.

### Phase 5 — Complete quality evidence and trust review (P1/P2)

**Goal:** Make release claims proportionate to actual test coverage.

Slices:

- Repair and keep the responsive browser suite green; include the existing five profiles and verify the narrowest supported layout and a wide desktop layout.
- Keep axe-core WCAG 2.2 A/AA and keyboard checks; review known manual gaps for contrast, ARIA state changes and link distinction.
- Complete available physical-device and screen-reader checks, recording exact device/browser versions and any untested combinations.
- Review current Lighthouse artifacts and bundle/image delivery; use Core Web Vitals as targets when field data exists, not as invented guarantees.
- Keep the homepage privacy explanation aligned with the existing source/runtime evidence boundary. Do not claim the linked apps have passed runtime privacy audits when they have not.
- Check static links, canonical/social metadata, sitemap, robots, RSS, 404 and all project routes against the generated and deployed site.

Acceptance:

- Automated checks pass and manual checks are recorded as passed, failed or not tested.
- Performance claims link to dated reports and distinguish lab from field data.
- Privacy copy is conservative and traceable to reviewed evidence.
- No broken internal links or unverified production destinations remain.

### Phase 6 — Release, maintenance and handover (P2)

**Goal:** Leave a reproducible and understandable operating baseline.

Slices:

- Review workflow permissions, pinned actions, dependency alerts and open Dependabot PRs separately from product work.
- Confirm scheduled monitoring summaries distinguish the homepage from linked applications.
- Update the handoff document with the current commit, workflow links, known limitations and next bounded slice.
- Retain only documentation that supports a real decision or repeatable workflow; link to existing standards rather than duplicating ForgeKit methodology.

Acceptance:

- Clean-install checks and GitHub Pages deployment are reproducible.
- The handoff identifies verified state, open work, evidence and restart instructions.
- All remaining limitations have an owner, impact and next review point.
- No automatic merge of major dependency updates or deployment to a secondary host is introduced.

## 10. ForgeKit delivery method

Use the following traceability chain for every non-trivial slice:

`OUTCOME → REQUIREMENT → ACCEPTANCE CRITERION → SLICE → TEST → EVIDENCE`

For each slice:

1. **Understand:** state the visitor or maintainer outcome and the affected route/workflow.
2. **Inspect:** read the relevant source, tests, workflow and recent history before editing.
3. **Bound:** list the smallest files and behaviours that need to change; record assumptions separately from facts.
4. **Specify:** write observable acceptance criteria and the test that will prove each one.
5. **Implement:** make one focused change; preserve existing behaviour outside the slice.
6. **Verify:** run the narrow test first, then clean install/type check/build/static tests and relevant browser workflows.
7. **Review:** inspect the diff for scope creep, regressions, unsupported claims, secret exposure and unnecessary dependencies.
8. **Release:** open a PR, review all checks, merge only when safe, and verify the GitHub Pages deployment.
9. **Handover:** update the roadmap and handoff with commit SHA, run links, results and known limitations.

Use the repository's existing scripts and quality standard. Do not add paperwork or new tools for trivial changes.

## 11. Release gates

A homepage implementation slice is ready to merge only when its relevant gates pass:

- **Change integrity:** bounded diff, no unrelated formatting or dependency churn, no accidental changes to external repositories.
- **Correctness:** catalogue invariants, project route generation, links and generated HTML tests pass.
- **Build:** `npm ci --no-audit --no-fund`, `npm run check`, `npm run build`, static link check and `npm test` pass.
- **Browser:** responsive, keyboard and axe-core checks pass for affected flows.
- **Trust:** claims and links are source-backed; unknown states remain labelled unknown.
- **Security/operations:** least-privilege GitHub Actions permissions and pinned actions remain intact; GitHub Pages is the only deployment.
- **Release:** production deployment succeeds and the deployed homepage/routes are checked.

## 12. Risks and open decisions

| Risk / question | Current evidence | Planned handling |
| --- | --- | --- |
| Salary Calculator destination is stale | Old source URL and Vercel URL return 404; renamed repository has Pages enabled and a successful historical deployment. | Verify the candidate Pages URL before changing the catalogue; then correct all homepage-owned references in one bounded slice. |
| Accessibility browser coverage had drifted from the catalogue | The audit previously covered four project routes; the current catalogue has nine. | Expanded axe coverage to all nine case studies and added a regression test; keep it aligned with the catalogue. |
| External app outage blocks site monitor | One linked app 404 causes the six-endpoint monitor to fail despite homepage HTTP 200. | Split homepage and external checks in reporting and job semantics. |
| Preview automation is brittle | One target 404 aborts the capture script. | Isolate targets and preserve last-known-good screenshots. |
| Human accessibility/privacy evidence is incomplete | Existing docs explicitly record manual and runtime gaps. | Keep these as open evidence tasks; never mark them complete based only on automated source scans. |
| Project status model may be too implicit | Live records and source-only experiments currently use different structures. | Do not migrate pre-emptively; introduce a minimal discriminated status only if Phase 1/2 proves it is needed. |

## 13. Definition of done

The homepage roadmap is complete for a release checkpoint when the current main commit has a reproducible static build, correct project destinations and honest status labels, working project routes, responsive and accessible core journeys, evidence-backed content, a successful GitHub Pages deployment and a current handoff. Future maintenance items may remain open if their impact and review point are explicit.

A green build is necessary but does not prove live-link correctness, human accessibility, runtime privacy or continuous availability.


## 15 December 2026 responsive regression closure

PR [#159](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/159) merged as `de14f961ae87a41d857694eb22ea930ad6a78d2c` and deployed successfully to GitHub Pages ([deploy #49597672511](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49597672511), [verification #49597672579](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49597672579)). The post-deployment responsive suite [#49597813592](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49597813592) passed all five profiles (360, 390, 768, 1024 and 1440 CSS px) with no horizontal overflow, all nine project cards and no browser errors. Axe-core scanned 13 states with zero violations and 300 passed rules; 27 checks remain incomplete for human review. Keyboard checks passed. Lighthouse [#49597813695](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49597813695) scored 96 Performance and 100 in Accessibility, Best Practices and SEO (LCP 1.7s, TBT 170ms, CLS 0). These are lab measurements, not field Core Web Vitals. Physical-device/screen-reader and linked-app domain-specific reviews remain open.


## Phase 6 maintenance and handoff checkpoint — 15 December 2026

Phase 6 is being closed as a release-maintenance and handoff milestone, not as a claim that all linked products are fully validated.

The current deployed main commit is `c7142280daed2ff37be140c5083423843894be66`. Its GitHub Pages deployment passed in [run #49610988806](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49610988806). The preceding main verification passed in [#49610085315](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49610085315); responsive QA passed in [#49610245423](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49610245423); Lighthouse passed in [#49610244372](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49610244372); and the nine-project preview capture, optimization and asset commit passed in [#49610244290](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49610244290).

The live homepage was browser-checked: ForgeKit remains the first featured card, all nine featured project cards and their current links are present, and an unknown route returns the custom 404 page with HTTP 404. This is a dated spot check.

The Phase 6 maintenance slice adds route and asset checks to the scheduled monitor: all nine project-note routes, sitemap, robots, RSS, custom 404 document, five newly added 1200px AVIF preview assets, and unknown-route 404 response/content. The homepage and linked-app availability checks remain independent. This monitoring change remains subject to its own PR checks, merge, Pages deployment and first successful monitor run; do not treat it as deployed before those gates pass.

The preview asset pipeline documentation and README now describe nine authentic capture targets and 72 responsive AVIF/WebP variants. The handoff records exact release evidence, current production state, rollback procedure and Phase 5 carry-over gates. GitHub Pages remains the sole production target.

**Phase 6 acceptance:** release evidence and recovery steps are documented; current deployment is verified; monitoring covers the homepage and important routes/assets; preview refresh is repeatable; and the next maintainer has a dated resume protocol. Physical-device/screen-reader review and independent product-specific correctness/privacy checks remain open Phase 5 evidence gates.


## Phase 6 closeout — 15 December 2026

**Status: Complete for this release checkpoint.**

The maintenance monitor is now scheduled daily, manually triggerable and automatically triggered after each completed GitHub Pages deployment. It keeps homepage health separate from external project availability.

The final deployed commit is `a2c0180ee5539a7921843c65ed77307b875b7f04`. Main verification [#49614207973](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49614207973) and GitHub Pages deployment [#49614208054](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49614208054) passed. The automatic monitor [#49614377161](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49614377161) passed both jobs: 20/20 homepage route/discovery-asset checks (including the unknown-route HTTP 404) and 9/9 linked application endpoints returned HTTP 200.

The first monitor iterations exposed incorrect test assumptions about client-rendered 404 copy and a stale response-file reference; these were corrected in PRs [#171](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/171), [#172](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/172) and [#173](https://github.com/leenusdarnal/leenusdarnal.github.io/pull/173). The final monitor run is green. The preview pipeline and README describe all nine authentic captures and 72 responsive AVIF/WebP variants. Operations and handoff docs now contain the verified release path, recovery steps and dated evidence.



## Release checkpoint — 26 December 2026

The current implementation checkpoint is deployed to GitHub Pages at da014d7b525f1cf471ad3ad4aa68c7051d4d6137. Main verification [#51912424704](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912424704) and deployment [#51912424726](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912424726) passed.

The 26 December continuation completed the restrained project-preview interaction slice, authentic ForgeKit featured image/label, coarse-pointer touch feedback, image optimization, source-activity snapshot refresh and a shared 24px hit-area correction for case-study source-update links. ForgeKit remains first by explicit product priority; the rest of the project catalogue sorts by latest recorded source commit timestamp. The catalogue retains all project entries, links and source-update history.

Post-deployment quality evidence:
- Responsive browser QA [#51912511061](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912511061): six viewport profiles passed; 12 axe WCAG 2.2 A/AA scans had zero violations; keyboard and reduced-motion checks passed.
- Lighthouse [#51912511032](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912511032): 98 Performance; 100 Accessibility, Best Practices and SEO.
- Monitor [#51912511046](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912511046): homepage and linked-app availability jobs passed independently.
- Preview capture [#51912511025](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51912511025): success.

A run before the final target-size correction found five target-size axe failures on “View commit” links. PR #199 raised those links to a 24px minimum height; the subsequent 12-scan run passed with zero violations. Preserve both runs in the evidence trail.

This closes the current homepage implementation slice and its automated release gates, not the complete ecosystem or all product validation. Physical-device/manual screen-reader checks, linked-app runtime privacy traces, the Salary Calculator's independent matrix review, PixelCutout representative output review, PDF Utils real-file fidelity/network review, Gazette Desk archive/security review and GuitarLab curriculum review remain open. No linked application repository was modified. GitHub Pages remains the sole host.
