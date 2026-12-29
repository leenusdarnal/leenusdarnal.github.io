# ForgeKit design-method adoption

**Status:** Adopted as the working design method for homepage interface changes  
**Scope:** `leenusdarnal/leenusdarnal.github.io` only  
**Last reviewed:** 29 December 2026  
**Authority:** The homepage's owner-approved design brief, existing implementation and repository instructions remain authoritative. This record adapts selected ForgeKit methods; it does not copy ForgeKit's site design or replace the existing visual system.
**Live implementation tracker:** [Homepage audit and roadmap issue #269](https://github.com/leenusdarnal/leenusdarnal.github.io/issues/269) records current status and evidence; this document remains the adopted design-method reference.

## Why this adoption

The homepage serves two connected visitor goals: use a practical tool, or understand and inspect a project. It needs to remain a calm, minimal, editorial experience rather than becoming a dense developer dashboard or a generic portfolio template.

The existing [homepage design brief](./HOMEPAGE-DESIGN-BRIEF-AND-ROADMAP-2026-11-19.md) and [Refactoring UI redesign record](./REFRACTORING-UI-REDESIGN-2026-11-22.md) remain the project-specific design baseline. They record the hybrid audience, typography-led identity, slate/emerald character, adaptive navigation, concise project presentation, progressive detail and restrained motion. This adoption adds a repeatable way to make and verify future design decisions.

## Selected ForgeKit practices

### 1. Start from a visitor task

For each affected surface, write a short task statement before selecting a layout or component. Identify the visitor, their immediate goal, the information needed, the primary action, the next step and constraints such as viewport, input mode, accessibility and connectivity.

Treat the homepage as a mixed experience:
- **Use a tool:** make the destination and first useful action easy to identify.
- **Explore a project:** make purpose, lifecycle, authentic preview and next step easy to scan.
- **Inspect engineering details:** keep deeper implementation and diagnostics available without letting them dominate the first-time visitor path.

Do not invent user research. Label assumptions and validate high-impact choices.

### 2. Establish hierarchy by subtraction

Use the smallest number of visual signals needed to make priority clear:
- Primary: page purpose and the most useful visitor action.
- Secondary: project context and common supporting paths.
- Tertiary: technical metadata, optional detail and infrequent actions.

Before adding an accent, badge, button, border, shadow or section, identify what should become quieter or disappear. Prefer clear position, typography, spacing and grouping over decoration. A screen should not give every item equal emphasis.

### 3. Preserve and reuse the existing design system

- Reuse the current semantic theme tokens, type roles, spacing conventions, component patterns and local assets.
- Keep the approved typography-only identity and restrained slate/emerald character unless a new direction is explicitly approved.
- Use semantic color roles for canvas, surface, text, muted text, borders, action, focus and status; verify the actual foreground/background pairs in light and dark themes.
- Keep body text readable and long-form content to a comfortable measure. Use existing font assets and respect their bundled/licensed provenance.
- Use spacing to express relationships: tight for labels and controls, moderate for related groups, larger for distinct sections. Do not add whitespace simply to make the page sparse.
- Use surfaces, borders and shadows only when they communicate a real grouping, boundary or elevation relationship. Do not wrap every paragraph or group in a card.

This record intentionally does not restate exact CSS values. Confirm current values in the source before changing them.

### 4. Make progressive disclosure purposeful

Keep the first view concise, but do not hide essential information:
- Keep launch, source and project-note destinations discoverable.
- Place secondary architecture, implementation and diagnostic detail behind clearly labelled disclosures when that improves scanning.
- Use tabs only for genuinely parallel views that users may switch between; preserve clear labels, selected state, keyboard operation and responsive behavior.
- Do not use hover-only controls, or force users through multiple layers to reach a common task.
- Retain the filter-free primary project discovery decision. Do not add filters or categories merely because a collection component supports them.

### 5. Choose components by interaction contract

Before adding or changing a component, define its purpose, content, applicable states, keyboard/touch behavior, responsive behavior, validation and failure/recovery behavior. Prefer native semantic HTML and existing components. Do not add a component library or dependency for a small local interaction.

For menus, disclosures, dialogs and command-palette interactions, verify focus entry/return, Escape behavior where applicable, accessible names, expanded/selected state and touch operation.

### 6. Treat all states and real content as design

Review applicable default, focus, active, expanded/collapsed, loading, empty, error, success and disabled states. Use realistic project names, long descriptions, missing values and actual screenshots in review; placeholder content can conceal overflow and hierarchy problems.

For errors, explain what happened and what can be done next. For empty states, distinguish no content from no results or unavailable data. Do not show controls that cannot yet help.

### 7. Make responsive behavior intentional

Do not shrink a desktop composition mechanically. At each relevant width, decide what remains visible, what stacks or reorders, what becomes a disclosure, and how primary actions remain discoverable. Preserve zoom and text resizing.

For substantial interface changes, record a small verification matrix covering:
- affected route or page template;
- meaningful narrow, typical and wide content widths (including widths around changed breakpoints);
- relevant UI states and realistic content;
- keyboard, focus, touch, theme and reduced-motion behavior;
- browser, viewport and evidence type.

A source rule or screenshot is not proof of rendered behavior. Mark untested routes, widths, devices or assistive-technology combinations **Not tested**.

### 8. Use motion and imagery with restraint

- Motion must explain a state change or relationship, remain interruptible where appropriate and respect `prefers-reduced-motion`.
- Keep the interface fully usable without animation.
- Prefer authentic homepage-owned project captures, logos and icons. Preserve source masters and fallbacks.
- Check image crop, focal point, responsive rendering, alternative text, licensing and provenance.
- Never fabricate project previews or imply that a screenshot proves an application's functionality, privacy or availability.

### 9. Work in thin design-and-build slices

For substantial UI work, begin with one representative visitor task and a bounded end-to-end improvement. Validate the rendered result before generalizing it into shared components or tokens. Do not redesign the entire shell before the task proves the need.

Use the sequence:

`TASK → OBSERVATION → DESIGN DECISION → ACCEPTANCE CRITERION → IMPLEMENTATION → BROWSER REVIEW → ACCESSIBILITY REVIEW → RELEASE EVIDENCE`

Separate automated tests, browser observations, visual critique, physical-device testing and manual assistive-technology review. A passing build or axe scan does not certify visual quality or screen-reader usability.

## Anti-goals

- Copying ForgeKit's documentation-site visual style, colours, layouts or components.
- Turning the homepage into a dense dashboard, résumé, or long personal biography.
- Adding decorative metrics, gradients, extra cards, badges, labels, filters or animations without a visitor need.
- Hiding core actions or important project facts behind hover, tabs or developer diagnostics.
- Replacing authentic project imagery with generic illustrations or invented screenshots.
- Introducing new dependencies or a second design-system source of truth without demonstrated need.
- Treating automated checks as physical-device, manual screen-reader, linked-app privacy or product-correctness certification.

## ForgeKit source guidance

These are method references, not copied project assets or mandatory implementation dependencies:

- [Agent Design Guide](https://github.com/leenusdarnal/ForgeKit/blob/main/docs/AGENT-DESIGN-GUIDE.md) — task path, inspection, evidence labels, authority and verification.
- [Design Playbook](https://github.com/leenusdarnal/ForgeKit/blob/main/docs/DESIGN-SYSTEM-GUIDE.md) — hierarchy, spacing, typography, semantic colour, surfaces, components, states, responsive behavior, motion and imagery.
- [Interface Design and Data Visualization Guide](https://github.com/leenusdarnal/ForgeKit/blob/main/docs/INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md) — information architecture, progressive disclosure, interaction feedback, accessibility and diagram/chart integrity.
- [Project Design Specification Standard](https://github.com/leenusdarnal/ForgeKit/blob/main/docs/DESIGN-SPECIFICATION-STANDARD.md) — evidence, tokens, component contracts, themes and maintenance.

## Change history

| Date | Change |
|---|---|
| 29 December 2026 | Adopted selected ForgeKit design methods while preserving the homepage's existing approved design direction and implementation constraints. |
