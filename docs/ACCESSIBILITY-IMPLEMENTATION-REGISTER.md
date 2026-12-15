# Accessibility implementation register

**Phase:** 7 — Accessibility and responsive design  
**Target:** WCAG 2.2 Level AA for essential journeys  
**Updated:** 16 December 2026

This is the project-by-project work register. It intentionally separates homepage evidence from the independently deployed applications. A project is not complete because its homepage card or case-study page passes an audit.

## Evidence rules

1. Record the exact repository commit and deployed URL for every audit.
2. Run axe-core (WCAG 2.2 A/AA), keyboard-only workflows and responsive checks against the actual application.
3. Review form labels, validation, announcements, focus management, contrast, reduced motion and target sizes manually.
4. Test with at least one desktop screen reader and one mobile screen reader where available; record the exact OS/browser/AT versions.
5. Never convert an emulated viewport or Lighthouse score into a physical-device compatibility claim.
6. Fix critical blockers in the owning application repository through a focused PR; keep this homepage repository as the evidence index.

## Project status

| Project | Automated app audit | Keyboard / screen reader | Responsive / touch | Required next evidence |
|---|---|---|---|---|
| Personal website | Partial — 13 homepage/project-note axe states in CI; add 320px/reduced-motion checks in this branch | Automated keyboard subset; manual AT pending | Five current CI profiles; 320px addition pending CI | Re-run branch CI; manual screen reader and physical Android/iOS |
| PixelForge Studio | Not tested | Not tested | Not tested | Import/edit/layers/history/export/recovery; keyboard equivalents for canvas tools |
| PixelCutout | Not tested | Not tested | Not tested | File import, model progress/errors, erase/restore controls, export and mobile editor |
| Salary Calculator | Not tested | Not tested | Not tested | Labelled forms, validation summaries, tables, print/export and keyboard calculation journey |
| React Metronome | Not tested | Not tested | Not tested | Playback/tempo controls, state announcements, keyboard and touch, reduced motion |
| MeshSpace | Not tested | Not tested | Not tested | 3D viewer toolbar, keyboard alternatives for orbit/measurement/clipping, import/export states |
| GuitarLab | Not tested | Not tested | Not tested | Instrument interactions, audio controls, keyboard/touch and responsive lesson workflow |
| ForgeKit | Not tested | Not tested | Not tested | Documentation navigation, search, copy-code, heading structure and code overflow |
| PDF Utils | Not tested | Not tested | Not tested | File picker, operation controls, progress/errors, result preview and screen-reader status |
| Gazette Desk | Not tested | Not tested | Not tested | Search/filter/results, record details, PDF reader, status announcements and responsive tables |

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

Phase 7 remains **in progress** until every maintained application has an app-level audit and its essential journeys meet the acceptance criteria, or remaining exceptions are explicitly accepted and documented. The homepage's automated checks are necessary but not sufficient.
