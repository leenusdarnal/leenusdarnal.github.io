# ADR-0001: Keep the homepage static-first with SvelteKit

- **Status:** Accepted
- **Date:** 2026-12-15
- **Decision owners:** Repository maintainer

## Context

The site is a personal homepage, curated project catalogue and set of project notes. Its content is version-controlled and can be rendered at build time. It does not require visitor-specific server data, authenticated sessions, or a persistent application database.

## Decision

Keep SvelteKit, Svelte 5 and Tailwind CSS 4 with the SvelteKit static adapter. Prerender public routes and publish generated assets. Keep the project catalogue as repository-owned content.

## Consequences

- Hosting remains simple and compatible with GitHub Pages.
- Pages can be served without a homepage application server or runtime database.
- Content changes are reviewed through Git and pull requests.
- Dynamic server-only features are not available without a deliberate architecture change.
- External projects remain separate systems; static generation does not verify their runtime behaviour.

## Reconsider when

A concrete visitor requirement cannot be met responsibly with static content and browser-local behaviour, and the maintainer explicitly approves the added operational, privacy and security costs.
