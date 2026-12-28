# Leenus Darnal — Personal Website

A personal homepage and maker's notebook built with SvelteKit, Svelte 5 and Tailwind CSS 4. It collects useful tools, side projects and experiments. The site is prerendered as static files and published to GitHub Pages. GitHub Pages is the sole intended production host for this repository; no Vercel deployment is planned.

## Live website

- **GitHub Pages:** https://leenusdarnal.github.io/

## Source code

- **GitHub repository:** https://github.com/leenusdarnal/leenusdarnal.github.io

## Stack

- SvelteKit
- Svelte 5
- Tailwind CSS 4 with the Vite plugin
- Self-hosted Inter and Fira Code WOFF2 font assets bundled at build time through Fontsource
- SvelteKit static adapter
- Node's built-in test runner for generated-site smoke tests

## Agent guidance

Repository-specific contribution and automation constraints are documented in [AGENTS.md](./AGENTS.md). These instructions apply only to this homepage repository; linked project repositories remain read-only.

[ForgeKit design-method adoption](./docs/FORGEKIT-DESIGN-ADOPTION.md) explains which ForgeKit design practices are applied to this homepage and how they complement—not replace—the approved homepage design brief and existing visual system.

## Development

```sh
npm ci
npm run dev
```

Use npm ci for clean local installs and CI. Run npm install only when intentionally changing dependencies, then commit package.json and package-lock.json together.

## Production checks

Run these in order so the smoke tests inspect the generated static site:

```sh
npm run check
npm run build
npm test
```

GitHub Actions runs the checks on pull requests and pushes to main. After a successful build and test run, the Pages workflow publishes the generated build/ directory to GitHub Pages. GitHub Pages is the sole intended and configured production deployment target for this website. Vercel deployment and hosting parity are out of scope.

## Quality and maintenance

A scheduled and manually triggerable Lighthouse workflow audits the published GitHub Pages site for performance, accessibility, best practices and SEO. The report is retained as a GitHub Actions artifact. A Playwright workflow checks five responsive viewport profiles, theme/navigation behaviour, homepage same-origin image/resource loading, axe-core WCAG 2.2 A/AA scans and keyboard navigation. These automated Chromium checks do not replace physical-device or manual screen-reader testing.

The daily site monitor checks the personal homepage and linked demos. Each run now writes a UTC timestamp, per-site HTTP result and summary to the GitHub Actions job summary. A successful check is an observation at that time, not a continuous availability guarantee.

The **Linked application privacy source audit** workflow scans source patterns in PixelForge Studio, PixelCutout and the Salary Calculator monthly, on relevant main-branch updates, or on manual dispatch. It records exact app commit SHAs and uploads a redacted candidate-findings report for 90 days. This is a static review aid, not a runtime privacy certification; clean-profile network and storage checks remain required. The separate clean-profile runtime audit inventories initial-load requests and browser-storage names for all eight featured applications, follows selected public routes in GuitarLab and PDF Utils, and exercises synthetic workflows in PixelForge Studio, PixelCutout and the Salary Calculator. Its route observations are metadata-only and do not certify file fidelity, archive completeness, educational correctness or deployment-to-source identity. The [project-preview asset pipeline](./docs/PROJECT-PREVIEW-ASSET-PIPELINE.md) documents how authentic project screenshots are served responsively in AVIF/WebP with original-image fallbacks.

The active [homepage engineering blueprint and phased implementation plan](./docs/HOMEPAGE-ENGINEERING-BLUEPRINT-2026-12-14.md) reconciles the current implementation, verified work, outstanding CI failures and next homepage-only delivery slices using the ForgeKit outcome-to-evidence method. The [approved homepage design brief and roadmap](./docs/HOMEPAGE-DESIGN-BRIEF-AND-ROADMAP-2026-11-19.md) records the ten confirmed design decisions and phased implementation plan. The [Refactoring UI redesign record](./docs/REFRACTORING-UI-REDESIGN-2026-11-22.md) documents the visual system and implementation principles applied in this pass. The [project catalogue standard](./docs/PROJECT-CATALOGUE-STANDARD.md) defines lifecycle labels, commit snapshots, destination verification, latest source updates and per-project next steps.

The Phase 3 [architecture overview](./docs/ARCHITECTURE.md), [development and operations guide](./docs/DEVELOPMENT-AND-OPERATIONS.md), [privacy and data boundaries](./docs/PRIVACY-AND-DATA-BOUNDARIES.md), [project handover](./docs/PROJECT-HANDOVER.md) and [architecture decision records](./docs/decisions/) explain how the static site is built, reviewed, published and maintained. These documents describe the homepage repository only; they do not certify linked applications.

The [homepage implementation handoff](./docs/HOMEPAGE-IMPLEMENTATION-HANDOFF.md) is the resume-first checklist for the next session: it records the verified baseline, remaining work, evidence links and exact restart sequence. The master [ecosystem implementation roadmap](./docs/ECOSYSTEM-IMPLEMENTATION-ROADMAP.md) tracks work across this site and connected applications. The [shared project quality standard](./docs/PROJECT-QUALITY-STANDARD.md) defines release expectations. Supporting registers cover [homepage improvements](./docs/HOMEPAGE-IMPROVEMENT-ROADMAP.md), [privacy review](./docs/PROJECT-PRIVACY-REVIEW.md), [browser compatibility](./docs/BROWSER-COMPATIBILITY.md) and [licensing/attribution](./docs/PROJECT-LICENSING-INVENTORY.md). Security reporting guidance is in [SECURITY.md](./SECURITY.md).

## Homepage experience

The homepage serves both tool users and curious developers: visitors can open practical projects directly, while implementation notes and optional diagnostics remain available. The hero provides direct shortcuts to tools, project updates and privacy information, plus quick links to three featured applications. It is not a résumé or job-search portfolio. Its light/dark theme follows the saved preference or system setting, and the browser theme colour tracks the active theme. Social sharing uses a dedicated 1200 × 630 PNG preview image.

The homepage keeps project discovery filter-free and includes a short FAQ for privacy, offline use and salary-estimate limitations. The privacy review distinguishes repository documentation from independent runtime verification; do not treat README statements as a network audit.

## Project notes

The site has dedicated project notes for PixelForge Studio, MeshSpace, Sikkim Government Salary Calculator, PixelCutout, GuitarLab, ForgeKit, PDF Utils and Gazette Desk. Gazette Desk is an owner-approved public research preview, not an official government service; its indexed metadata archive is not certified complete and each record must be checked against the original official Gazette PDF. MeshSpace is presented as a live 3D model viewer; its notes document supported model formats, unit caveats, device-local storage and clipping limits. GuitarLab is linked to its Cloudflare Workers application and its repository-backed case study records the documented local-first learner-data model and curriculum-review caveats. ForgeKit is a guide-first engineering methodology, not a runnable application or code generator. The source-only experiments include Breadit, Chirp and ROFC Web Hub, plus Bible Study as a documentation-only product and architecture project; no live app is implied for those repositories.

## Site quality

- Semantic page landmarks, keyboard skip link, visible focus styles and reduced-motion support.
- Descriptive project highlights and accessible labels for the project cards and theme control.
- Canonical URL, Open Graph/Twitter metadata with a PNG social preview, Person/Website structured data, sitemap and robots file.
- Theme-aware browser chrome, system theme detection, persistent theme preference and an Apple touch icon.
- Inter and Fira Code are bundled locally; the published site does not request Google Fonts at runtime.
- A root-scoped service worker adds Cross-Origin-Opener-Policy: same-origin and Cross-Origin-Embedder-Policy: credentialless to same-origin document navigations. After it takes control, the runtime inspector offers a one-time reload to activate cross-origin isolation; no HTML is cached by the worker.

## Configuration publishing

The Personal Space editor saves drafts only in the current browser and can export a JSON file. To publish an approved draft, open **Actions → Publish Personal Space configuration → Run workflow**, paste the exported JSON into the config_json input (minified JSON is easiest), and run it. The workflow validates the supported fields, updates only the allow-listed values in src/lib/personal-space.config.ts, and opens a pull request. It does not deploy directly or accept arbitrary code. Review the pull request and its checks before merging; the normal GitHub Pages workflow then deploys the approved change.

The workflow requires repository write access and uses a short-lived, least-privilege GITHUB_TOKEN. Drafts are not sent anywhere until you explicitly run the workflow.

## Publishing and project previews

The PixelForge case study includes a before/after comparison control. Choose your own original and edited images; the preview uses temporary browser object URLs only, applies a 20 MB per-image limit, and never uploads or stores the files.

The homepage uses authentic screenshots captured from all nine featured live applications. After a successful GitHub Pages deployment, the `Capture live project preview screenshots` workflow opens each configured application in Chromium, captures its real interface, regenerates responsive AVIF/WebP variants at 480, 768, 1200 and 1440 pixels, and commits the refreshed source images and derivatives. Targets fail independently and retain their last-known-good image when a linked app is unavailable. The homepage serves these previews from same-origin static assets; screenshots are visual references, not proof of app functionality, privacy or availability. The [project preview asset pipeline](./docs/PROJECT-PREVIEW-ASSET-PIPELINE.md) documents all nine targets and the refresh process.

An RSS 2.0 feed is available at [/feed.xml](https://leenusdarnal.github.io/feed.xml). Unknown routes use a custom recovery page and the static 404.html fallback.
