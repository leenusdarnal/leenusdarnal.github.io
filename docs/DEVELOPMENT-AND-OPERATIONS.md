# Development and operations guide

## Requirements

- Git
- Node.js 24 (the GitHub Actions workflows use Node 24)
- npm

## Local setup

```sh
git clone https://github.com/leenusdarnal/leenusdarnal.github.io.git
cd leenusdarnal.github.io
npm ci
npm run dev
```

Vite prints the local development URL. Stop the server with Ctrl+C.

## Validation commands

Run from the repository root:

```sh
npm run check
npm run build
node scripts/check-static-links.js
npm test
```

Run `npm run check` for Svelte/type diagnostics. `npm run build` generates the static site in `build/`. The static-link script and `npm test` inspect generated output, so run them after the build. For a production-like local preview, run `npm run preview` after a successful build.

For a clean dependency install use `npm ci`. If dependencies intentionally change, update and commit `package.json` and `package-lock.json` together.

## Pull request workflow

1. Confirm the current `main` branch and inspect existing open pull requests/issues.
2. Create a focused branch for one coherent change.
3. Make the smallest change that meets its acceptance criteria.
4. Run the relevant checks locally; add a regression test for changed behaviour or content contracts.
5. Open a pull request against `main`; review the diff and wait for required workflow results.
6. Do not merge until the repository owner explicitly approves.
7. After merge, inspect the main-branch verification and Pages deployment runs. Check the live site when the change affects published content or behaviour.

Pull requests are not production deployments. After merge, confirm the Pages deployment corresponds to the reviewed main SHA, then inspect responsive QA, Lighthouse and preview capture as separate post-deploy evidence.

## Production deployment

The only production path is `.github/workflows/deploy.yml`:

- Trigger: push to `main`, or an owner-initiated manual workflow dispatch.
- Build: Node 24, `npm ci`, high-severity npm audit, Svelte check, static build, generated internal-link check, browser-QA syntax checks and generated-site smoke tests.
- Publish: upload `build/` as a Pages artifact and deploy it to the `github-pages` environment.

Monitor the workflow at [GitHub Actions](https://github.com/leenusdarnal/leenusdarnal.github.io/actions/workflows/deploy.yml). A successful job is evidence for that workflow run and commit; it is not a guarantee about linked applications.

## Rollback / recovery

1. Identify the last known-good main commit and the change that caused the regression.
2. Revert the offending commit (or merge a focused revert pull request) rather than force-pushing shared history.
3. Review and merge the revert through the normal owner-approved process.
4. Confirm the main-branch Pages build and deployment succeed.
5. Re-open the affected production route and check the reported regression.
6. Record the incident, affected commit, recovery commit and verification evidence in the handoff.

If a Pages deployment fails, inspect the build/deploy job logs and artifact step before retrying. Do not switch to a different host as an emergency workaround.

## Operational workflows

| Workflow | Purpose | Evidence boundary |
| --- | --- | --- |
| Build and deploy | Build and publish GitHub Pages | Verifies the homepage build/release path |
| Verify SvelteKit site | PR/push checks | Verifies code/build/generated-site checks in that run |
| Responsive browser QA | Chromium viewport, interaction, axe and keyboard checks | Does not replace physical-device or manual assistive-technology review |
| Lighthouse quality audit | Lab performance/accessibility/best-practice/SEO audit | Lab results are not field Core Web Vitals |
| Daily site monitor | Timestamped HTTP checks for the homepage, nine linked apps, nine project-note routes, sitemap, robots, RSS, custom 404 document, five new responsive preview assets and unknown-route 404 behaviour | Homepage and external apps are reported separately; point-in-time checks are not continuous uptime monitoring |
| Capture project previews | Refresh authentic project screenshots | Screenshot presence is not feature or privacy verification |
| Linked-app privacy source audit | Scan candidate source patterns in linked repositories | Static source scan only; not runtime network/storage certification |

## Routine maintenance

- Review dependency advisories and update dependencies deliberately.
- Refresh project commit snapshots and destination verification dates during catalogue review.
- Recheck external links and project maturity claims before publishing changes.
- Review workflow permissions, action pins and artifact retention when workflows change.
- Keep screenshots authentic and note capture dates; do not replace failed captures with invented imagery.
- Keep unresolved privacy, accessibility, correctness and external-project release gates visible in the handoff.
