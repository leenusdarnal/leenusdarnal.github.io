<script>
  import { onMount } from 'svelte';
  import LabControls from '../lib/LabControls.svelte';
  import ProjectActions from '../lib/ProjectActions.svelte';
  import ProjectQuickStart from '../lib/ProjectQuickStart.svelte';
  import ArchitectureExperiments from '../lib/ArchitectureExperiments.svelte';
  import ProjectPreviewImage from '../lib/ProjectPreviewImage.svelte';
  import { personalSpaceConfig } from '../lib/personal-space.config';
  import { projects } from '../lib/projects';
  import { registerCrossOriginIsolation } from '../lib/cross-origin-isolation.js';

  let theme = $state('dark');
  let configuratorOpen = $state(false);
  let configuratorLoading = $state(false);
  let configuratorStatus = $state('');
  /** @type {any} */
  let ConfiguratorComponent = $state(null);

  async function toggleConfigurator() {
    if (configuratorOpen) { configuratorOpen = false; return; }
    if (!ConfiguratorComponent && !configuratorLoading) {
      configuratorLoading = true;
      configuratorStatus = '';
      try {
        const module = await import('../lib/PersonalSpaceConfigurator.svelte');
        ConfiguratorComponent = module.default;
      } catch {
        configuratorStatus = 'The configuration playground could not be loaded. Refresh the page and try again.';
      } finally {
        configuratorLoading = false;
      }
    }
    if (ConfiguratorComponent) configuratorOpen = true;
  }

  const navigation = personalSpaceConfig.navigation.filter((item) => personalSpaceConfig.sections[item.section]);
  // The hero launcher is a tool chooser: exclude guides, research previews and early-access entries. ForgeKit remains the featured project below.
  const heroFeaturedProjects = projects.filter((project) => project.lifecycle === 'live-app').slice(0, 3);
  const heroTagLinks = {
    'Try the tools': '#work',
    'How they work': '#updates',
    'Privacy notes': '#faq',
    'Open-source projects': '#work'
  };


  const structuredData = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: personalSpaceConfig.identity.name,
        url: personalSpaceConfig.site.url,
        description: personalSpaceConfig.site.description,
        sameAs: personalSpaceConfig.site.socialProfiles.map((profile) => profile.url)
      },
      {
        '@type': 'WebSite',
        name: personalSpaceConfig.site.title,
        description: personalSpaceConfig.site.description,
        url: personalSpaceConfig.site.url,
        publisher: { '@type': 'Person', name: personalSpaceConfig.identity.name }
      }
    ]
  });

  onMount(() => {
    try {
      const saved = localStorage.getItem(personalSpaceConfig.appearance.themeStorageKey);
      const preferred = personalSpaceConfig.appearance.defaultTheme === 'system'
        ? (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
        : personalSpaceConfig.appearance.defaultTheme;
      theme = saved === 'light' || saved === 'dark' ? saved : preferred;
    } catch {
      theme = 'dark';
    }
    document.documentElement.dataset.theme = theme;
    registerCrossOriginIsolation();
  });

  function toggleTheme() {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(personalSpaceConfig.appearance.themeStorageKey, theme);
    } catch {
      // The theme still works when browser storage is unavailable.
    }
  }

  /** @param {MouseEvent & { currentTarget: HTMLAnchorElement }} event */
  function closeMobileNavigation(event) {
    event.currentTarget.closest('details')?.removeAttribute('open');
  }

  /** @param {KeyboardEvent & { currentTarget: HTMLElement }} event */
  function handleMobileNavigationKeydown(event) {
    if (event.key !== 'Escape') return;
    const menu = /** @type {HTMLDetailsElement | null} */ (event.currentTarget.closest('details'));
    if (!menu) return;
    menu.open = false;
    menu.querySelector('summary')?.focus();
  }
</script>

<svelte:head>
  <title>{personalSpaceConfig.site.title}</title>
  <meta name="description" content={personalSpaceConfig.site.description} />
  <meta name="author" content={personalSpaceConfig.site.author} />
  <meta name="theme-color" content={theme === 'dark' ? personalSpaceConfig.appearance.themeColors.dark : personalSpaceConfig.appearance.themeColors.light} />
  <meta property="og:type" content="website" />
  <meta property="og:title" content={personalSpaceConfig.site.title} />
  <meta property="og:description" content={personalSpaceConfig.site.description} />
  <link rel="canonical" href={personalSpaceConfig.site.url} />
  <link rel="alternate" type="application/rss+xml" title={personalSpaceConfig.site.title + ' — RSS'} href="/feed.xml" />
  <meta property="og:url" content={personalSpaceConfig.site.url} />
  <meta property="og:image" content={personalSpaceConfig.site.socialImage.url} />
  <meta property="og:image:type" content={personalSpaceConfig.site.socialImage.type} />
  <meta property="og:image:width" content={String(personalSpaceConfig.site.socialImage.width)} />
  <meta property="og:image:height" content={String(personalSpaceConfig.site.socialImage.height)} />
  <meta property="og:image:alt" content={personalSpaceConfig.site.socialImage.alt} />
  <meta name="twitter:card" content={personalSpaceConfig.site.twitterCard} />
  <meta name="twitter:title" content={personalSpaceConfig.site.title} />
  <meta name="twitter:description" content={personalSpaceConfig.site.description} />
  <meta name="twitter:image" content={personalSpaceConfig.site.socialImage.url} />
  <script type="application/ld+json">{structuredData}</script>
</svelte:head>

<div class="mx-auto w-full max-w-6xl px-4 min-[480px]:px-5 sm:px-8 lg:px-10">
  <a class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--ink)] focus:px-4 focus:py-3 focus:text-[var(--page)]" href="#main">Skip to content</a>

  <header class="site-header -mx-4 flex items-center justify-between gap-3 px-4 py-4 sm:-mx-8 sm:px-8 sm:py-5 lg:-mx-10 lg:px-10">
    <a href="#top" aria-label={personalSpaceConfig.identity.monogram + " " + personalSpaceConfig.identity.name + ". — home"} class="site-brand group flex min-w-0 shrink items-center gap-2 text-xs font-semibold tracking-tight no-underline sm:gap-3 sm:text-sm">
      <span aria-hidden="true" class="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-sm font-black text-[var(--accent-contrast)] sm:size-9" style="color: var(--accent-contrast)">{personalSpaceConfig.identity.monogram}</span>
      <span class="truncate">{personalSpaceConfig.identity.name}<span class="text-[var(--accent)]">.</span></span>
    </a>
    <nav aria-label="Main navigation" class="main-navigation flex shrink-0 items-center gap-2 text-[13px] font-medium text-[var(--muted)] sm:gap-4 sm:text-sm lg:gap-7">
      <div class="desktop-navigation-links items-center gap-2 sm:gap-4 lg:gap-7">
        {#each navigation as item}
          <a href={item.href} class="inline-flex min-h-11 items-center rounded-full px-2 transition-colors hover:text-[var(--ink)]">{item.label}</a>
        {/each}
        <a href={personalSpaceConfig.site.githubUrl} target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 items-center px-1 transition-colors hover:text-[var(--ink)]">GitHub ↗</a>
      </div>
      <details class="mobile-navigation">
        <summary class="mobile-navigation-trigger" onkeydown={handleMobileNavigationKeydown}>
          <span>Menu</span>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
        </summary>
        <div class="mobile-navigation-panel">
          <p class="mobile-navigation-label">Navigate</p>
          {#each navigation as item}
            <a href={item.href} onclick={closeMobileNavigation} onkeydown={handleMobileNavigationKeydown}>{item.label}<span aria-hidden="true">↘</span></a>
          {/each}
          <a href={personalSpaceConfig.site.githubUrl} target="_blank" rel="noopener noreferrer" onclick={closeMobileNavigation} onkeydown={handleMobileNavigationKeydown}>GitHub<span aria-hidden="true">↗</span></a>
        </div>
      </details>
      <button type="button" aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} aria-pressed={theme === 'light'} onclick={toggleTheme} class="theme-toggle grid size-11 shrink-0 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:size-10">
        {#if theme === 'dark'}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="size-[18px]" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
          </svg>
        {:else}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="size-[18px]" aria-hidden="true"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" /></svg>
        {/if}
      </button>
    </nav>
  </header>

  <main id="main">
    <section id="top" class="hero-section minimal-hero relative grid gap-8 py-14 sm:gap-12 sm:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:items-center lg:gap-14 lg:py-24 xl:gap-20 xl:py-28">
      <div class="hero-copy relative z-10 max-w-3xl">
        <p class="hero-eyebrow"><span class="hero-eyebrow-mark" aria-hidden="true"></span>{personalSpaceConfig.identity.handle} <span>/</span> PERSONAL PROJECT SPACE</p>
        <h1 class="hero-title">{personalSpaceConfig.identity.firstName}<br /><span>{personalSpaceConfig.identity.lastName}.</span></h1>
        <p class="hero-headline">{personalSpaceConfig.content.hero.headline}<span>.</span></p>
        <p class="hero-description">{personalSpaceConfig.content.hero.description}</p>
        <ul aria-label="Explore this site" class="hero-shortcuts">
          {#each personalSpaceConfig.content.hero.tags as tag}
            <li><a href={heroTagLinks[tag] ?? '#work'} class="transition-colors hover:text-[var(--accent)] focus-visible:outline-offset-2">{tag}<span aria-hidden="true">↗</span></a></li>
          {/each}
        </ul>
        <div class="hero-actions">
          {#if personalSpaceConfig.sections.projects}
            <a href="#work" class="hero-primary-action">Explore projects <span aria-hidden="true">↓</span></a>
          {/if}
          <a href={personalSpaceConfig.site.githubUrl} target="_blank" rel="noopener noreferrer" class="hero-secondary-action">GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <aside class="hero-aside" aria-label="Featured tools and site introduction">
        <div class="hero-aside-note">
          <p class="hero-aside-kicker">A small note</p>
          <p class="hero-aside-statement">{personalSpaceConfig.content.hero.asideLines[0]}<br />{personalSpaceConfig.content.hero.asideLines[1]}<br />{personalSpaceConfig.content.hero.asideLines[2]}</p>
        </div>
        <div class="hero-tool-launcher">
          <div class="hero-tool-heading">
            <div><p class="hero-aside-kicker">START HERE</p><h2>Pick a tool.</h2></div>
            <a href="#work">All projects <span aria-hidden="true">↗</span></a>
          </div>
          <div class="hero-tool-list">
            {#each heroFeaturedProjects as project, index}
              <a href={project.live} target="_blank" rel="noopener noreferrer" class="hero-tool-link">
                <span class="hero-tool-index">0{index + 1}</span>
                <span class="hero-tool-copy"><span class="hero-tool-name">{project.name}</span><span class="hero-tool-type">{project.type}</span></span>
                <span class="hero-tool-arrow" aria-hidden="true">↗</span>
              </a>
            {/each}
          </div>
          <p class="hero-tool-footnote">Open a tool and get straight to the useful part.</p>
        </div>
      </aside>
      <div class="hero-watermark" aria-hidden="true">L</div>
    </section>

    {#if personalSpaceConfig.sections.projects}
    <section id="work" aria-labelledby="work-heading" class="scroll-mt-12 pb-20 pt-4 sm:pb-28 sm:pt-8">
      <div class="mb-7 flex flex-wrap items-start justify-between gap-3 border-b border-[var(--line)] pb-5 sm:mb-9 sm:items-end sm:gap-4">
        <div>
          <p class="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">01 / PROJECTS & EXPERIMENTS</p>
          <h2 id="work-heading" class="text-[clamp(1.8rem,7vw,2.25rem)] font-semibold tracking-[-0.06em] sm:text-4xl">Things I've made & explored<span class="text-[var(--accent)]">.</span></h2>
        </div>
        <p class="w-full max-w-xs text-sm leading-6 text-[var(--muted)] sm:w-auto">A growing collection of useful tools, side projects and experiments.</p>
      </div>

      <article data-project-card data-category={projects[0].categories.join(' ')} aria-labelledby="project-featured-title" aria-describedby="project-featured-description" class="home-project-card home-project-card--featured project-card group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)] transition duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--accent)_55%,var(--line))]">
        <div class="grid lg:grid-cols-[1.12fr_0.88fr]">
          <div aria-hidden="true" class="relative flex min-h-[220px] items-center justify-center overflow-hidden bg-[var(--panel-soft)] p-5 sm:min-h-[300px] lg:min-h-[370px]">
            {#if projects[0].caseStudy.previewImage}
              <ProjectPreviewImage slug={projects[0].slug} src={projects[0].caseStudy.previewImage} alt="" width={projects[0].caseStudy.previewWidth ?? 1440} height={projects[0].caseStudy.previewHeight ?? 900} sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) 48vw, 640px" className="absolute inset-0 size-full object-cover object-top" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/15"></div>
              <div class="absolute left-4 top-4 rounded-xl border border-white/20 bg-black/65 px-3 py-2 text-xs font-medium text-white backdrop-blur sm:left-5 sm:top-5">{projects[0].name}</div>
              <p class="absolute bottom-4 right-5 rounded-full border border-white/20 bg-black/65 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white backdrop-blur">{projects[0].lifecycle === 'guide' ? 'Guide preview' : 'Live application preview'}</p>
            {:else if projects[0].visual === 'meshspace'}
              <div class="flex min-h-[210px] w-full flex-col items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6 text-center shadow-xl sm:min-h-[280px]">
                <svg viewBox="0 0 240 180" class="h-40 w-56 max-w-full text-[var(--accent)]" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M120 12 198 56v68l-78 44-78-44V56L120 12Z" opacity=".9" />
                  <path d="M120 12v156M42 56l156 68M198 56 42 124M42 56h156M42 124h156" opacity=".75" />
                  <path d="m81 34 78 44v68M159 34 81 78v68M42 56l39 22 39-22 39 22 39-22M42 124l39-22 39 22 39-22 39 22" opacity=".45" />
                  <path d="m120 12 39 22-39 22-39-22 39-22Z" opacity=".8" />
                </svg>
                <span class="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">Explore · Measure · Inspect</span>
                <span class="mt-2 text-xs text-[var(--muted)]">A 3D workspace for the browser</span>
              </div>
              <p class="absolute bottom-4 right-5 rounded-full border border-[var(--line)] bg-[var(--panel)]/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">Live 3D model viewer</p>
            {:else}
              <div class="flex min-h-[210px] w-full flex-col items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6 text-center shadow-xl sm:min-h-[280px]">
                <span class="text-4xl font-semibold tracking-[-0.07em]">{projects[0].name}<span class="text-[var(--accent)]">.</span></span>
                <span class="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">{projects[0].type}</span>
              </div>
            {/if}
          </div>

          <div class="flex min-w-0 flex-col justify-center p-5 sm:p-8 lg:p-12">
            <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">FEATURED PROJECT · {projects[0].type}</p>
            <h3 id="project-featured-title" class="mt-3 text-2xl font-semibold tracking-[-0.06em] sm:mt-4 sm:text-3xl lg:text-4xl">{projects[0].name}</h3>
            <p id="project-featured-description" class="mt-5 text-sm leading-7 text-[var(--muted)]">{projects[0].description}</p>
            <details class="project-more-details">
              <summary>Audience, highlights & technology <span aria-hidden="true">＋</span></summary>
              <div class="project-more-content">
            <ProjectQuickStart audience={projects[0].audience} firstAction={projects[0].firstAction} />
            <ul aria-label="{projects[0].name} highlights" class="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[var(--muted)]">
              {#each projects[0].features as feature}
                <li class="flex items-center gap-2"><span aria-hidden="true" class="size-1.5 rounded-full bg-[var(--accent)]"></span>{feature}</li>
              {/each}
            </ul>
            <div class="mt-6 flex flex-wrap gap-2">
              {#each projects[0].stack as item}<span class="rounded-full border border-[var(--line)] px-3 py-1.5 font-mono text-[10px] text-[var(--muted)]">{item}</span>{/each}
            </div>
              </div>
            </details>
            <ProjectActions project={projects[0]} />
            {#if projects[0].visual === 'pixel'}
              <p class="mt-6 text-[11px] leading-5 text-[var(--muted)]">Offline-first editing with local autosaves. Export a .pfs project file to keep a separate backup of your work; browser storage may still be cleared or evicted.</p>
            {/if}
          </div>
        </div>
      </article>

      <div class="mt-5 project-list">
        {#each projects.slice(1) as project}
          <article data-project-card data-category={project.categories.join(' ')} aria-labelledby="project-{project.visual}-title" aria-describedby="project-{project.visual}-description" class="home-project-card home-project-card--standard project-card project-row group">
            <div aria-hidden="true" class="relative flex min-h-[210px] items-center justify-center overflow-hidden bg-[var(--panel-soft)] p-5 sm:min-h-[270px] sm:p-6">
              {#if project.caseStudy.previewImage}
                <div class="absolute inset-4 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)] shadow-xl">
                  <ProjectPreviewImage slug={project.slug} src={project.caseStudy.previewImage} alt="" width={project.caseStudy.previewWidth ?? 1440} height={project.caseStudy.previewHeight ?? 900} sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) 48vw, 560px" className="size-full object-cover object-top" />
                  <div class="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/75 to-transparent px-4 pb-3 pt-8">
                    <span class="text-xs font-medium text-white">{project.name}</span>
                    {#if project.visual === 'cutout'}
                      <img src="/images/project-icons/pixelcutout-icon.svg" alt="" width="24" height="24" loading="lazy" decoding="async" class="size-6 rounded-md" />
                    {/if}
                  </div>
                </div>
                <p class="absolute bottom-4 right-5 rounded-full border border-white/20 bg-black/65 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white backdrop-blur">{project.lifecycle === 'guide' ? 'Guide preview' : project.lifecycle === 'early-access' ? 'Early-access preview' : project.lifecycle === 'research-preview' ? 'Research preview' : 'Live application preview'}</p>
              {:else if project.visual === 'forgekit'}
                <div class="flex min-h-[210px] w-full flex-col items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6 text-center shadow-xl sm:min-h-[220px]">
                  <span class="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent)]">OUTCOME → EVIDENCE</span>
                  <span class="mt-3 text-5xl font-semibold tracking-[-0.08em]">ForgeKit<span class="text-[var(--accent)]">.</span></span>
                  <span class="mt-4 text-xs text-[var(--muted)]">Scope · Plan · Build · Verify · Maintain</span>
                </div>
                <p class="absolute bottom-4 right-5 rounded-full border border-[var(--line)] bg-[var(--panel)]/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted)]">Open-source engineering guide</p>
              {:else if project.visual === 'pdfutils'}
                <div class="flex min-h-[210px] w-full flex-col items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6 text-center shadow-xl sm:min-h-[220px]">
                  <div class="grid size-20 place-items-center rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <svg viewBox="0 0 64 64" class="size-12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M17 6h20l12 12v39H17z" />
                      <path d="M37 6v13h12M24 31h18M24 39h18M24 47h12" />
                      <path d="M11 13v45h34" opacity=".45" />
                    </svg>
                  </div>
                  <span class="mt-4 text-3xl font-semibold tracking-[-0.07em]">PDF Utils<span class="text-[var(--accent)]">.</span></span>
                  <span class="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">View · Organize · Convert</span>
                  <span class="mt-2 text-xs text-[var(--muted)]">A local-first PDF workspace</span>
                </div>
                <p class="absolute bottom-4 right-5 rounded-full border border-[var(--line)] bg-[var(--panel)]/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted)]">Early-access workspace</p>
              {:else if project.visual === 'gazette'}
                <div class="flex min-h-[210px] w-full flex-col items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6 text-center shadow-xl sm:min-h-[220px]">
                  <div class="grid size-20 place-items-center rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <svg viewBox="0 0 64 64" class="size-12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M13 8h27l11 11v37H13z" /><path d="M40 8v12h11M21 29h22M21 37h22M21 45h15" />
                    </svg>
                  </div>
                  <span class="mt-4 text-3xl font-semibold tracking-[-0.07em]">Gazette Desk<span class="text-[var(--accent)]">.</span></span>
                  <span class="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">Search · Verify · Cite</span>
                  <span class="mt-2 text-xs text-[var(--muted)]">Independent Gazette research archive</span>
                </div>
                <p class="absolute bottom-4 right-5 rounded-full border border-[var(--line)] bg-[var(--panel)]/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted)]">Public research preview · archive coverage incomplete</p>
              {:else if project.visual === 'meshspace'}
                <div class="flex min-h-[210px] w-full flex-col items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6 text-center shadow-xl sm:min-h-[220px]">
                  <svg viewBox="0 0 240 180" class="h-32 w-52 max-w-full text-[var(--accent)]" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M120 12 198 56v68l-78 44-78-44V56L120 12Z" opacity=".9" />
                    <path d="M120 12v156M42 56l156 68M198 56 42 124M42 56h156M42 124h156" opacity=".75" />
                    <path d="m81 34 78 44v68M159 34 81 78v68M42 56l39 22 39-22 39 22 39-22M42 124l39-22 39 22 39-22 39 22" opacity=".45" />
                    <path d="m120 12 39 22-39 22-39-22 39-22Z" opacity=".8" />
                  </svg>
                  <span class="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">Explore · Measure · Inspect</span>
                  <span class="mt-2 text-xs text-[var(--muted)]">A 3D workspace for the browser</span>
                </div>
                <p class="absolute bottom-4 right-5 rounded-full border border-[var(--line)] bg-[var(--panel)]/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted)]">Live 3D model viewer</p>
              {:else if project.visual === 'guitar'}
                <div class="flex min-h-[210px] w-full flex-col items-center justify-center rounded-2xl border border-[var(--line)] bg-[#f4f3ec] p-5 shadow-xl sm:min-h-[220px]">
                  <img src="/images/project-icons/guitarlab-logo.svg" alt="" width="720" height="160" loading="lazy" decoding="async" class="h-auto w-full max-w-[460px] object-contain" />
                  <div class="mt-4 flex flex-wrap justify-center gap-2 text-[10px] font-medium text-[var(--ink)]">
                    <span class="rounded-full border border-[var(--line)] px-3 py-1">152 lesson records</span>
                    <span class="rounded-full border border-[var(--line)] px-3 py-1">Local-first progress</span>
                    <span class="rounded-full border border-[var(--line)] px-3 py-1">Interactive music tools</span>
                  </div>
                </div>
                <p class="absolute bottom-4 right-5 rounded-full border border-[var(--line)] bg-[var(--panel)]/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted)]">Project identity · live app</p>
              {:else}
                <div class="absolute inset-4 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)] shadow-xl">
                  <ProjectPreviewImage slug={project.slug} src={project.caseStudy.previewImage} alt="" width={project.caseStudy.previewWidth ?? 1440} height={project.caseStudy.previewHeight ?? 900} sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) 48vw, 560px" className="size-full object-cover object-top" />
                  <div class="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/75 to-transparent px-4 pb-3 pt-8">
                    <span class="text-xs font-medium text-white">{project.name}</span>
                    {#if project.visual === 'cutout'}
                      <img src="/images/project-icons/pixelcutout-icon.svg" alt="" width="24" height="24" loading="lazy" decoding="async" class="size-6 rounded-md" />
                    {:else}
                      <span class="grid size-6 place-items-center rounded-md bg-white/15 font-mono text-sm font-semibold text-white" aria-hidden="true">₹</span>
                    {/if}
                  </div>
                </div>
                <p class="absolute bottom-4 right-5 rounded-full border border-white/20 bg-black/65 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white backdrop-blur">{project.lifecycle === 'guide' ? 'Guide preview' : 'Live application preview'}</p>
              {/if}
            </div>
            <div class="min-w-0 p-5 sm:p-7 lg:p-8">
              <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">{project.type}</p>
              <h3 id="project-{project.visual}-title" class="mt-3 text-2xl font-semibold tracking-[-0.05em]">{project.name}</h3>
              <p id="project-{project.visual}-description" class="mt-3 text-sm leading-7 text-[var(--muted)] sm:min-h-[72px]">{project.description}</p>
            <details class="project-more-details">
              <summary>Audience, highlights & technology <span aria-hidden="true">＋</span></summary>
              <div class="project-more-content">
              <ProjectQuickStart audience={project.audience} firstAction={project.firstAction} />
              <ul aria-label="{project.name} highlights" class="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[var(--muted)]">
                {#each project.features as feature}
                  <li class="flex items-center gap-2"><span aria-hidden="true" class="size-1.5 rounded-full bg-[var(--accent)]"></span>{feature}</li>
                {/each}
              </ul>
              <div class="mt-5 flex flex-wrap gap-2">
                {#each project.stack as item}<span class="rounded-full border border-[var(--line)] px-3 py-1.5 font-mono text-[10px] text-[var(--muted)]">{item}</span>{/each}
              </div>
              </div>
            </details>
              <ProjectActions {project} />
            </div>
          </article>
        {/each}
      </div>

      <div class="lab-controls-placement">
        <LabControls projects={[...projects]} onToggleTheme={toggleTheme} />
      </div>
    </section>
    {/if}

    <section id="updates" aria-labelledby="updates-heading" class="scroll-mt-12 border-t border-[var(--line)] py-14 sm:py-16">
      <div class="mb-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">WHAT'S NEW · 15 DEC 2026</p>
          <h2 id="updates-heading" class="mt-3 text-[clamp(1.8rem,6vw,2.8rem)] font-semibold tracking-[-0.06em]">Recent improvements<span class="text-[var(--accent)]">.</span></h2>
        </div>
        <a href="https://github.com/leenusdarnal/leenusdarnal.github.io/commits/main" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--accent)] hover:underline">Full change history ↗</a>
      </div>
      <div class="updates-list">
        <article class="update-row">
          <time datetime="2026-12-15" class="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">15 Dec 2026 · Engineering guide</time>
          <h3 class="mt-3 text-lg font-semibold tracking-tight">Find ForgeKit in the project catalogue</h3>
          <p class="mt-2 text-sm leading-7 text-[var(--muted)]">ForgeKit is presented as a guide-first engineering methodology, with a clear “Read Guide” action rather than being labelled as a hosted application.</p>
          <a href="https://github.com/leenusdarnal/leenusdarnal.github.io/pull/108" target="_blank" rel="noopener noreferrer" class="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--accent)] hover:underline">Catalogue update ↗</a>
        </article>
        <article class="update-row">
          <time datetime="2026-12-15" class="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">15 Dec 2026 · Project links</time>
          <h3 class="mt-3 text-lg font-semibold tracking-tight">Salary Calculator destination corrected</h3>
          <p class="mt-2 text-sm leading-7 text-[var(--muted)]">The project now points to its renamed source repository and the verified GitHub Pages destination instead of the retired Vercel URL.</p>
          <a href="https://github.com/leenusdarnal/leenusdarnal.github.io/pull/108" target="_blank" rel="noopener noreferrer" class="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--accent)] hover:underline">Link correction ↗</a>
        </article>
        <article class="update-row">
          <time datetime="2026-12-15" class="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">15 Dec 2026 · Preview pipeline</time>
          <h3 class="mt-3 text-lg font-semibold tracking-tight">Preview captures fail independently</h3>
          <p class="mt-2 text-sm leading-7 text-[var(--muted)]">Each screenshot target is isolated so one unavailable external application no longer blocks the remaining captures or replaces a last-known-good image.</p>
          <a href="https://github.com/leenusdarnal/leenusdarnal.github.io/pull/108" target="_blank" rel="noopener noreferrer" class="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--accent)] hover:underline">Capture reliability ↗</a>
        </article>
        <article class="update-row">
          <time datetime="2026-12-15" class="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">15 Dec 2026 · Site monitoring</time>
          <h3 class="mt-3 text-lg font-semibold tracking-tight">Homepage health is reported separately</h3>
          <p class="mt-2 text-sm leading-7 text-[var(--muted)]">The monitor now distinguishes a homepage outage from an unavailable linked app and records per-site results with a UTC timestamp in the workflow summary.</p>
          <a href="https://github.com/leenusdarnal/leenusdarnal.github.io/pull/108" target="_blank" rel="noopener noreferrer" class="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--accent)] hover:underline">Monitoring changes ↗</a>
        </article>
      </div>
    </section>

    {#if personalSpaceConfig.sections.sourceExperiments}<ArchitectureExperiments />{/if}

    {#if personalSpaceConfig.sections.personalSpace}
    <section id="space" aria-labelledby="space-heading" class="space-config-section pb-4 pt-2">
      <div class="space-config-intro">
        <div>
          <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">{personalSpaceConfig.content.personalSpace.eyebrow}</p>
          <h2 id="space-heading">{personalSpaceConfig.content.personalSpace.title}<span>.</span></h2>
        </div>
        <p>{personalSpaceConfig.content.personalSpace.intro}</p>
      </div>

      <div class="terminal-card">
        <div class="terminal-header">
          <div class="terminal-dots" aria-hidden="true">
            <span class="terminal-dot"></span><span class="terminal-dot"></span><span class="terminal-dot"></span>
          </div>
          <div class="terminal-file">
            <span>personal-space.config.ts</span>
            <span class="terminal-language">TypeScript</span>
          </div>
          <span class="terminal-status">THE SHORT VERSION</span>
        </div>

        <div class="terminal-layout">
          <div class="terminal-body">
            <pre aria-label="Personal space configuration preview"><code>{JSON.stringify({
              identity: personalSpaceConfig.identity,
              palette: personalSpaceConfig.appearance.palette,
              hosting: personalSpaceConfig.site.hosting,
              focus: personalSpaceConfig.content.personalSpace.focus,
              principles: personalSpaceConfig.content.personalSpace.principles
            }, null, 2)}</code></pre>
          </div>

          <aside class="terminal-aside" aria-label="What this space is about">
            <div>
              <p class="terminal-label">THE IDEA</p>
              <h3>{personalSpaceConfig.content.personalSpace.headline}</h3>
              <p class="terminal-description">{personalSpaceConfig.content.personalSpace.statement}</p>
            </div>

            <div>
              <p class="terminal-label">WHAT YOU'LL FIND HERE</p>
              <ul class="terminal-focus-list">
                {#each personalSpaceConfig.content.personalSpace.focus as item, index}
                  <li><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{item}</li>
                {/each}
              </ul>
            </div>

            <div class="terminal-principles" aria-label="Personal principles">
              {#each personalSpaceConfig.content.personalSpace.principles as principle}
                <span>{principle}</span>
              {/each}
            </div>

            <div class="terminal-meta">
              <span>HOME</span>
              <strong>{personalSpaceConfig.site.hosting}</strong>
            </div>
          </aside>
        </div>
      </div>

      <div class="mt-5">
        <button type="button" class="tool-pill" aria-expanded={configuratorOpen} aria-controls="personal-space-configurator" onclick={toggleConfigurator}>{configuratorOpen ? 'Hide configuration playground' : 'Edit this space & preview changes'}</button>
        <div id="personal-space-configurator" class="mt-4">
          {#if configuratorOpen && ConfiguratorComponent}
            <ConfiguratorComponent />
          {:else if configuratorLoading}
            <p class="rounded-xl border border-[var(--line)] p-4 text-sm text-[var(--muted)]" role="status">Loading configuration playground…</p>
          {:else if configuratorStatus}
            <p class="rounded-xl border border-[var(--line)] p-4 text-sm text-[var(--muted)]" role="alert">{configuratorStatus}</p>
          {/if}
        </div>
      </div>
    </section>
    {/if}

    <section id="faq" aria-labelledby="faq-heading" class="scroll-mt-12 border-t border-[var(--line)] py-16 sm:py-20">
      <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">QUICK ANSWERS</p>
      <h2 id="faq-heading" class="mt-3 text-[clamp(1.8rem,6vw,2.8rem)] font-semibold tracking-[-0.06em]">Before you get started<span class="text-[var(--accent)]">.</span></h2>
      <div class="faq-list mt-8">
        <details class="faq-item">
          <summary><span>Are the tools free to use?</span><span class="faq-toggle" aria-hidden="true">＋</span></summary>
          <p>The projects are published as browser apps. Check each live app for its current availability, browser requirements and any usage limits.</p>
        </details>
        <details class="faq-item">
          <summary><span>Do my files leave my device?</span><span class="faq-toggle" aria-hidden="true">＋</span></summary>
          <p>That depends on the tool and feature. Read its Privacy and files note before processing sensitive material. Clean-profile runtime audit #51915537071 (26 December 2026) passed synthetic PixelCutout manual and AI workflows. AI mode fetched 10 GET requests for Hugging Face model/CDN assets and two GET requests for ONNX Runtime WASM assets from jsDelivr after you started removal; no request bodies or unexpected third-party origins were observed, and no model requests occurred on initial page load. The synthetic 64×64 result decoded successfully. These checks cover the tested paths only, not every feature, image or deployment. Do not assume every tool is offline or makes no external requests.</p>
        </details>
        <details class="faq-item">
          <summary><span>Can I use the tools offline?</span><span class="faq-toggle" aria-hidden="true">＋</span></summary>
          <p>PixelForge Studio stores projects and autosaves in this browser. Export a .pfs project file as a separate backup; browser storage may still be cleared or evicted.</p>
          <p>Offline support varies. Some features need an initial download or an internet connection. Each project page explains known limitations; do not assume every feature works offline.</p>
        </details>
        <details class="faq-item">
          <summary><span>Are salary estimates official?</span><span class="faq-toggle" aria-hidden="true">＋</span></summary>
          <p>No. The Sikkim Government Salary Calculator is an independent reference tool. Confirm pay rules, rates and eligibility with current signed orders and your DDO / Accounts section.</p>
        </details>
      </div>
      <p class="mt-6 text-sm leading-7 text-[var(--muted)]">Found an issue or have an idea? Use the source link on the relevant project page to review the code or open its GitHub repository.</p>
    </section>

    {#if personalSpaceConfig.sections.about}
    <section id="about" aria-labelledby="about-heading" class="scroll-mt-12 border-t border-[var(--line)] py-16 sm:py-20 lg:py-24">
      <div class="grid gap-8 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
        <div>
          <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">{personalSpaceConfig.content.about.eyebrow}</p>
          <h2 id="about-heading" class="mt-4 text-[clamp(2rem,6vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.07em]">{personalSpaceConfig.content.about.title}<br />{personalSpaceConfig.content.about.subtitle}</h2>
        </div>
        <div class="max-w-2xl">
          {#each personalSpaceConfig.content.about.paragraphs as paragraph, index}
            <p class:mt-5={index > 0} class="text-base leading-8 text-[var(--muted)] sm:text-lg">{paragraph}</p>
          {/each}
          <a href={personalSpaceConfig.site.githubUrl} target="_blank" rel="noopener noreferrer" class="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--accent)] transition hover:gap-3">More on GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
    {/if}

    {#if personalSpaceConfig.sections.contact}
    <section id="contact" aria-labelledby="contact-heading" class="scroll-mt-12 border-y border-[var(--line)] py-16 sm:py-20 lg:py-24">
      <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">{personalSpaceConfig.content.contact.eyebrow}</p>
      <div class="mt-5 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <h2 id="contact-heading" class="max-w-2xl text-[clamp(2.25rem,7vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.07em] sm:text-6xl">{personalSpaceConfig.content.contact.title}</h2>
          <p class="mt-5 max-w-lg text-sm leading-7 text-[var(--muted)]">{personalSpaceConfig.content.contact.description}</p>
        </div>
        <div class="flex flex-wrap gap-3 text-sm font-semibold sm:gap-4">
          <a class="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-3 text-[var(--accent-contrast)] transition hover:-translate-y-0.5 sm:px-5" href={"mailto:" + personalSpaceConfig.site.contactEmail} style="color: var(--accent-contrast)">Send an email ↗</a>
          <a class="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] px-4 py-3 transition hover:border-[var(--accent)] sm:px-5" href={personalSpaceConfig.site.githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </div>
    </section>
    {/if}
  </main>

  <footer class="flex flex-col justify-between gap-3 py-7 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:gap-4">
    <span>© {new Date().getFullYear()} {personalSpaceConfig.identity.name}</span>
    <span class="flex items-center gap-2">{personalSpaceConfig.site.builtWith} <span class="text-[var(--accent)]">✳</span></span>
    <a href={personalSpaceConfig.site.repositoryUrl} target="_blank" rel="noopener noreferrer" class="transition hover:text-[var(--ink)]">View source ↗</a>
  </footer>
</div>
