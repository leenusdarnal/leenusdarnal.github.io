# ADR-0003: GitHub Pages is the only production host

- **Status:** Accepted
- **Date:** 2026-12-15
- **Decision owners:** Repository maintainer

## Context

The repository uses SvelteKit static output and has an established GitHub Actions build-and-deploy workflow. A second host would create additional configuration, credentials, release paths and opportunities for production drift without a demonstrated requirement.

## Decision

Publish the homepage only through the repository's GitHub Pages workflow. The workflow deploys the generated `build/` artifact to the `github-pages` environment. Do not add Vercel or another production target for this site.

## Consequences

- `main` is the production publishing branch.
- Pull requests validate but do not publish.
- The GitHub Pages workflow and environment are the authoritative release path.
- Rollback means reverting the offending change through Git and allowing the normal Pages workflow to publish the known-good main state.
- Linked applications may use their own hosts; this decision applies only to this homepage repository.

## Reconsider when

The owner explicitly changes the hosting requirement and approves a documented migration plan, security review, DNS plan, rollback plan and updated operational checks.
