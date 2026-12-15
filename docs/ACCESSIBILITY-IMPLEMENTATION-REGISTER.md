# Accessibility implementation register

**Phase:** 7 — Accessibility and responsive design  
**Target:** WCAG 2.2 Level AA for essential journeys  
**Updated:** 16 December 2026

This is the project-by-project work register. It separates automated test coverage from actual application certification. A test file or green build is not proof that every user journey is accessible.

## Evidence rules

1. Record the exact repository commit and deployed URL for every audit.
2. Run axe-core (WCAG 2.2 A/AA), keyboard-only workflows and responsive checks against the actual application.
3. Review form labels, validation, announcements, focus management, contrast, reduced motion and target sizes manually.
4. Test with at least one desktop screen reader and one mobile screen reader where available; record the exact OS/browser/AT versions.
5. Never convert an emulated viewport or Lighthouse score into a physical-device compatibility claim.
6. Fix critical blockers in the owning application repository through a focused PR; keep this homepage repository as the evidence index.

## Project status

| Project | Existing automated coverage | Current implementation / gap |
|---|---|---|
| Personal website | Partial — 13 axe-core homepage/project-note states, keyboard checks and five Chromium viewport profiles passed in CI run [#49614984515](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49614984515). | PR #175 adds 320px and reduced-motion regression checks; CI pending. Manual AT/physical-device testing remains open. |
| PixelForge Studio | No dedicated axe/keyboard browser suite found in the inspected tree. | Existing visible focus styling; PR [#19](https://github.com/leenusdarnal/pixelforge-studio/pull/19) adds global reduced-motion support. Canvas keyboard alternatives and manual testing remain open. |
| PixelCutout | A theme/contrast contract test exists and is included in the Node test suite. | No app-level axe/keyboard/touch audit confirmed. Verify labels, model progress/error announcements, erase/restore controls and responsive editor workflows. |
| Salary Calculator | No dedicated browser accessibility suite found in the inspected tree. | PR [#19](https://github.com/leenusdarnal/sikkim-govt-salary-calculator-/pull/19) adds theme-aware focus and reduced-motion styles. Forms, validation summaries, tables, print/export and keyboard calculation journey remain to audit. |
| React Metronome | No browser axe suite found in the inspected tree. | PR [#17](https://github.com/leenusdarnal/react-metronome/pull/17) adds semantic theme/play controls, BPM label/value, live status, skip link, focus and reduced-motion styles. CI verification pending. |
| MeshSpace | Playwright workspace E2E exists; app CSS includes visible focus and 44px viewer controls, plus reduced-motion styling. | No dedicated axe/screen-reader suite confirmed. Keyboard alternatives for 3D orbit/measurement/clipping and import/export announcements remain to verify. |
| GuitarLab | Dedicated axe-core, keyboard and responsive acceptance script covers multiple routes and themes; CI invokes Chromium and WebKit accessibility suites. Latest CI run [#48836225429](https://github.com/leenusdarnal/guitarlab/actions/runs/48836225429) passed. | Strong automated baseline; physical-device and manual screen-reader evidence still required. |
| ForgeKit | Dedicated Playwright/axe tests cover home/article, search dialog, mobile navigation, focus restoration and mobile target sizes. The site CI workflow runs the browser suite on relevant PRs. | Verify current deployed run evidence and manual screen-reader/physical-device behaviour. |
| PDF Utils | Dedicated Playwright/axe screen audits exist; CI invokes `npm run test:e2e`. Latest main CI [#48931500297](https://github.com/leenusdarnal/pdf-utils/actions/runs/48931500297) passed. | Extend manual review to file selection, progress/error announcements, result previews and mobile reflow. |
| Gazette Desk | Node tests assert polite search-result announcements and saved/recent counts; latest CI [#48931506775](https://github.com/leenusdarnal/sikkim-gazette-research-desk/actions/runs/48931506775) passed. | Static contract tests only; add browser axe/keyboard coverage for search, archive, detail and PDF reader. |

## Shared acceptance checklist

- [ ] No critical or serious automated accessibility violations in each app's essential routes.
- [ ] All essential workflows can be completed without a pointer.
- [ ] Focus order is logical; focus is visible and restored after dialogs/menus.
- [ ] Controls have meaningful accessible names, roles, values and state.
- [ ] Forms expose labels, instructions, errors and correction guidance.
- [ ] Dynamic progress, success and failure states are announced without excessive interruption.
- [ ] Text and non-text contrast are checked in every supported theme.
- [ ] Content reflows at 320 CSS px and 200% zoom without loss of essential information.
- [ ] Interactive targets meet WCAG 2.2 target-size requirements or use a documented exception.
- [ ] Reduced-motion preference is respected; animation is not the only way to convey information.
- [ ] Drag/pointer-only workflows have a keyboard or single-pointer alternative where required.
- [ ] Manual screen-reader and physical-device results are recorded.
- [ ] Known exceptions include impact, workaround, owner and review date.

## Release rule

Phase 7 remains **in progress** until every maintained application has app-level audit evidence and its essential journeys meet the acceptance criteria, or remaining exceptions are explicitly accepted and documented. Existing test harnesses are a starting point, not an automatic pass.
