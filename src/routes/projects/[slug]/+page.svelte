<script>
  import { personalSpaceConfig } from '../../../lib/personal-space.config';
  import ImageComparison from '../../../lib/ImageComparison.svelte';
  import ProjectQuickStart from '../../../lib/ProjectQuickStart.svelte';
  import ProjectPreviewImage from '../../../lib/ProjectPreviewImage.svelte';

  let { data } = $props();
  let project = $derived(data.project);

  /** @param {Record<string, string>} value */
  function serializeJsonLd(value) {
    return JSON.stringify(value).replace(/[<>&\u2028\u2029]/g, (character) =>
      '\\u' + character.charCodeAt(0).toString(16).padStart(4, '0')
    );
  }

  let projectStructuredData = $derived(
    project
      ? serializeJsonLd({
          '@context': 'https://schema.org',
          '@type': project.slug === 'forgekit' ? 'TechArticle' : 'SoftwareApplication',
          name: project.name,
          description: project.caseStudy.summary,
          url: project.live,
          applicationCategory: project.caseStudy.category,
          codeRepository: project.source
        })
      : null
  );
</script>

<svelte:head>
  <title>{project ? `${project.name} — ${personalSpaceConfig.identity.name}` : `Project not found — ${personalSpaceConfig.identity.name}`}</title>
  <meta name="description" content={project?.caseStudy.summary ?? `Project details from ${personalSpaceConfig.identity.name}.`} />
  <meta name="author" content={personalSpaceConfig.site.author} />
  {#if project}
    <meta property="og:type" content="article" />
    <meta property="og:title" content={`${project.name} — ${personalSpaceConfig.identity.name}`} />
    <meta property="og:description" content={project.caseStudy.summary} />
    <meta property="og:image" content={personalSpaceConfig.site.projectSocialImage.url} />
    <meta property="og:image:type" content={personalSpaceConfig.site.projectSocialImage.type} />
    <meta property="og:image:alt" content={personalSpaceConfig.site.projectSocialImage.alt} />
    <meta name="twitter:card" content={personalSpaceConfig.site.twitterCard} />
    <meta name="twitter:title" content={`${project.name} — ${personalSpaceConfig.identity.name}`} />
    <meta name="twitter:description" content={project.caseStudy.summary} />
    <meta name="twitter:image" content={personalSpaceConfig.site.projectSocialImage.url} />
    <link rel="canonical" href={`${personalSpaceConfig.site.url}projects/${project.slug}/`} />
{@html '<script type="application/ld+json">' + projectStructuredData + '</script>'}
  {/if}
</svelte:head>
<div class="mx-auto min-h-screen w-full max-w-5xl px-4 py-6 sm:px-8 sm:py-10 lg:px-10">
  <a href="#project-main" class="sr-only fixed left-4 top-4 z-50 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] shadow-lg focus:not-sr-only focus:outline-2 focus:outline-offset-4 focus:outline-[var(--ink)]" style="color: var(--accent-contrast)">Skip to project content</a>
  <header class="detail-header -mx-4 flex items-center justify-between border-b border-[var(--line)] px-4 pb-5 pt-2 sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10">
    <a href="/" class="flex items-center gap-3 text-sm font-semibold no-underline">
      <span aria-hidden="true" class="grid size-9 place-items-center rounded-full bg-[var(--accent)] font-black text-[var(--accent-contrast)]" style="color: var(--accent-contrast)">{personalSpaceConfig.identity.monogram}</span>
      {personalSpaceConfig.identity.name}<span class="text-[var(--accent)]">.</span>
    </a>
    <a href="/#work" class="inline-flex min-h-11 items-center rounded-full border border-[var(--line)] px-4 text-sm text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--ink)]">All projects</a>
  </header>

  {#if project}
    <main id="project-main" class="min-w-0 py-14 sm:py-20">
      <a href="/#work" class="text-sm font-medium text-[var(--muted)] transition hover:text-[var(--accent)]">← Back to projects</a>
      <p class="mt-12 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">{project.number} / {project.caseStudy.category}</p>
      <h1 class="mt-4 max-w-4xl text-[clamp(2.7rem,9vw,5.8rem)] font-semibold leading-[0.96] tracking-[-0.075em]">{project.name}<span class="text-[var(--accent)]">.</span></h1>
      <p class="mt-7 max-w-3xl text-xl leading-relaxed tracking-[-0.03em] text-[var(--muted)] sm:text-2xl">{project.caseStudy.summary}</p>
      <section class="mt-7 grid gap-3 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5 text-sm sm:grid-cols-2" aria-label="Project lifecycle and verification">
        <div>
          <p class="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">Lifecycle</p>
          <p class="mt-1 font-semibold capitalize">{project.lifecycle.replaceAll('-', ' ')}</p>
        </div>
        <div>
          <p class="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">Latest repository commit</p>
          <p class="mt-1"><time datetime={project.lastCommitAt}>{project.lastCommitAt.slice(0, 10)}</time> <span class="text-[var(--muted)]">(snapshot checked {project.lastCommitCheckedAt})</span></p>
        </div>
        <div>
          <p class="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">Last homepage verification</p>
          <p class="mt-1">{project.lastVerifiedAt ?? 'Not yet verified'}</p>
        </div>
        <p class="text-[var(--muted)] sm:col-span-2">{project.verificationNote}</p>
      </section>

      <div class="mt-10 flex flex-wrap gap-3">
        {#if project.live}
          <a href={project.live} target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition hover:-translate-y-0.5" style="color: var(--accent-contrast)">{project.slug === 'forgekit' ? 'Read the guide ↗' : project.slug === 'pdf-utils' ? 'Open workspace ↗' : project.slug === 'gazette-desk' ? 'Search Gazettes ↗' : 'Open project ↗'}</a>
        {/if}
        <a href={project.source} target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] px-5 py-3 text-sm font-semibold transition hover:border-[var(--accent)]">View source code ↗</a>
      </div>
      <ProjectQuickStart audience={project.audience} firstAction={project.firstAction} />
      {#if project.updates.length}
        <section class="mt-12 border-t border-[var(--line)] pt-7" aria-labelledby="project-updates-heading">
          <h2 id="project-updates-heading" class="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">Latest source update</h2>
          <ul class="mt-4">
            {#each project.updates as update}
              <li class="flex flex-col gap-2 text-sm sm:flex-row sm:items-baseline sm:justify-between">
                <span><time datetime={update.date}>{update.date}</time> · {update.summary}</span>
                <a href={update.url} target="_blank" rel="noopener noreferrer" class="inline-flex min-h-6 shrink-0 items-center font-medium text-[var(--accent)] underline underline-offset-4">View commit ↗</a>
              </li>
            {/each}
          </ul>
        </section>
      {/if}

      {#if project.caseStudy.previewImage}
        <figure class="mt-14 overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--panel)]">
          <ProjectPreviewImage slug={project.slug} src={project.caseStudy.previewImage} alt={project.caseStudy.previewAlt ?? `Screenshot of ${project.name}.`} width={project.caseStudy.previewWidth ?? 1440} height={project.caseStudy.previewHeight ?? 900} sizes="(max-width: 768px) calc(100vw - 2rem), 896px" className="block h-auto w-full object-contain" />
          <figcaption class="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] px-4 py-3 text-xs text-[var(--muted)] sm:px-6">
            <span>Authentic interface preview</span>
            {#if project.caseStudy.previewSourceUrl}
              <a href={project.caseStudy.previewSourceUrl} target="_blank" rel="noopener noreferrer" class="underline underline-offset-4">Open {project.caseStudy.previewSourceLabel ?? 'preview source'} ↗</a>
            {/if}
          </figcaption>
        </figure>
      {:else}
        <aside class="mt-14 flex flex-col gap-3 rounded-3xl border border-[var(--line)] bg-[var(--panel)] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">{project.slug === 'forgekit' ? 'Repository guide' : project.slug === 'pdf-utils' ? 'Early-access workspace' : project.slug === 'gazette-desk' ? 'Public research preview' : 'Live application'}</p>
            <p class="mt-2 text-sm leading-6 text-[var(--muted)]">{project.slug === 'forgekit' ? 'ForgeKit is a documentation-first methodology, not a hosted application. Read the canonical guide and templates in its repository.' : project.slug === 'pdf-utils' ? 'The deployed interface labels the viewer as an MVP in progress. Tool workspaces expose empty states and require local files before processing. Feature completeness and output fidelity remain under verification.' : project.slug === 'gazette-desk' ? 'An independent research interface. Its indexed archive is publicly browsable, but archive completeness and operational release gates remain open. Verify every record against the original official Gazette PDF.' : 'A preview is not available yet. Open the live application to see its current interface.'}</p>
          </div>
          {#if project.live}
            <a href={project.live} target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)]" style="color: var(--accent-contrast)">{project.slug === 'forgekit' ? 'Read the guide ↗' : project.slug === 'pdf-utils' ? 'Open workspace ↗' : project.slug === 'gazette-desk' ? 'Search Gazettes ↗' : 'View live app ↗'}</a>
          {/if}
        </aside>
      {/if}

      {#if project.slug === 'pixelforge-studio'}
        <ImageComparison />
      {/if}

      <div class="mt-16 grid min-w-0 grid-cols-[minmax(0,1fr)] gap-12 border-t border-[var(--line)] pt-10 md:grid-cols-[minmax(0,1fr)_260px] md:gap-16">
        <section class="min-w-0" aria-labelledby="overview-heading">
          <h2 id="overview-heading" class="text-2xl font-semibold tracking-[-0.05em]">Overview</h2>
          <p class="mt-5 text-base leading-8 text-[var(--muted)]">{project.caseStudy.description}</p>
          <h2 class="mt-12 text-2xl font-semibold tracking-[-0.05em]">Key features</h2>
          <ul class="mt-5 grid gap-3 sm:grid-cols-2">
            {#each project.caseStudy.highlights as item}
              <li class="flex gap-3 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4 text-sm leading-6">
                <span aria-hidden="true" class="mt-2 size-2 shrink-0 rounded-full bg-[var(--accent)]"></span>{item}
              </li>
            {/each}
          </ul>
          {#if project.caseStudy.approach?.length}
            <h2 class="mt-12 text-2xl font-semibold tracking-[-0.05em]">Implementation notes</h2>
            <ul class="mt-5 grid gap-3">
              {#each project.caseStudy.approach as item}
                <li class="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4 text-sm leading-7 text-[var(--muted)]">{item}</li>
              {/each}
            </ul>
          {/if}
          {#if project.caseStudy.constraints?.length}
            <h2 class="mt-12 text-2xl font-semibold tracking-[-0.05em]">Constraints & trade-offs</h2>
            <ul class="mt-5 grid gap-3">
              {#each project.caseStudy.constraints as item}
                <li class="flex gap-3 rounded-2xl border border-[var(--line)] bg-[var(--panel-soft)] p-4 text-sm leading-7 text-[var(--muted)]">
                  <span aria-hidden="true" class="mt-2 size-2 shrink-0 rounded-full bg-[var(--accent)]"></span>{item}
                </li>
              {/each}
            </ul>
          {/if}
          {#if project.caseStudy.nextSteps?.length}
            <h2 class="mt-12 text-2xl font-semibold tracking-[-0.05em]">Next steps</h2>
            <ul class="mt-5 grid gap-3">
              {#each project.caseStudy.nextSteps as item}
                <li class="rounded-2xl border border-[var(--line)] p-4 text-sm leading-7 text-[var(--muted)]">{item}</li>
              {/each}
            </ul>
          {/if}
          {#if project.caseStudy.disclaimer}
            <aside class="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--panel-soft)] p-5">
              <h2 class="font-semibold">Important note</h2>
              <p class="mt-2 text-sm leading-7 text-[var(--muted)]">{project.caseStudy.disclaimer}</p>
            </aside>
          {/if}
          {#if project.caseStudy.privacy}
            <aside class="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--panel-soft)] p-5">
              <h2 class="font-semibold">Privacy and files</h2>
              <p class="mt-2 text-sm leading-7 text-[var(--muted)]">{project.caseStudy.privacy}</p>
            </aside>
          {/if}
        </section>

        <aside class="min-w-0 space-y-8">
          <section aria-labelledby="stack-heading">
            <h2 id="stack-heading" class="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">Built with</h2>
            <ul class="mt-4 flex flex-wrap gap-2">
              {#each project.stack as item}
                <li class="rounded-full border border-[var(--line)] px-3 py-2 font-mono text-[11px] text-[var(--muted)]">{item}</li>
              {/each}
            </ul>
          </section>
          <section aria-labelledby="role-heading">
            <h2 id="role-heading" class="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">Project type</h2>
            <p class="mt-3 text-sm text-[var(--muted)]">{project.caseStudy.role}</p>
          </section>
        </aside>
      </div>

      {#if project.caseStudy.faqs?.length}
        <section class="mt-16 border-t border-[var(--line)] pt-10" aria-labelledby="faq-heading">
          <div class="max-w-3xl">
            <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">A few useful answers</p>
            <h2 id="faq-heading" class="mt-3 text-3xl font-semibold tracking-[-0.05em]">Frequently asked questions</h2>
            <div class="mt-7 grid gap-3">
              {#each project.caseStudy.faqs as item}
                <details class="group rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5 open:border-[var(--accent-border)]">
                  <summary class="flex min-h-8 cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] [&::-webkit-details-marker]:hidden">
                    <span>{item.question}</span>
                    <span aria-hidden="true" class="shrink-0 text-lg font-normal text-[var(--accent)] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p class="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)]">{item.answer}</p>
                </details>
              {/each}
            </div>
          </div>
        </section>
      {/if}
    </main>
  {:else}
    <main id="project-main" class="grid min-h-[60vh] content-center py-16">
      <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">404 / NOT FOUND</p>
      <h1 class="mt-4 text-4xl font-semibold tracking-[-0.06em]">Project not found.</h1>
      <p class="mt-4 max-w-lg leading-7 text-[var(--muted)]">This project page may have moved. Return to the homepage to browse the projects and experiments.</p>
      <a href="/#work" class="mt-7 inline-flex min-h-11 w-fit items-center rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)]" style="color: var(--accent-contrast)">Explore all projects</a>
    </main>
  {/if}

  <footer class="border-t border-[var(--line)] py-7 text-xs text-[var(--muted)]">
    © {new Date().getFullYear()} {personalSpaceConfig.identity.name} · <a href="/" class="underline-offset-4 hover:underline">Homepage</a>
  </footer>
</div>
