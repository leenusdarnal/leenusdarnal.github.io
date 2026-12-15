# Homepage architecture

**Status:** Current-state architecture  
**Repository:** `leenusdarnal/leenusdarnal.github.io`  
**Production:** [GitHub Pages](https://leenusdarnal.github.io/)

## Purpose and system boundary

This repository builds a static personal homepage and curated project directory. It owns the homepage, project notes, catalogue metadata, static assets, documentation, and workflows that test or publish this site.

It does **not** own the runtime, data, authentication, hosting, or release process of linked applications. A project link is a visitor-initiated navigation to a separately operated system. The homepage's successful build or availability does not certify a linked application's correctness, security, privacy, or availability.

## Runtime and build architecture

- **Application framework:** SvelteKit with Svelte 5.
- **Styling/build integration:** Tailwind CSS 4 through the Vite plugin.
- **Rendering:** SvelteKit static adapter; public routes are prerendered to static files. The adapter emits `404.html` as the static-host fallback.
- **Content source:** `src/lib/projects.ts` is the shared project catalogue used by homepage cards and generated project detail routes.
- **Site configuration:** `src/lib/personal-space.config.ts` contains centralised site identity/content configuration.
- **Routes:** `src/routes/+page.svelte` composes the homepage; `src/routes/projects/[slug]/` generates catalogue-backed project notes.
- **Assets:** `static/` contains public static assets; project preview tooling captures authentic remote interfaces and prepares local responsive variants.
- **Tests:** Node's built-in test runner executes `tests/*.test.js` against generated output; scripts under `scripts/` provide targeted link, browser, preview and audit checks.

The browser receives generated HTML, CSS, JavaScript and static assets. No homepage application server, database, or runtime content API is required to render the catalogue.

## Delivery path

1. A change is developed on a branch and reviewed in a pull request.
2. Pull-request verification installs from the lockfile, audits high-severity dependency advisories, runs Svelte checks, builds the static site, checks generated internal links and runs generated-site smoke tests.
3. A push to `main` triggers the GitHub Pages workflow.
4. The workflow repeats build checks, uploads the `build/` artifact, then publishes it to the `github-pages` environment.
5. Separate workflows perform responsive/accessibility browser QA, Lighthouse review, linked-site monitoring, preview capture and a source-pattern privacy scan.

GitHub Pages is the sole production target for this repository. No Vercel deployment or hosting parity is intended.

## Data and trust boundaries

- The catalogue is repository content compiled into the static site. Commit timestamps are dated snapshots, not live visitor-time GitHub API data.
- Browser-local settings and editor state belong to the relevant homepage feature; see [Privacy and data boundaries](./PRIVACY-AND-DATA-BOUNDARIES.md).
- The homepage does not proxy, embed, or certify the linked apps' internal data processing merely by linking to them.
- External project URLs and model/CDN hosts are dependencies outside this repository's operational control.
- GitHub Actions permissions and deployment credentials are governed by workflow-level permissions and GitHub's Pages environment.

## Change guidance

Preserve the static-first architecture and existing route/component structure. Add a backend, database, analytics pipeline, or new production host only after a separately approved requirement and architecture decision. Keep project facts in the shared catalogue rather than duplicating them in page components.
