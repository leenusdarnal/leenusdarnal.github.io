# Accessibility implementation register

**Phase:** 7 — Accessibility and responsive design  
**Target:** WCAG 2.2 Level AA for essential journeys  
**Updated:** 16 December 2026

This register separates automated test coverage from actual application certification. A test file or green build is not proof that every user journey is accessible.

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
| Personal website | Pass — six Chromium CI viewport profiles (320, 360, 390, 768, 1024, 1440); axe-core WCAG 2.2 A/AA and keyboard checks. Earlier 13-state run [#49617413156](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49617413156); latest deployed-source responsive/accessibility run [#49693075710](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49693075710) passed on `494ff69`. Lighthouse quality gate [#49693075709](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49693075709) passed. | Homepage automated evidence refreshed 16 Dec 2026. Physical devices, manual screen-reader/AT, app-level audits and manual theme/contrast checks remain pending. |
| PixelForge Studio | No dedicated axe/keyboard browser suite found in the inspected tree. | Reduced-motion support merged in [PR #19](https://github.com/leenusdarnal/pixelforge-studio/pull/19); CI [#49617180016](https://github.com/leenusdarnal/pixelforge-studio/actions/runs/49617180016) passed. Canvas keyboard alternatives and manual testing remain open. |
| PixelCutout | Theme/contrast contract test exists and is included in the Node test suite; latest verification [#49541241740](https://github.com/leenusdarnal/pixelcutout/actions/runs/49541241740) passed. Page source includes focus styling, reduced-motion handling, labels and live status feedback. | No app-level axe/keyboard/touch audit confirmed. Verify model progress/errors, erase/restore controls and responsive editor workflows. |
| Salary Calculator | No dedicated browser accessibility suite found in the inspected tree. | Theme-aware focus and reduced-motion styles merged in [PR #19](https://github.com/leenusdarnal/sikkim-govt-salary-calculator-/pull/19); build and GitHub Pages deployment [#49617194933](https://github.com/leenusdarnal/sikkim-govt-salary-calculator-/actions/runs/49617194933) passed. Forms, validation, tables, print/export and keyboard journey remain to audit. |
| React Metronome | No browser axe suite found in the inspected tree. | Semantic theme/play controls, BPM label/value, live status, skip link, focus and reduced-motion styles merged in [PR #17](https://github.com/leenusdarnal/react-metronome/pull/17); CI [#49617170778](https://github.com/leenusdarnal/react-metronome/actions/runs/49617170778) passed. Manual/browser accessibility audit remains. |
| MeshSpace | Playwright desktop/mobile E2E includes axe-core WCAG 2.2 checks and Pixel 7 mobile-emulation acceptance; CI workflow runs these tests. App CSS includes focus visibility, 44px viewer controls and reduced-motion support. Latest verification [#49357546409](https://github.com/leenusdarnal/MeshSpace/actions/runs/49357546409) passed. | 3D keyboard alternatives and manual AT/physical-device testing remain open. |
| GuitarLab | Dedicated axe-core, keyboard and responsive acceptance script covers multiple routes and themes; CI invokes Chromium and WebKit accessibility suites. Latest CI [#48836225429](https://github.com/leenusdarnal/guitarlab/actions/runs/48836225429) passed. | Strong automated baseline; physical-device and manual screen-reader evidence still required. |
| ForgeKit | Dedicated Playwright/axe tests cover home/article, search dialog, mobile navigation, focus restoration and mobile target sizes. Site CI runs this suite on relevant PRs. | Confirm a current successful site-browser run and complete manual screen-reader/physical-device review. |
| PDF Utils | Dedicated Playwright/axe screen audits exist; CI invokes `npm run test:e2e`. Latest main CI [#48931500297](https://github.com/leenusdarnal/pdf-utils/actions/runs/48931500297) passed. | Extend manual review to file selection, progress/error announcements, result previews and mobile reflow. |
| Gazette Desk | Node tests assert polite search-result announcements and saved/recent counts; latest CI [#48931506775](https://github.com/leenusdarnal/sikkim-gazette-research-desk/actions/runs/48931506775) passed. App CSS has focus-visible and reduced-motion rules. | Static contract tests only; add browser axe/keyboard coverage for search, archive, detail and PDF reader. |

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
