# ADR-0002: Use one typed project catalogue as the source of truth

- **Status:** Accepted
- **Date:** 2026-12-15
- **Decision owners:** Repository maintainer

## Context

Project cards, project detail routes, lifecycle labels, links, repository activity and verification notes must agree. Duplicated project facts drift and can cause a page to overstate a project's maturity.

## Decision

Maintain curated project records in `src/lib/projects.ts`. Generate homepage cards and prerendered project detail pages from those records. Follow [Project Catalogue Standard](./../PROJECT-CATALOGUE-STANDARD.md) for lifecycle, commit snapshot and verification metadata.

## Consequences

- A catalogue change updates all generated presentations from one record.
- Metadata changes are reviewable and regression-testable.
- Commit activity is a dated snapshot and must be refreshed during catalogue review; it is not a live API sort.
- A recorded destination check describes only the observed URL and scope at its recorded time.
- Do not add every repository automatically; curation remains intentional.

## Reconsider when

The catalogue becomes too large or complex for the current typed module, or a real editorial workflow requires a different source. Any migration must preserve a single canonical source and generated-route tests.
