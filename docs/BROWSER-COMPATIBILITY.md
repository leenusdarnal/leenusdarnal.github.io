# Browser and device compatibility register

**Baseline date:** 16 December 2026  
**Evidence boundary:** This register distinguishes automated CI emulation from real browser/device and assistive-technology testing. A rendered page or a Lighthouse score alone is not compatibility certification.

## Status definitions

- **Pass:** Critical workflows tested successfully on the exact environment recorded.
- **Partial:** Some automated or manual workflows pass; remaining coverage is explicit.
- **Fail:** A critical workflow does not work.
- **Not tested:** No reliable evidence exists for that environment/workflow.
- **Not applicable:** The workflow does not exist in the application.

## Current compatibility matrix

| Application | Chromium CI emulation | Android Chrome physical | Edge | Firefox | iOS Safari physical | macOS Safari |
| --- | --- | --- | --- | --- | --- | --- |
| Personal website | Partial — homepage and project-note routes only | Not tested | Not tested | Not tested | Not tested | Not tested |
| PixelForge Studio | Not tested | Not tested | Not tested | Not tested | Not tested | Not tested |
| PixelCutout | Not tested | Not tested | Not tested | Not tested | Not tested | Not tested |
| Salary Calculator | Not tested | Not tested | Not tested | Not tested | Not tested | Not tested |
| React Metronome | Not tested | Not tested | Not tested | Not tested | Not tested | Not tested |
| MeshSpace | Not tested | Not tested | Not tested | Not tested | Not tested | Not tested |
| GuitarLab | Not tested | Not tested | Not tested | Not tested | Not tested | Not tested |
| ForgeKit | Not tested | Not tested | Not tested | Not tested | Not tested | Not tested |
| PDF Utils | Not tested | Not tested | Not tested | Not tested | Not tested | Not tested |
| Gazette Desk | Not tested | Not tested | Not tested | Not tested | Not tested | Not tested |

“Chromium CI emulation” is not a physical Android device or a substitute for testing Chrome, Edge, Firefox or Safari as separate browser/OS combinations. Project-note pages on the personal website are not the same as testing the linked applications themselves.

## Automated homepage evidence — 15 December 2026

The deployed homepage at commit `f9803b153fbbdb68eec4cea7e0663d599bc30914` passed [Responsive browser QA run #49614984515](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49614984515).

The workflow ran the responsive and WCAG 2.2 A/AA/keyboard scripts successfully in Chromium. The responsive script covered 320×800, 360×800, 390×844, 768×1024, 1024×900 and 1440×1000 CSS-pixel profiles, mobile navigation, theme persistence, all nine catalogue cards and project-note links, horizontal overflow, same-origin assets and browser errors. The accessibility script scanned 13 homepage/project-note states, including both homepage themes, the developer tools and command palette, and ran keyboard focus/activation checks.

The follow-up Phase 7 implementation was merged as `82d2fa4a452c3a58c13a6ab5b21d50336f7e0d37`. GitHub Pages deployment [#49617289275](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49617289275) and verification [#49617289245](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49617289245) passed. The expanded responsive/accessibility workflow [#49617413156](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/runs/49617413156) passed all six viewport profiles, WCAG 2.2 A/AA axe checks, keyboard checks and the new reduced-motion assertion. The script fails on any detected axe violation; the workflow passed. Its artifact retains the detailed report and incomplete/manual-review findings.

This remains automated Chromium evidence for the homepage and its project-note pages only. It does not establish accessibility or compatibility of the nine independently deployed applications, and does not replace manual assistive-technology or physical-device testing.

## Phase 7 implementation status

- WCAG 2.2 AA is the target for essential journeys, as documented in [PROJECT-QUALITY-STANDARD.md](./PROJECT-QUALITY-STANDARD.md).
- Homepage semantic landmarks, skip link, accessible theme naming, command-palette focus handling and keyboard flows are covered by existing automated tests.
- Homepage light/dark states are included in axe-core scans. Automated scans cannot decide every contrast or content-quality question; human review remains required.
- The shared stylesheet already honours `prefers-reduced-motion`; the Phase 7 branch adds a browser assertion for that behaviour.
- The Phase 7 branch adds a 320 CSS-pixel narrow-phone profile to the existing responsive suite. This result is pending CI and must not be described as passing until the run completes.
- Application-level audits, physical touch testing, manual keyboard review and screen-reader testing remain open for the linked products.

## Required test cases

### Personal website
- Initial load, semantic landmarks, skip link and navigation.
- Mobile menu, touch interaction and Escape/focus restoration.
- Light/dark theme and saved preference.
- FAQ, project links, command palette and developer tools.
- Keyboard navigation, visible focus and reduced-motion behaviour.
- 320px reflow, tablet and desktop layouts.
- 404 recovery route and service-worker update/reload behaviour.

### PixelForge Studio
- Create/import image; canvas editing; layer operations; undo/redo.
- Autosave and recovery after reload; export and reopen a PFS project.
- Keyboard alternatives for canvas tools and layer controls.
- Storage unavailable/quota exceeded; large-image warning and cancellation.
- Offline core editing after app-shell installation.

### PixelCutout
- Import and preview image; no-AI colour removal; AI model download/progress/retry.
- WebGPU path and WASM fallback; editor, undo/redo and export.
- Accessible progress/error announcements and keyboard alternatives for erase/restore controls.
- Low-memory, failed-download and offline states.

### Salary Calculator
- Main salary calculation and deductions; source notes/effective dates.
- Arrears, pay progression and other enabled planners.
- Labels, validation messages, error summaries and keyboard order for forms.
- Export/restore, print/PDF, small-screen layout and local/session data behaviour.
- Non-official and estimate limitations remain visible.

### React Metronome
- Start, stop and tempo adjustment using keyboard and touch.
- Accessible names/state for playback and tempo controls.
- Timing stability under background/tab changes; audio permissions/autoplay.
- Mobile responsive interaction and reduced-motion behaviour.

### MeshSpace
- Viewer navigation, model import, orbit/zoom and measurement/clipping tools.
- Keyboard alternatives for pointer-only 3D interactions.
- Accessible names for toolbar controls and announcements for import/export states.
- Touch, orientation, narrow layout and reduced-motion behaviour.

### GuitarLab
- Main instrument/learning interactions and any audio controls.
- Keyboard access, focus order, control names and status announcements.
- Touch targets, small-screen layout and audio permission feedback.

### ForgeKit
- Documentation navigation, headings, search and copy-code controls.
- Keyboard operation, focus visibility, skip navigation and responsive reading layout.
- Contrast, code-block overflow and reduced-motion behaviour.

### PDF Utils
- File selection, operation controls and progress/error states.
- Keyboard access and accessible names for all PDF actions.
- Screen-reader announcements for processing, completion and failure.
- Narrow-screen controls, zoom/reflow and accessible result previews.

### Gazette Desk
- Search, filters, result lists, record detail and PDF reader.
- Keyboard access, labelled controls and search/result status announcements.
- Responsive tables/readers, zoom/reflow and focus handling.

## Evidence to record for each run

| Field | Required value |
| --- | --- |
| Application version | Release/tag or tested commit SHA |
| Test date | ISO date |
| Device | Exact model or representative environment |
| Operating system | Version |
| Browser | Name and full version |
| Workflow | Specific test cases completed |
| Result | Pass / Partial / Fail |
| Known limitation | Reproducible detail or None observed |
| Evidence | CI run, screenshot or concise test notes |

Do not infer support from browser brand alone. Record WebGPU, file-system, service-worker, storage or audio API support separately where it affects a feature.
