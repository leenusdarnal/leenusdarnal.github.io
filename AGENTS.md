# Agent instructions for the homepage repository

**Live homepage audit and implementation tracker:** [Issue #269](https://github.com/leenusdarnal/leenusdarnal.github.io/issues/269). Use that issue for current task status, sequencing and evidence. This file remains the authoritative repository-scope and implementation-guardrail document; do not maintain a competing roadmap here.

These instructions apply only to `leenusdarnal/leenusdarnal.github.io`.

## Repository boundary — mandatory

- This repository is the only repository agents may modify for homepage work.
- Treat every linked project repository and deployed project application as read-only. Do not create branches, files, commits, releases, deployments, configuration changes, issues, or pull requests in those projects.
- Use only information and assets already present in this homepage repository when updating project cards, logos, screenshots, descriptions, links, case studies, and status labels. Read-only inspection of a public linked project is allowed when needed to verify homepage copy or a destination.
- Do not copy source code, documentation, prompts, agent instructions, or assets from ForgeKit or another linked project into this repository. In particular, this `AGENTS.md` is homepage-specific guidance authored for this repository; it was not generated from, copied from, or placed in ForgeKit.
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

## ForgeKit design-method adoption

Use [the homepage's ForgeKit design adoption record](./docs/FORGEKIT-DESIGN-ADOPTION.md) for user-facing interface work. It adapts ForgeKit's methods to this product; it does not import ForgeKit's site styling or replace the homepage's approved design decisions.

- Before changing a screen, state the visitor's task, the screen's dominant intent, the primary action and the information needed to complete it. Inspect the actual route, content, components, tokens, assets and tests first.
- Reuse the existing homepage design system and approved direction in [the design brief](./docs/HOMEPAGE-DESIGN-BRIEF-AND-ROADMAP-2026-11-19.md) and [the Refactoring UI redesign record](./docs/REFRACTORING-UI-REDESIGN-2026-11-22.md). Do not infer new token values from screenshots or copy ForgeKit's own visual style.
- Establish hierarchy by deciding what should be quieter before adding another accent, badge, card, border, shadow or action. Keep one clear primary path per surface unless the task genuinely has multiple equal outcomes.
- Prefer progressive disclosure for secondary technical detail. Use tabs only for genuinely parallel views with clear labels and keyboard semantics; do not hide primary actions or essential project facts behind tabs, hover, or developer-only controls.
- Use semantic color roles, a small set of typography roles and recurring spacing values already present in the code. Change shared tokens centrally only when the task justifies it; preserve the slate/emerald character and typography-led identity unless the owner approves a change.
- Choose components from the behavior required. Define and verify relevant default, focus, expanded/collapsed, loading, empty, error and success states; prefer native semantic controls and avoid new dependencies for simple interactions.
- Treat responsive behavior as a content and task decision, not a scaled desktop screenshot. Verify realistic content at affected narrow and wide widths, both themes, keyboard use, touch targets and reduced motion.
- Keep motion brief and purposeful; preserve an immediate usable state when reduced motion is requested. Keep image crops, alternative text, fallbacks and provenance accurate.
- Separate source inspection, automated browser results, visual critique, physical-device testing and manual assistive-technology review. Never claim one proves another.
- For a small correction, apply these checks without creating more documentation. Update the design adoption record only when a durable project decision changes.

ForgeKit references: [Agent Design Guide](https://github.com/leenusdarnal/ForgeKit/blob/main/docs/AGENT-DESIGN-GUIDE.md), [Design Playbook](https://github.com/leenusdarnal/ForgeKit/blob/main/docs/DESIGN-SYSTEM-GUIDE.md), [Interface Design and Data Visualization Guide](https://github.com/leenusdarnal/ForgeKit/blob/main/docs/INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md), and [Project Design Specification Standard](https://github.com/leenusdarnal/ForgeKit/blob/main/docs/DESIGN-SPECIFICATION-STANDARD.md).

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
