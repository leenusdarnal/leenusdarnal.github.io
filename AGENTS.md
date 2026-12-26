# Agent instructions for the homepage repository

## ForgeKit foundation and adaptation

This file is the homepage-specific adaptation of ForgeKit's [Project AI Agent Instructions template](https://github.com/leenusdarnal/ForgeKit/blob/main/templates/agent-instructions.md), informed by its [First Project Workflow](https://github.com/leenusdarnal/ForgeKit/blob/main/docs/FIRST-PROJECT-WORKFLOW.md). The template provides the structure for project context, mandatory working rules, project-specific requirements, tool policy and definition of done. The workflow informs the inspect-first, bounded-slice and evidence-led verification practices below.

This is an adapted implementation, not a verbatim copy of ForgeKit's root `AGENTS.md`; that file contains contributor rules for the ForgeKit repository itself. Only the general template and workflow structure are reused. Every rule below is tailored to this homepage repository and its explicit read-only boundary for linked projects.

ForgeKit was inspected read-only for this adaptation. No file, branch, issue, pull request, release or deployment in the ForgeKit repository was created or changed.

## Project context

- **Repository:** `leenusdarnal/leenusdarnal.github.io`
- **Purpose:** the owner's personal homepage and project catalogue, built with SvelteKit and published as a static site.
- **Primary audience:** visitors who want to understand the work, try an available tool, or inspect a project's documentation and source.
- **Production host:** GitHub Pages only.
- **Project boundary:** homepage-owned code, configuration, documentation and assets may be changed; linked project repositories and deployed applications are read-only.


These instructions apply only to `leenusdarnal/leenusdarnal.github.io`.

## Repository boundary — mandatory

- This repository is the only repository agents may modify for homepage work.
- Treat every linked project repository and deployed project application as read-only. Do not create branches, files, commits, releases, deployments, configuration changes, issues, or pull requests in those projects.
- Use only information and assets already present in this homepage repository when updating project cards, logos, screenshots, descriptions, links, case studies, and status labels. Read-only inspection of a public linked project is allowed when needed to verify homepage copy or a destination.
- Keep this homepage `AGENTS.md` as the canonical, project-specific instruction file. It is adapted from ForgeKit's agent-instructions template, not copied from ForgeKit's contributor file. Do not copy ForgeKit application code, project-specific rules, skills, prompts, or assets into this repository unless a separately approved homepage need and appropriate licence require them.
- Do not change a linked project's application to make a homepage preview, link, or visual treatment work. Fix the homepage presentation or use an existing homepage-owned asset instead.
- GitHub Pages is the only production host for this repository. Do not add or use Vercel or another host as a deployment target.

## Content preservation

- Preserve all existing project records, names, descriptions, lifecycle states, feature lists, technology details, limitations, links, commit notes, case studies, updates, FAQs, architecture notes, and privacy disclosures unless the owner explicitly authorizes a content change.
- Never invent capabilities, status, release dates, privacy guarantees, performance claims, ratings, or project screenshots.
- Keep ForgeKit featured first. Sort the remaining projects by their latest verified source commit timestamp when the homepage's catalogue/maintenance flow refreshes ordering; do not reorder based on arbitrary display preferences.
- Keep lifecycle labels truthful and consistent with the shared project catalogue.
- Retain the existing navigation, theme switch, command palette, developer diagnostics, configurator, project actions, responsive behavior, and accessibility features unless a separately tested change is explicitly approved.

## Visual design principles

- Optimize for a first-time visitor: clear identity, immediate purpose, obvious paths to use a tool or inspect a project, and concise descriptions.
- Favor a calm, minimal, editorial interface with strong typography, clear spacing, restrained color, and authentic project previews. Do not add decorative elements that compete with the actual projects.
- Prefer existing, homepage-owned optimized screenshots, logos, icons, and wordmarks. Do not fabricate replacement project identities or substitute generic symbols when an authentic asset already exists.
- Maintain visual consistency across light and dark themes, and check both themes after visual changes.
- Keep project cards scannable: authentic preview, project name, truthful lifecycle/status, concise purpose, and discoverable actions/details.
- Preserve readable text sizes, clear focus states, sufficient contrast, keyboard operability, and accessible names/landmarks.
- Restrict hover-only effects to fine pointers, provide usable touch behavior, and respect `prefers-reduced-motion`.
- Do not add an icon, badge, label, button, animation, or section unless it improves recognition, comprehension, or navigation.

## Implementation and validation

Use the repository's existing SvelteKit, Svelte 5, Tailwind CSS, Fontsource, and Node test conventions. Avoid adding dependencies for styling or simple interactions.

For a normal implementation change, run the equivalent checks in this order:

```sh
npm ci
npm run check
npm run build
npm test
```

Then rely on the repository's GitHub Actions checks for the published result, including responsive browser QA, axe WCAG A/AA scans, keyboard/reduced-motion checks, Lighthouse, site monitoring, and authentic preview capture where applicable. Inspect failed logs and fix the cause; do not waive failures just to merge.

- Keep changes focused and reviewable. Add or update regression tests for visible behavior, accessibility, asset references, and content preservation.
- Do not report a change as deployed until the GitHub Pages workflow succeeds for the relevant `main` commit.
- Distinguish source tests, browser-emulated viewport tests, runtime product audits, and deployment evidence. A passing homepage test does not certify the linked application.
- Physical Android/iOS testing and manual screen-reader testing are explicitly deferred to a future phase by the owner. Keep them marked **Not tested**; do not claim or imply certification.

## Assets, privacy, and provenance

- Keep favicon, Apple touch icon, Open Graph/Twitter image, theme-color metadata, and checked-in source snapshots aligned with the active homepage brand assets.
- Preserve original screenshots and source assets when generating optimized AVIF/WebP variants; retain working fallbacks and accurate alternative text where images convey information.
- Do not collect or commit personal data, cookies, tokens, private browser storage values, request bodies, or credentials in tests or reports.
- Privacy statements must match dated, scoped evidence. Documentation and static source-pattern scans are not runtime privacy certification.
- Preserve attribution and licensing notes for any asset. Do not add unlicensed third-party artwork or fonts.

## Pull requests and release discipline

- Work from the current `main`; inspect open pull requests and recent automation-generated commits before branching.
- Avoid duplicate or stale PRs. If newer mainline work supersedes an old PR, reconcile the useful changes on a fresh branch and close the stale PR with a clear explanation.
- Keep automated screenshot/image updates separate from unrelated visual changes when that makes review safer.
- Merge only after the exact PR head has passed required CI and the diff is limited to this homepage repository.
- After merge, verify the resulting main SHA and Pages deployment. Record any still-running, skipped, or failed post-deploy checks accurately.


## Tool policy

- Use GitHub operations only against `leenusdarnal/leenusdarnal.github.io` for homepage implementation.
- Read-only inspection of ForgeKit or another linked project's public files is permitted only when needed to verify homepage information or adapt general, reusable methodology. Do not write to those repositories.
- Use the existing project screenshots, logos, symbols, icons, descriptions and links already stored in this repository. Do not fabricate missing project assets or change the linked application's UI to suit the homepage.
- Use the existing SvelteKit, Svelte 5, Tailwind CSS, Fontsource and Node test setup. Avoid new dependencies for simple styling or interactions.
- GitHub Pages is the only permitted production deployment target.
- Do not expose secrets, private browser data, personal information, request bodies or credentials in files, logs, tests or reports.

## Definition of done

A homepage task is complete only when:
1. The visitor outcome and affected homepage-owned files are clear.
2. The smallest complete change is implemented without altering linked projects or losing existing homepage information.
3. Relevant automated tests, Svelte checks and production build have actually passed.
4. The full diff is reviewed for scope, accessibility, responsive behavior, privacy and content preservation.
5. GitHub Pages deployment succeeds for the resulting `main` commit.
6. Any post-deployment responsive, axe, keyboard, reduced-motion, Lighthouse and monitoring results are reported with their real status.
7. Unrun checks, physical-device testing, manual screen-reader testing and product-level uncertainties remain explicitly identified as **Not tested** or open.

Never mark work complete merely because a PR was created or merged. Report exactly what changed, what was verified, what was not verified, and the remaining risks.
