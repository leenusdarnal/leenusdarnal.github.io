# Project catalogue standard

**Owner:** Homepage repository  
**Catalogue source:** `src/lib/projects.ts`  
**Snapshot date:** 29 December 2026

This document defines how the homepage records project identity, lifecycle, repository activity, destination verification and project-specific follow-up. The catalogue is curated; it is not a mirror of every repository owned by the maintainer.

## Required metadata

Every catalogue record must contain:

- `slug`: stable, URL-safe identity used by the prerendered project route.
- `name`, `type`, `description`, `audience`, `firstAction`: visitor-facing project information.
- `live` and `source`: explicit destinations. Do not infer a deployment URL from a repository name.
- `lifecycle`: one of the controlled states below.
- `lastCommitAt`: timestamp of the latest commit on the linked repository's default branch, in UTC.
- `lastCommitCheckedAt`: date the commit timestamp was queried.
- `lastVerifiedAt`: date the homepage's live destination was checked, or `null` when no current check is recorded.
- `verificationNote`: exact scope and material limits of the latest check; never imply that a page load certifies privacy, security, feature completeness or correctness.
- `updates`: dated source events with a commit summary and a direct commit URL.
- `caseStudy.nextSteps`: project-specific follow-up, where a meaningful next step is known.

## Lifecycle definitions

| Value | Meaning | Presentation rule |
| --- | --- | --- |
| `live-app` | A public application destination is listed. | Do not imply every feature or runtime property has been independently tested. |
| `early-access` | A public application exists but is incomplete or explicitly in MVP/early access. | Keep feature gaps and release limitations visible. |
| `research-preview` | A public research interface is available with material completeness or operational caveats. | Preserve independent-service disclaimers and source-of-record guidance. |
| `guide` | The destination is documentation or an engineering guide, not an application. | Use a reading action, not “Launch App”. |

Lifecycle is a catalogue classification, not a real-time availability signal. Availability is reported separately by the monitoring workflow.

## Verification rules

1. Check the exact `live` destination and `source` repository; do not derive URLs.
2. Record `lastVerifiedAt` only after the exact homepage destination has been checked; a fresh HTTP response is an availability observation, not proof of an interactive workflow. Describe any browser interaction check specifically in `verificationNote`.
3. A monitoring HTTP response is an availability observation, not an interaction, privacy or security audit.
4. Use `null` for an unknown verification date. Never backdate or infer a check.
5. Keep known privacy, fidelity, archive-completeness and domain-specific correctness gaps in the case study and verification note.
6. The current commit timestamps are a snapshot queried on 29 December 2026 from each linked repository's default branch. Refresh them during each catalogue review; they are not fetched dynamically for site visitors.

## Update history and project roadmaps

- `updates` records source-control events, not product-release claims. Each entry links directly to its commit.
- Append a new event when the linked repository has a newer default-branch commit. Keep the most useful recent entries; do not manufacture release notes from commit dates.
- Use `caseStudy.nextSteps` for project-specific roadmap items. Keep them actionable and grounded in repository evidence or a recorded verification gap.
- Do not add speculative milestones. If no useful next step is known, omit the field rather than inventing one.
- The homepage's dated “Recent improvements” section remains the site-level implementation history; it is not a substitute for per-project source activity.

## Catalogue maintenance procedure

1. Review the curated set of projects and confirm that each still belongs on the homepage.
2. Query each linked repository's default-branch latest commit and record its UTC timestamp.
3. Check live and source destinations; update the lifecycle only when the evidence supports a change.
4. Record the verification date and precise scope, or leave it `null`.
5. Append the latest source event and review project-specific next steps.
6. Run `npm ci`, `npm run check`, `npm run build` and `npm test`.
7. Inspect the generated homepage order and every affected project detail page.
8. Deploy through the GitHub Pages workflow only, then verify the deployed pages before updating verification dates.

## Current catalogue snapshot

All eight project records have a lifecycle classification, source-activity snapshot, verification scope and latest commit event. All eight live destinations returned HTTP 200 in the 29 Dec 2026 availability check. This does not certify their workflows, privacy, security, accessibility or feature completeness. This snapshot does not certify linked applications' runtime privacy, accessibility, legal correctness or operational readiness.
