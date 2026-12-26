# Minimal interaction redesign — proposal and acceptance spec

**Status:** implementation in progress  
**Date:** 26 December 2026  
**Repository:** `leenusdarnal/leenusdarnal.github.io` only  
**Base:** `main` at `d84c90b3a9a3973f5474aced2ede05847c459dce`  
**Branch:** `redesign/minimal-interaction-forgekit`  
**Production target:** GitHub Pages only

## 1. Outcome

Make the homepage substantially calmer and easier to scan while retaining its purpose as a practical tools hub and maker's notebook. The visual reference is the restraint of [jhey.dev](https://www.jhey.dev/): the page should be quiet when idle and feel carefully responsive when explored.

The intended result is not a conventional résumé, a visual showcase full of cards, or a blank minimalist landing page. Visitors should still be able to find useful tools quickly, distinguish project maturity, inspect source and implementation notes, understand privacy limitations, and reach the owner.

**Design principle:** reduce the number of simultaneous visual surfaces; do not reduce the amount of useful information.

## 2. Confirmed context

- The homepage is a static SvelteKit site using Svelte 5, Tailwind CSS 4, self-hosted Inter and Fira Code, and the SvelteKit static adapter.
- GitHub Pages is the only production host. No Vercel deployment or second host is in scope.
- `src/lib/projects.ts` is the shared source for project cards and generated project detail routes.
- `src/lib/personal-space.config.ts` is the source for identity, metadata, theme, navigation, and editable copy.
- Existing project actions include live destination, source repository, project notes, clone command, and architecture disclosure.
- Existing capabilities include light/dark theme persistence, responsive navigation, command/developer tooling, Personal Space configuration preview, dated updates, source experiments, FAQs, project case studies, JSON-LD, canonical/Open Graph/Twitter metadata, RSS, sitemap, robots, custom 404, local fonts and authentic project previews.
- Current source contains **eight** catalogue projects. An older catalogue document mentions nine; that discrepancy is stale documentation, not permission to invent or restore a record.
- The source-only experiments component contains six entries: Breadit, Chirp, ROFC Web Hub, StillLex, WatchMovie and Bible Study. Their source-only/private/documentation-only distinctions must remain explicit.
- The current main branch is `d84c90b3a9a3973f5474aced2ede05847c459dce`. The 21 Dec responsive browser QA and Lighthouse workflows passed on that baseline; the 25 Dec live-site monitoring run passed. These are dated baseline observations, not evidence for this branch.

## 3. User outcome and journeys

### Primary visitor: someone who wants to use a tool
1. Understand the site in the opening viewport.
2. Reach ForgeKit or another relevant project without decoding decorative cards.
3. Understand what the project does and whether it is a guide, live app, early-access workspace or research preview.
4. Open the correct destination or find deeper notes.

### Secondary visitor: a technically curious reader
1. Browse the full project catalogue.
2. Open project notes, source code, architecture, stack, updates and limitations when needed.
3. Read the experiments, privacy answers and background without those details overwhelming the first screen.

### Maintainer
1. Keep project facts in the shared catalogue/configuration.
2. Update a dated improvement without hand-editing duplicated facts.
3. Preserve the site’s static build and existing validation workflows.

## 4. Goals and non-goals

### Goals
- Make the first screen readable in a few seconds.
- Use typography, spacing, alignment and restrained separators as the primary visual structure.
- Keep ForgeKit as the first featured project and use its correct **Read Guide** action.
- Present other projects as a compact, consistent list rather than a wall of equal-weight cards.
- Keep all technical and trust information available through clear progressive disclosure where it improves scanning.
- Add a small, coherent interaction language: refined underlines, slight arrow movement, quiet focus/active feedback and restrained theme transitions.
- Respect touch, keyboard, zoom/reflow and reduced-motion preferences.
- Keep real project preview assets available; do not fabricate imagery or project status.

### Non-goals
- Replacing SvelteKit, Svelte 5, Tailwind CSS 4, the static adapter or GitHub Pages.
- Adding a backend, CMS, analytics, remote font service, animation library or other runtime dependency.
- Turning the site into a résumé, dashboard or exhaustive mirror of every repository.
- Reintroducing project filters as the main discovery mechanism.
- Removing project notes, source links, disclaimers, verification history, FAQs, technical notes or the Personal Space configurator.
- Rewriting linked applications or making new claims about their privacy, correctness, availability or feature completeness.
- Changing other repositories, merging unrelated Dependabot PRs, or deploying from this branch.

## 5. Content-preservation contract

The redesign may shorten the initial presentation and use disclosures, but it must preserve every existing fact, destination and meaningful control.

| Content surface | Baseline inventory | Preservation rule |
|---|---:|---|
| Project catalogue | 8 records | Preserve every record, exact slug, title, type, description, lifecycle, audience, first action, features, stack, live/source URLs, latest-commit snapshot, verification date/scope, update history, case study, privacy notes, constraints, disclaimers and next steps. |
| Featured project | ForgeKit | Keep first; label it as an engineering guide, not a hosted app; retain Read Guide, source and project-notes paths. |
| Source experiments | 6 records | Preserve all six names, descriptions, stacks, architecture notes, repository URLs and source-only/private/documentation-only distinctions. |
| Site improvements | 4 entries | Preserve dates, summaries and PR evidence links. |
| FAQ | 4 questions | Preserve full answers, including the bounded PixelCutout runtime evidence and the non-official salary-calculator warning. |
| Personal Space | Configurable section | Preserve the intro, statement, focus areas, principles, TypeScript configuration preview, editor and its loading/error states. |
| About | 2 paragraphs | Preserve both paragraphs and the GitHub link. |
| Contact | Email + GitHub | Preserve the exact destination values from central configuration. |
| Global site behavior | Existing | Preserve theme selection/persistence, system preference, responsive navigation, keyboard Escape behavior, skip link, command/developer tools and all project actions. |
| Technical/discoverability | Existing | Preserve canonical/social metadata, JSON-LD, RSS, sitemap, robots, 404 behavior, authentic image fallbacks, fonts and project detail routes. |

No project count will be hard-coded to reconcile the older “nine records” text. The catalogue remains the source of truth.

## 6. Design decisions

- **Layout:** editorial, open, content-first. Use one strong introduction, one featured ForgeKit treatment and a single-column project list.
- **Surfaces:** mostly page background; use thin dividers and occasional subtle surface changes only where they explain grouping. Avoid wrapping every content block in a card.
- **Color:** retain the existing slate/emerald light and dark semantic tokens. Remove decorative radial glows and unnecessary background effects; do not invent a new brand palette.
- **Typography:** retain self-hosted Inter and Fira Code; limit mono text to useful metadata and technical labels. Do not reduce supporting text below the project's readable minimum.
- **Imagery:** keep genuine preview assets, but reduce their visual dominance. Decorative preview framing must not compete with project name, purpose and action.
- **Hierarchy:** clear title and primary action; concise project descriptions; technical detail and secondary metadata available on demand.
- **Tool launcher semantics:** the hero's “Pick a tool” list includes only catalogue items with lifecycle `live-app`; guides, early-access and research-preview entries remain available in the catalogue with their own correct action/status. ForgeKit is featured separately as an engineering guide.
- **Navigation:** keep adaptive Projects, About, Contact and GitHub destinations; preserve menu and theme controls.
- **No hover-only function:** the same destinations and feedback remain available by keyboard and touch.

## 7. Interaction and motion contract

| Element | Default state | Interaction |
|---|---|---|
| Navigation links | Plain text | Underline reveals from the start edge; active/focus state remains visible. |
| Text links and arrows | Quiet accent or neutral | Arrow shifts slightly; underline/colour transition clarifies interactivity. |
| Primary action | Clear but restrained | Small press feedback; no layout shift. |
| Project rows | Plain divider-separated rows | Subtle surface tint and arrow movement; no card lift or scale. |
| Disclosures | Native summary/marker | Short opacity/transform change if supported; keyboard and touch parity. |
| Theme toggle | Small labeled/icon control | Color transition only; state remains announced accessibly. |
| Scroll reveals | Content visible by default | Optional one-time, low-distance reveal; content must not depend on animation. |

Motion is feedback, not decoration. No autoplay, infinite marquee, cursor trail, parallax, scroll hijacking or continuous background animation. Keep motion short and interruptible. Animate transform/opacity/color rather than layout properties. Respect `prefers-reduced-motion`; touch and keyboard must not receive a lesser experience.

## 8. Traceability and acceptance criteria

| ID | Requirement | Acceptance evidence |
|---|---|---|
| OUT-01 / AC-01 | Calm first screen | Hero purpose, name and primary action are immediately identifiable at 390px and desktop; no decorative watermark/glow competes with text. |
| OUT-02 / AC-02 | ForgeKit prominence | ForgeKit remains first and is represented as an engineering guide with Read Guide, source and notes actions. |
| OUT-03 / AC-03 | Complete catalogue | Generated homepage includes all eight current catalogue records and exact live/source paths; order is ForgeKit first then the established latest-commit order. |
| OUT-04 / AC-04 | Progressive detail | Every audience, first action, feature, stack, architecture and project action remains accessible; disclosures are semantic and keyboard-operable. |
| OUT-05 / AC-05 | Experiments/history | Six experiments and four dated improvements remain present with their correct source links and lifecycle distinctions. |
| OUT-06 / AC-06 | Trust and context | All four FAQ answers, both About paragraphs, Personal Space copy/configurator, privacy qualifications and project limitations remain available. |
| OUT-07 / AC-07 | Micro-interactions | Links, buttons, project rows, disclosures and theme control have consistent hover/focus/active states without layout shift or new dependency. |
| OUT-08 / AC-08 | Accessibility | Skip link, landmarks, heading order, visible focus, 44px primary controls, keyboard menu/FAQ/disclosure use, 320px reflow and reduced motion are covered by existing automation and targeted additions. |
| OUT-09 / AC-09 | Responsive behavior | Review 320, 360, 390, 480, 560, 640, 720, 900, 1024 and 1440px widths using the existing browser QA workflow where supported. |
| OUT-10 / AC-10 | Architecture/release | No new runtime/development dependency; static build, project routes, metadata, RSS, sitemap, assets and GitHub Pages path remain intact. |

## 9. Delivery slices

1. **S1 — Information hierarchy and surface reduction:** minimal hero, plain featured ForgeKit, compact project rows, quieter updates/experiments/Personal Space/FAQ. No content deletion.
2. **S2 — Interaction polish:** consistent underlines, arrow feedback, press/focus states, disclosure and theme transitions; touch/reduced-motion behavior.
3. **S3 — Regression and preservation tests:** verify catalogue-derived project count, every current project URL, all six experiments, four updates, FAQ content, About content, metadata and no new dependencies.
4. **S4 — Browser review and release gates:** inspect responsive screenshots and interaction behavior; run check/build/test, static-link validation, responsive browser QA, axe-core and Lighthouse; review the complete diff and CI runs.
5. **S5 — Post-merge verification:** only after required checks pass, merge the scoped PR, verify GitHub Pages deployment and production routes/assets/metadata, then update handoff/roadmap with exact evidence.

## 10. Risks and safeguards

- The initial CSS may look too sparse on small screens: test real content at narrow widths and preserve clear separators/actions.
- Hiding detail by default may reduce discoverability: use explicit disclosure labels and keep the primary project actions visible.
- Existing tests contain assertions for current structure: update only assertions that should change, add content-preservation assertions, and keep behavioral guarantees intact.
- Linked-app status and privacy are independent of the homepage: do not upgrade trust claims during a visual redesign.
- The homepage has a Personal Space editor and developer tools: preserve loading/error/keyboard behavior and avoid styling them as dead decorative content.
- External app outages must not break homepage rendering or preview assets; use existing fallbacks and monitoring.

## 11. Verification record

ForgeKit guidance was read from the user's public ForgeKit repository and applied manually: AI Agent Guide, First Project Workflow, Product Charter, Make No Mistakes Standard, Quality Gates, Skill Usage and Quality Contract, Spec-Driven Development, Debug and Verify, Production Code Review, Design System Guide and Interface Design Guide. No ForgeKit repository file was modified. The current chat does not expose a local checkout/shell for running npm commands; hosted CI will be used after a PR is opened, and browser/axe/Lighthouse results will be reported only after inspection.

### Baseline evidence
- Main commit: `d84c90b3a9a3973f5474aced2ede05847c459dce`
- Responsive QA: [run #50798136367](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/50798136367) — success on 21 Dec 2026.
- Lighthouse: [run #50787609146](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/50787609146) — success on 21 Dec 2026.
- Latest live-site monitor: [run #51760716736](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/51760716736) — success on 25 Dec 2026.

This document is a proposal and acceptance specification. It is not a claim that implementation or release gates have completed.
