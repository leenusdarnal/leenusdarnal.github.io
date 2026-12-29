import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

const buildUrl = new URL('../build/', import.meta.url);
const html = await readFile(new URL('index.html', buildUrl), 'utf8');
const robots = await readFile(new URL('robots.txt', buildUrl), 'utf8');
const sitemap = await readFile(new URL('sitemap.xml', buildUrl), 'utf8');
const feed = await readFile(new URL('feed.xml', buildUrl), 'utf8');
const fallback = await readFile(new URL('404.html', buildUrl), 'utf8');
const source = await readFile(new URL('../src/routes/+page.svelte', import.meta.url), 'utf8');
const personalSpaceConfigSource = await readFile(new URL('../src/lib/personal-space.config.ts', import.meta.url), 'utf8');
const projectsSource = await readFile(new URL('../src/lib/projects.ts', import.meta.url), 'utf8');
const projectRouteSource = await readFile(new URL('../src/routes/projects/[slug]/+page.js', import.meta.url), 'utf8');
const projectDetailSource = await readFile(new URL('../src/routes/projects/[slug]/+page.svelte', import.meta.url), 'utf8');
const imageComparisonSource = await readFile(new URL('../src/lib/ImageComparison.svelte', import.meta.url), 'utf8');
const appHtmlSource = await readFile(new URL('../src/app.html', import.meta.url), 'utf8');
const css = await readFile(new URL('../src/app.css', import.meta.url), 'utf8');
const labControls = await readFile(new URL('../src/lib/LabControls.svelte', import.meta.url), 'utf8');
const developerTools = await readFile(new URL('../src/lib/DeveloperTools.svelte', import.meta.url), 'utf8');
const projectActions = await readFile(new URL('../src/lib/ProjectActions.svelte', import.meta.url), 'utf8');
const previewImageComponent = await readFile(new URL('../src/lib/ProjectPreviewImage.svelte', import.meta.url), 'utf8');
const previewOptimizer = await readFile(new URL('../scripts/optimize-project-previews.mjs', import.meta.url), 'utf8');
const captureScript = await readFile(new URL('../scripts/capture-project-previews.mjs', import.meta.url), 'utf8');
const monitorWorkflow = await readFile(new URL('../.github/workflows/monitor-sites.yml', import.meta.url), 'utf8');
const responsiveBrowserScript = await readFile(new URL('../scripts/check-responsive.mjs', import.meta.url), 'utf8');


test('PixelForge case-study content and local file inputs cannot widen mobile layout tracks', () => {
  assert.match(projectDetailSource, /<main id="project-main" class="[^"]*\bmin-w-0\b/);
  assert.match(projectDetailSource, /class="mt-16 grid min-w-0 grid-cols-\[minmax\(0,1fr\)\][^"]*"/);
  assert.match(projectDetailSource, /<section class="min-w-0" aria-labelledby="overview-heading">/);
  assert.match(projectDetailSource, /<aside class="min-w-0 space-y-8">/);
  assert.match(imageComparisonSource, /<section class="[^"]*\bmin-w-0\b/);
  assert.match(imageComparisonSource, /<label class="grid min-w-0 max-w-full/);
  assert.ok(imageComparisonSource.includes('class="block min-w-0 max-w-full w-full'), 'Local image file inputs must shrink within their parent on narrow screens');
});

test('responsive browser QA distinguishes handset screenshots from the actual CSS viewport', () => {
  assert.match(responsiveBrowserScript, /isMobile: viewport\.mobile/);
  assert.match(responsiveBrowserScript, /hasTouch: viewport\.mobile/);
  assert.match(responsiveBrowserScript, /deviceScaleFactor: viewport\.mobile \? 2 : 1/);
  assert.match(responsiveBrowserScript, /await page\.setViewportSize\(\{ width: viewport\.width, height: viewport\.height \}\)/);
  assert.match(responsiveBrowserScript, /cssViewportWidth: window\.innerWidth/);
  assert.match(responsiveBrowserScript, /if \(viewport\.width <= 720\)[\s\S]*?projectColumns[\s\S]*?changelogColumns[\s\S]*?personalSpaceColumns/);
  assert.match(responsiveBrowserScript, /configuratorColumns,[\s\S]*?viewport\.width >= 1024 \? 2 : 1/);
  assert.match(responsiveBrowserScript, /diagnosticColumns,[\s\S]*?viewport\.width <= 560 \? 1 : 2/);
  assert.match(css, /@media \(max-width: 720px\)[\s\S]*?\.project-list \{ grid-template-columns: minmax\(0, 1fr\)/);
  assert.match(css, /@media \(max-width: 720px\)[\s\S]*?#updates \.updates-list > \.update-row \{[\s\S]*?grid-template-columns: minmax\(0, 1fr\)/);
  assert.match(css, /@media \(max-width: 720px\)[\s\S]*?\.terminal-layout \{[\s\S]*?grid-template-columns: minmax\(0, 1fr\)/);
  const desktopTerminalLayout = css.indexOf('.terminal-layout { grid-template-columns: minmax(0, 1.1fr) minmax(15rem, .9fr); }');
  const mobileTerminalLayout = css.lastIndexOf('.terminal-layout {');
  const mobileTerminalMedia = css.lastIndexOf('@media (max-width: 720px)', mobileTerminalLayout);
  assert.ok(mobileTerminalLayout > desktopTerminalLayout, 'Mobile terminal layout override must follow the desktop base rule in the cascade');
  assert.ok(mobileTerminalMedia > desktopTerminalLayout, 'Mobile terminal layout must be scoped to the narrow viewport breakpoint');
  const mobileTerminalRule = css.slice(mobileTerminalMedia, mobileTerminalLayout + 140).match(/\\.terminal-layout\\s*\\{([^}]*)\\}/)?.[1] ?? '';
  assert.match(mobileTerminalRule, /grid-template-columns:\\s*minmax\\(0, 1fr\\)/);
  assert.match(css, /@media \(max-width: 560px\) \{ \.diagnostic-grid \{ grid-template-columns: 1fr; \} \}/);
});

test('mobile navigation closes after selection and Escape restores focus to its trigger', () => {
  assert.match(source, /<details class="mobile-navigation">[\s\S]*?<summary class="mobile-navigation-trigger" aria-controls="mobile-navigation-panel" onkeydown=\{handleMobileNavigationKeydown\}>/);
  assert.match(source, /function closeMobileNavigation\(event\)[\s\S]*?closest\('details'\)\?\.removeAttribute\('open'\)/);
  assert.match(source, /function handleMobileNavigationKeydown\(event\)[\s\S]*?event\.key !== 'Escape'[\s\S]*?menu\.open = false[\s\S]*?menu\.querySelector\('summary'\)\?\.focus\(\)/);
  assert.match(source, /<a href=\{item\.href\} onclick=\{closeMobileNavigation\} onkeydown=\{handleMobileNavigationKeydown\}>/);
  assert.match(source, /rel="noopener noreferrer" onclick=\{closeMobileNavigation\} onkeydown=\{handleMobileNavigationKeydown\}>GitHub/);
});

test('homepage includes a dated updates section with verified release links', () => {
  assert.match(html, /Recent improvements/);
  assert.match(html, /15 Dec 2026/);
  assert.match(html, /Find ForgeKit in the project catalogue/);
  assert.match(html, /Salary Calculator destination corrected/);
  assert.match(html, /Preview captures fail independently/);
  assert.match(html, /Homepage health is reported separately/);
  assert.match(html, /Coordinated Universal Time \(UTC\) timestamp/);
  assert.match(html, /Full change history/);
});

test('mobile technical previews enforce a readable minimum font size', async () => {
  assert.match(css, /pre,\s*code,\s*kbd,\s*samp\s*\{\s*font-size:\s*max\(0\.75rem,\s*1em\)/);
  const responsive = await readFile(new URL('../scripts/check-responsive.mjs', import.meta.url), 'utf8');
  assert.match(responsive, /technicalTextFontSize\s*>=\s*12/);
});

test('About copy stays concise and readable for first-time visitors', () => {
  const configStart = personalSpaceConfigSource.indexOf('export const personalSpaceConfig = {');
  const aboutStart = personalSpaceConfigSource.indexOf('    about: {', configStart);
  const contactStart = personalSpaceConfigSource.indexOf('    contact: {', aboutStart);
  const aboutSource = personalSpaceConfigSource.slice(aboutStart, contactStart);
  const paragraphs = aboutSource.split(String.fromCharCode(10))
    .map((line) => line.trim())
    .filter((line) => line.startsWith("'") || line.startsWith('"'))
    .map((line) => line.slice(1, line.lastIndexOf(line[0])));
  assert.ok(paragraphs.length > 0, 'About section should retain its supporting copy');
  assert.ok(paragraphs.every((paragraph) => paragraph.trim().split(' ').filter(Boolean).length <= 20), 'Each About sentence should stay within 20 words');
  assert.ok(paragraphs.join(' ').trim().split(' ').filter(Boolean).length <= 45, 'About copy should remain concise enough to scan quickly');
});
test('homepage includes a meaningful page title and description', () => {
  assert.match(html, /<title>Leenus Darnal — I build useful things<\/title>/);
  assert.match(html, /<meta name="description" content="A personal space for useful web tools/);
});

test('homepage exposes the primary landmarks and skip link', () => {
  assert.match(html, /href="#main"[^>]*>Skip to content<\/a>/);
  assert.match(html, /<main id="main">/);
  assert.match(html, /<nav\b[^>]*aria-label="Main navigation"[^>]*>/);
  assert.match(html, /aria-labelledby="work-heading"/);
  assert.match(html, /aria-labelledby="contact-heading"/);
});

test('theme control has an accessible name and describes both states', () => {
  assert.match(html, /aria-label="Switch to light theme"/);
  assert.match(source, /aria-label=\{theme === 'dark' \? 'Switch to light theme' : 'Switch to dark theme'\}/);
});

test('initial theme bootstrap rejects invalid stored theme values', () => {
  assert.match(appHtmlSource, /saved === 'light' \|\| saved === 'dark' \? saved : preferred/);
  assert.doesNotMatch(appHtmlSource, /dataset\.theme = saved \|\| preferred/);
});

test('homepage includes a concise About section and navigation link', () => {
  assert.match(html, /href="#about"[^>]*>About<\/a>/);
  assert.match(html, /id="about"/);
  assert.match(html, /Curious by nature/);
  assert.match(html, /Open a tool and get started/);
});


test('homepage is framed as a personal project space, not a job-search portfolio', () => {
  assert.match(html, />Projects<\/a>/);
  assert.match(html, /PROJECTS &amp; EXPERIMENTS/);
  assert.match(html, /Explore projects/);
  assert.doesNotMatch(html, /Explore this site|hero-tool-launcher/);
  assert.match(personalSpaceConfigSource, /A personal space for useful web tools/);
  assert.doesNotMatch(source, /resume|résumé|download cv|hire me|open to work|job seeking|personal developer portfolio/i);
});

test('all configured live project destinations are represented in the generated homepage', () => {
  for (const url of [
    'https://pixelforge-studio-pied.vercel.app/',
    'https://leenusdarnal.github.io/sikkim-govt-salary-calculator-/',
    'https://pixelcutout-three.vercel.app/',
    'https://guitarlab.leenusdarnal.workers.dev/',
    'https://leenusdarnal.github.io/MeshSpace/',
    'https://leenusdarnal.github.io/ForgeKit/',
    'https://leenusdarnal.github.io/pdf-utils/',
    'https://gazette-desk.vercel.app/'
  ]) {
    assert.ok(html.includes(url), 'Missing project URL: ' + url);
  }
});

test('PDF Utils is listed as an early-access local PDF workspace with explicit limitations', () => {
  assert.match(projectsSource, /slug: 'pdf-utils'/);
  assert.match(projectsSource, /type: 'PDF WORKSPACE · EARLY ACCESS'/);
  assert.match(projectsSource, /https:\/\/leenusdarnal\.github\.io\/pdf-utils\//);
  assert.match(projectsSource, /The deployed PDF Utils workspace still labels Annotate as Planned/);
  assert.match(projectsSource, /repository README and feature documentation describe annotation implementation/);
  assert.match(projectsSource, /does not currently offer it as an available workflow/);
  assert.match(projectsSource, /Secure redaction is not implemented/);
  assert.ok(projectsSource.includes('Homepage runtime audit #51984816729 verified one synthetic one-page PDF text-extraction/TXT-download workflow'));
  assert.match(projectActions, /project\.slug === 'pdf-utils' \? 'Open Workspace/);
  assert.match(projectsSource, /visual: 'pdfutils'/);
  assert.match(projectDetailSource, /project\.slug === 'pdf-utils' \? 'Early-access workspace'/);
  assert.ok(html.includes('PDF Utils'));
  assert.ok(html.includes('https://leenusdarnal.github.io/pdf-utils/'));
});

test('Gazette Desk is an owner-approved public research preview with source and coverage caveats', () => {
  assert.match(projectsSource, /slug: 'gazette-desk'/);
  assert.match(projectsSource, /PUBLIC RESEARCH PREVIEW · SIKKIM GAZETTES/);
  assert.ok(projectsSource.includes('https://gazette-desk.vercel.app/'));
  assert.ok(projectsSource.includes('https://github.com/leenusdarnal/sikkim-gazette-research-desk'));
  assert.match(projectsSource, /not an exact completeness measure because portal rows can repeat Gazette numbers/);
  assert.match(projectsSource, /not an official Government of Sikkim website/i);
  assert.ok(projectActions.includes("project.slug === 'gazette-desk' ? 'Search Gazettes"));
  assert.ok(projectsSource.includes("visual: 'gazette'"));
  assert.ok(html.includes('Gazette Desk'));
  assert.ok(html.includes('https://gazette-desk.vercel.app/'));
});

test('ForgeKit homepage action points to its deployed documentation website', async () => {
  const catalogue = await readFile(new URL('../src/lib/projects.ts', import.meta.url), 'utf8');
  const actions = await readFile(new URL('../src/lib/ProjectActions.svelte', import.meta.url), 'utf8');
  assert.match(catalogue, /live: 'https:\/\/leenusdarnal\.github\.io\/ForgeKit\//);
  assert.match(actions, /href=\{project\.live\}/);
  assert.match(actions, /project\.slug === 'forgekit' \? 'Read Guide/);
});

test('primary navigation makes all major homepage sections directly discoverable', () => {
  for (const [label, href] of [
    ['Projects', '#work'],
    ['Updates', '#updates'],
    ['Experiments', '#experiments'],
    ['Space', '#space'],
    ['FAQ', '#faq'],
    ['About', '#about'],
    ['Contact', '#contact']
  ]) {
    assert.ok(personalSpaceConfigSource.includes(`{ label: '${label}', href: '${href}'`), 'Missing navigation item: ' + label);
  }
  assert.match(source, /personalSpaceConfig\.navigation\.filter/);
  assert.match(source, /<details class="mobile-navigation">/);
  assert.match(css, /@media \(min-width: 1200px\)/);
});

test('daily uptime monitoring checks linked project demos independently from homepage availability', () => {
  for (const url of [
    'https://pixelforge-studio-pied.vercel.app/',
    'https://leenusdarnal.github.io/sikkim-govt-salary-calculator-/',
    'https://pixelcutout-three.vercel.app/',
    'https://guitarlab.leenusdarnal.workers.dev/',
    'https://leenusdarnal.github.io/MeshSpace/',
    'https://leenusdarnal.github.io/ForgeKit/',
    'https://leenusdarnal.github.io/pdf-utils/'
  ]) {
    assert.ok(monitorWorkflow.includes(url), 'Missing monitored project URL: ' + url);
  }
  assert.match(monitorWorkflow, /schedule:/);
  assert.ok(monitorWorkflow.includes('  homepage:'), 'Homepage uptime must have its own job');
  assert.ok(monitorWorkflow.includes('  linked-projects:'), 'Linked projects must have a separate job');
});

test('PixelCutout case study matches its current one-image product scope', () => {
  assert.match(projectsSource, /name: 'PixelCutout'/);
  assert.match(projectsSource, /https:\/\/pixelcutout-three\.vercel\.app\//);
  assert.match(projectsSource, /https:\/\/github\.com\/leenusdarnal\/pixelcutout/);
  assert.match(projectsSource, /AI-assisted background removal/);
  assert.match(projectsSource, /manual colour selection/);
  assert.match(projectsSource, /one image at a time/i);
  assert.match(projectsSource, /20 MB, 16 megapixels and 10,000 pixels/);
  assert.match(projectsSource, /transparent PNG export/);
  assert.match(projectsSource, /manual colour removal works without downloading the AI model/i);
  assert.doesNotMatch(projectsSource, /Batch processing for up to 20 images|ZIP export and local erase\/restore tools|batch processor handles up to 20 images|crop presets/i);
  assert.match(projectsSource, /category: 'Image tool · AI & manual modes'/);
  assert.ok(projectsSource.includes('Clean-profile runtime audit #51987272513 (26 Dec 2026) re-passed synthetic 64×64 PNG manual colour removal and AI inference'));
  assert.doesNotMatch(projectsSource, /category: 'Image tool · Privacy-first'/);
  assert.match(projectActions, /\{#if project\.live\}/);
});

test('PixelForge portfolio details match its current SvelteKit project', () => {
  assert.match(projectsSource, /stack: \['SvelteKit', 'Tailwind CSS', 'Canvas API'\]/);
  assert.match(projectsSource, /Editable text layers/);
  assert.match(projectsSource, /24 MP document target/);
  assert.match(projectsSource, /offline-first image editor/);
  assert.match(projectsSource, /export a \.pfs file for a separate backup/);
});

test('salary calculator details match the current application and remain clearly non-authoritative', () => {
  assert.match(projectsSource, /not an official Government of Sikkim calculator/);
  assert.ok(projectsSource.includes('https://leenusdarnal.github.io/sikkim-govt-salary-calculator-/'));
  assert.ok(projectsSource.includes('https://github.com/leenusdarnal/sikkim-govt-salary-calculator-'));
  assert.match(projectsSource, /stack: \['SvelteKit 3', 'Svelte 5', 'TypeScript', 'Tailwind CSS 4'\]/);
  assert.match(projectsSource, /23 pay levels · 794 cells/);
  assert.match(projectsSource, /Temporary-pay and arrears planners/);
  assert.match(projectsSource, /GPF, service history and payslip tools/);
  assert.match(projectsSource, /temporary pay, arrears, GPF, pay progression and payslip generation/);
  assert.ok(projectsSource.includes('synthetic arithmetic/reset workflow'));
  assert.match(projectsSource, /all 794 populated cells/);
  assert.match(projectsSource, /549 values cross-check against State Bank of Sikkim Annexure-I/);
  assert.match(projectsSource, /245 Gazette-only values are manually transcribed/);
  assert.match(projectsSource, /second independent reviewer sign-off.*pending/);
});

test('external links opened in new tabs use safe rel attributes', () => {
  const externalLinks = [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)];
  assert.ok(externalLinks.length > 0, 'Expected at least one external link');
  for (const [anchor] of externalLinks) {
    assert.match(anchor, /rel="noopener noreferrer"/);
  }
});

test('canonical and social metadata use the primary site URL', () => {
  assert.match(html, /rel="canonical" href="https:\/\/leenusdarnal\.github\.io\//);
  assert.match(html, /property="og:image" content="https:\/\/leenusdarnal\.github\.io\/og-image\.png"/);
  assert.match(html, /property="og:image:type" content="image\/png"/);
  assert.match(html, /property="og:image:width" content="1200"/);
  assert.match(html, /property="og:image:height" content="630"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.match(html, /application\/ld\+json/);
});

test('robots and sitemap are included in the static output', () => {
  assert.match(robots, /User-agent: \*/);
  assert.match(robots, /Sitemap: https:\/\/leenusdarnal\.github\.io\/sitemap\.xml/);
  assert.match(sitemap, /<loc>https:\/\/leenusdarnal\.github\.io\/<\/loc>/);
});

test('theme toggle responsive size classes never shrink below a 44px target', () => {
  const themeToggle = source.match(/<button\b(?=[^>]*class="[^"]*\btheme-toggle\b)[^>]*>/);
  assert.ok(themeToggle, 'Homepage theme toggle button must exist');
  const classAttribute = themeToggle[0].match(/class="([^"]+)"/)?.[1] ?? '';
  const sizeClasses = classAttribute.split(/\s+/).filter((name) => /(?:^|:)size-\d/.test(name));

  assert.ok(sizeClasses.includes('size-11'), 'Theme toggle must retain its 44px base target');
  for (const sizeClass of sizeClasses) {
    const match = sizeClass.match(/(?:^|:)size-(\d+(?:\.\d+)?)/);
    assert.ok(match, 'Unexpected non-numeric theme toggle size class: ' + sizeClass);
    assert.ok(Number(match[1]) >= 11, 'Responsive theme toggle target must remain at least 44px: ' + sizeClass);
  }
});

test('responsive browser QA records decoded project preview selections at every viewport', async () => {
  const script = await readFile(new URL('../scripts/check-responsive.mjs', import.meta.url), 'utf8');
  assert.match(script, /\[data-project-card\] picture > img/);
  assert.match(script, /image\.decode\(\)/);
  assert.match(script, /image\.currentSrc/);
  assert.match(script, /image\.naturalWidth/);
  assert.match(script, /image\.naturalHeight/);
  assert.match(script, /source\.srcset/);
  assert.match(script, /source\.sizes/);
  assert.match(script, /selectedMatchesSrcset/);
  assert.match(script, /selectedWidthMatchesDescriptor/);
  assert.match(script, /naturalWidth is density-corrected using the selected srcset candidate and sizes slot/);
  assert.match(script, /preview\.variantWidth >= preview\.requiredPixelWidth \* 0\.85/);
  assert.doesNotMatch(script, /preview\.naturalWidth\s*(?:>=|===|>)\s*preview\.(?:requiredPixelWidth|variantWidth|renderedWidth)/, 'Density-corrected naturalWidth must not be treated as a physical source width or rendered box equality');
  assert.match(script, /density-corrected/);
  assert.match(script, /projectPreviews/);
  assert.match(script, /transferSize/);
  assert.match(script, /encodedBodySize/);
  assert.match(script, /preview\.variantWidth <= maxEfficientVariantWidth/);
  assert.match(script, /Math\.max\(768, Math\.ceil\(preview\.requiredPixelWidth \/ 0\.85\)\)/);
  assert.doesNotMatch(script, /preview\.variantWidth <= 768/, 'Tablet source selection must account for rendered width and device-pixel ratio');
});

test('responsive browser QA covers both themes at every viewport', async () => {
  const script = await readFile(new URL('../scripts/check-responsive.mjs', import.meta.url), 'utf8');
  assert.match(script, /const themes = \['dark', 'light'\]/);
  assert.match(script, /for \(const theme of themes\)/);
  assert.match(script, /homepage-.*viewport\.name.*theme/);
  assert.match(script, /if \(!localStorage\.getItem\('site-theme'\)\)/, 'Theme setup must not overwrite the saved preference on reload');
});

test('accessibility QA runs even when responsive viewport checks fail', async () => {
  const workflow = await readFile(new URL('../.github/workflows/responsive-browser-qa.yml', import.meta.url), 'utf8');
  const step = workflow.match(/- name: Run WCAG 2\.2 A\/AA and keyboard accessibility checks[\s\S]*?run: node scripts\/check-accessibility\.mjs/);
  assert.ok(step, 'Accessibility QA step must remain present');
  assert.match(step[0], /if: always\(\)/, 'Accessibility QA must run after a responsive test failure');
});

function relativeLuminance(hex) {
  const channels = [1, 3, 5].map((start) => {
    const channel = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrastRatio(foreground, background) {
  const values = [relativeLuminance(foreground), relativeLuminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

function readThemeVariables(block) {
  return Object.fromEntries(
    [...block.matchAll(/--(page|panel|panel-soft|ink|muted|accent):\s*(#[0-9a-fA-F]{6})/g)]
      .map(([, name, value]) => [name, value])
  );
}

test('theme text and accent colours meet 4.5:1 contrast against site surfaces', () => {
  const lightBlock = css.match(/:root\s*\{([^}]+)\}/)?.[1];
  const darkBlock = css.match(/:root\[data-theme="dark"\]\s*\{([^}]+)\}/)?.[1];
  assert.ok(lightBlock, 'Light theme variables must exist');
  assert.ok(darkBlock, 'Dark theme variables must exist');

  for (const [themeName, variables] of [
    ['light', readThemeVariables(lightBlock)],
    ['dark', readThemeVariables(darkBlock)]
  ]) {
    for (const foreground of ['ink', 'muted', 'accent']) {
      for (const background of ['page', 'panel', 'panel-soft']) {
        const ratio = contrastRatio(variables[foreground], variables[background]);
        assert.ok(
          ratio >= 4.5,
          themeName + ' theme ' + foreground + ' on ' + background + ' is ' + ratio.toFixed(2) + ':1'
        );
      }
    }
  }
});

test('layout includes responsive gutters, type and hero sizing for phone through desktop', () => {
  assert.ok(html.includes('px-4 min-[480px]:px-5 sm:px-8 lg:px-10'));
  assert.ok(html.includes('hero-title'));
  assert.ok(html.includes('hero-section'));
  assert.ok(html.includes('Explore projects'));
  assert.ok(!html.includes('hero-tool-launcher'));
  assert.ok(!html.includes('hero-watermark'));
  assert.ok(html.includes('hero-section'));
  assert.ok(!html.includes('lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]'));
  assert.ok(html.includes('quiet-disclosure'));
  assert.ok(css.includes('min-height: 0;'));
  assert.ok(css.includes('@media (max-width: 479px)'));
});

test('mobile navigation and primary actions retain comfortable touch targets', () => {
  assert.ok(html.includes('min-h-11'));
  assert.ok(html.includes('size-11 shrink-0 place-items-center'));
});

test('mobile menu accessible name includes its visible Menu label', () => {
  const summary = html.match(/<summary[^>]*class="mobile-navigation-trigger"[^>]*>[\s\S]*?<\/summary>/)?.[0];
  assert.ok(summary, 'Missing mobile navigation disclosure');
  assert.match(summary, /<span>Menu<\/span>/);
  assert.doesNotMatch(summary, /aria-label=/);
  assert.match(summary, /aria-hidden="true"/);
});

test('the document prevents horizontal page overflow and retains reduced-motion support', () => {
  assert.ok(css.includes('overflow-x: clip'));
  assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'));
  assert.ok(css.includes('scroll-padding-top: 1rem'));
});


test('each selected project has a prerendered case study page', async () => {
  const projects = [
    ['pixelforge-studio', 'PixelForge Studio'],
    ['meshspace', 'MeshSpace'],
        ['sikkim-government-salary-calculator', 'Sikkim Government Salary Calculator'],
    ['pixelcutout', 'PixelCutout'],
    ['guitarlab', 'GuitarLab'],
    ['forgekit', 'ForgeKit'],
    ['pdf-utils', 'PDF Utils'],
    ['gazette-desk', 'Gazette Desk']
  ];

  for (const [slug, name] of projects) {
    const page = await readFile(new URL(`projects/${slug}/index.html`, buildUrl), 'utf8');
    assert.ok(page.includes('<h1'), 'Missing page heading: ' + name);
    assert.ok(page.includes(name), 'Missing project name in case study: ' + name);
    assert.ok(page.includes('<title>') && page.includes('Leenus Darnal</title>'), 'Missing page title: ' + name);
    assert.match(page, /rel="canonical"/);
    assert.ok(page.includes('href="/#work"') || page.includes('href="/"'), 'Missing return navigation: ' + name);
    assert.ok(page.includes('Project lifecycle and verification'), 'Missing lifecycle metadata: ' + name);
    assert.ok(page.includes('Latest source update'), 'Missing source activity record: ' + name);
    assert.ok(page.includes('snapshot checked 2026-12-29'), 'Missing current commit snapshot date: ' + name);
  }
});

test('sitemap contains exactly the homepage and current catalogue routes', () => {
  const origin = 'https://leenusdarnal.github.io';
  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url.trim());
  const projectSlugs = [...projectsSource.matchAll(/^\s+slug: '([^']+)'/gm)].map(([, slug]) => slug);
  const expectedUrls = [origin + '/', ...projectSlugs.map((slug) => origin + '/projects/' + slug + '/')];

  assert.ok(sitemapUrls.length > 0, 'Generated sitemap must contain URLs');
  assert.equal(new Set(sitemapUrls).size, sitemapUrls.length, 'Sitemap URLs must not be duplicated');
  assert.ok(sitemapUrls.every((url) => {
    try {
      const parsed = new URL(url);
      return parsed.origin === origin && parsed.pathname.endsWith('/');
    } catch {
      return false;
    }
  }), 'Sitemap URLs must be same-origin canonical trailing-slash URLs');
  assert.deepEqual([...sitemapUrls].sort(), [...expectedUrls].sort(), 'Sitemap must match the homepage and shared project catalogue exactly');
  assert.doesNotMatch(sitemap, /metronome/i, 'Removed projects must not remain in the sitemap');
});
 
test('homepage links each project to its case study', () => {
  for (const slug of [
    'pixelforge-studio',
    'meshspace',
    'sikkim-government-salary-calculator',
    'pixelcutout',
    'guitarlab',
    'forgekit',
    'pdf-utils',
    'gazette-desk'
  ]) {
    assert.ok(html.includes(`/projects/${slug}/`), 'Missing case study link: ' + slug);
  }
});

test('CI validates pull requests and main pushes with supported dependency installs', async () => {
  const ci = await readFile(new URL('../.github/workflows/verify-sveltekit.yml', import.meta.url), 'utf8');
  assert.match(ci, /pull_request:/);
  assert.match(ci, /branches: \[main\]/);
  assert.match(ci, /push:\n\s+branches: \[main,/);
  assert.match(ci, /run: npm ci --no-audit --no-fund/);
  assert.match(ci, /npm install --no-save --package-lock=false sharp@0\.35\.5/);
  assert.match(ci, /startsWith\(github\.head_ref, 'optimize-project-previews-'\)/);
  assert.doesNotMatch(ci, /npm install(?! --no-save --package-lock=false sharp@0\.35\.5)/);
  assert.doesNotMatch(ci, /if \[ -f package-lock/);
});

test('Pages deployment uses reproducible cached installs and only deploys main', async () => {
  const deploy = await readFile(new URL('../.github/workflows/deploy.yml', import.meta.url), 'utf8');
  assert.match(deploy, /branches:\n\s+- main/);
  assert.match(deploy, /run: npm ci --no-audit --no-fund/);
  assert.doesNotMatch(deploy, /npm install/);
  assert.doesNotMatch(deploy, /if \[ -f package-lock/);
  assert.match(deploy, /path: build/);
});


test('all live project case studies use genuine, same-origin application previews', async () => {
  const previews = [
    ['pixelforge-studio', 'images/project-previews/pixelforge.jpg'],
    ['sikkim-government-salary-calculator', 'images/project-previews/salary-calculator.jpg'],
    ['pixelcutout', 'images/project-previews/pixelcutout.jpg'],
      ];
  for (const [slug, assetPath] of previews) {
    const page = await readFile(new URL(`projects/${slug}/index.html`, buildUrl), 'utf8');
    const image = await readFile(new URL(assetPath, buildUrl));
    assert.ok(image.length > 1000, 'Preview asset is missing or empty: ' + assetPath);
    assert.ok(page.includes(`src="/${assetPath}"`), 'Case study must use a same-origin preview: ' + slug);
    assert.match(page, /Authentic interface preview/);
    assert.doesNotMatch(page, /An authentic screenshot is not yet available/);
  }
  for (const previewPath of [
    'images/project-previews/pixelforge.jpg',
    'images/project-previews/salary-calculator.jpg',
    'images/project-previews/pixelcutout.jpg'
  ]) {
    assert.ok(projectsSource.includes(`'/${previewPath}'`), 'Catalogue must use local preview asset: ' + previewPath);
  }
});

test('homepage uses live application screenshots and self-hosted brand assets', () => {
  assert.match(html, /Live application preview|Live app/);
  for (const path of [
    '/images/project-previews/pixelforge.jpg',
    '/images/project-previews/salary-calculator.jpg',
    '/images/project-previews/pixelcutout.jpg',
    '/images/project-previews/optimized/pixelforge-studio-480.avif',
    '/images/project-previews/optimized/sikkim-government-salary-calculator-480.avif',
    '/images/project-previews/optimized/pixelcutout-480.avif',
  ]) {
    assert.ok(html.includes(path), 'Missing same-origin preview: ' + path);
  }
  assert.match(projectsSource, /visual: 'pixel'/);
  assert.ok(html.includes('/images/project-icons/pixelcutout-icon.svg'));
  assert.doesNotMatch(html, /Interface illustration/);
});


test('all project preview images use responsive AVIF/WebP with authentic original fallbacks', async () => {
  assert.match(previewImageComponent, /<picture/);
  assert.match(previewImageComponent, /type="image\/avif"/);
  assert.match(previewImageComponent, /type="image\/webp"/);
  assert.match(previewImageComponent, /loading="lazy" decoding="async"/);
  assert.match(previewImageComponent, /\/images\/project-previews\/optimized\//);
  assert.match(previewOptimizer, /const WIDTHS = \[480, 768, 1200, 1440\]/);
  assert.match(previewOptimizer, /quality: 52/);
  assert.match(previewOptimizer, /quality: 82/);
  for (const slug of ['meshspace', 'guitarlab', 'forgekit', 'pdf-utils', 'gazette-desk']) {
    assert.ok(captureScript.includes(`slug: '${slug}'`) || captureScript.includes(`file: '${slug}.jpg'`), `Missing capture target: ${slug}`);
    assert.ok(previewOptimizer.includes(`slug: '${slug}'`), `Missing optimizer input: ${slug}`);
  }
  assert.match(previewOptimizer, /originalsPreserved: true/);
  assert.match(source, /<ProjectPreviewImage slug=\{projects\[0\]\.slug\}/);
  assert.ok(source.includes('sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1023px) calc(100vw - 4rem), 48vw"'), 'Featured preview sizes must reflect the full-width tablet layout and split desktop layout');
  assert.match(source, /<ProjectPreviewImage slug=\{project\.slug\}/);
  assert.match(projectDetailSource, /<ProjectPreviewImage slug=\{project\.slug\}/);

  const pages = [
    ['pixelforge-studio', '/images/project-previews/pixelforge.jpg'],
        ['sikkim-government-salary-calculator', '/images/project-previews/salary-calculator.jpg'],
    ['pixelcutout', '/images/project-previews/pixelcutout.jpg']
  ];
  for (const [slug, fallback] of pages) {
    const page = await readFile(new URL(`projects/${slug}/index.html`, buildUrl), 'utf8');
    assert.ok(page.includes(fallback), slug + ' must retain its authentic screenshot fallback');
    assert.ok(page.includes(`/images/project-previews/optimized/${slug}-480.avif`), slug + ' is missing AVIF srcset');
    assert.ok(page.includes(`/images/project-previews/optimized/${slug}-1440.webp`), slug + ' is missing WebP srcset');
  }
});

test('responsive modern project image variants exist in the production build when required', { skip: process.env.REQUIRE_OPTIMIZED_PREVIEWS !== '1' }, async () => {
  const slugs = ['pixelforge-studio', 'sikkim-government-salary-calculator', 'pixelcutout'];
  for (const slug of slugs) {
    for (const width of [480, 768, 1200, 1440]) {
      for (const format of ['avif', 'webp']) {
        const asset = await readFile(new URL(`images/project-previews/optimized/${slug}-${width}.${format}`, buildUrl));
        assert.ok(asset.length > 0, `Empty ${format} preview: ${slug}-${width}`);
      }
    }
  }
});

test('case studies provide social preview metadata', async () => {
  for (const slug of ['pixelforge-studio', 'sikkim-government-salary-calculator', 'pixelcutout']) {
    const page = await readFile(new URL(`projects/${slug}/index.html`, buildUrl), 'utf8');
    assert.match(page, /property="og:image"/);
    assert.match(page, /name="twitter:card" content="summary_large_image"/);
  }
});


test('accent buttons use theme-aware high-contrast foregrounds', async () => {
  assert.ok(!html.includes('text-[#10150d]'));
  assert.ok(html.includes('text-[var(--accent-contrast)]'));
  for (const slug of ['pixelforge-studio', 'sikkim-government-salary-calculator', 'pixelcutout']) {
    const page = await readFile(new URL(`projects/${slug}/index.html`, buildUrl), 'utf8');
    assert.ok(!page.includes('text-[#10150d]'));
  }
});

test('the home link accessible name includes its visible brand label', () => {
  assert.ok(html.includes('aria-label="L. Leenus Darnal. — home"'));
});

test('homepage project preview panels show screenshot imagery with real app brand markers', () => {
  assert.ok(html.includes('/images/project-previews/pixelforge.jpg'));
  assert.ok(html.includes('/images/project-previews/pixelcutout.jpg'));
  assert.ok(html.includes('/images/project-previews/salary-calculator.jpg'));
  assert.match(projectsSource, /visual: 'pixel'/);
  assert.ok(html.includes('/images/project-icons/pixelcutout-icon.svg'));
});


test('homepage social preview uses a PNG and an Apple touch icon is linked', () => {
  assert.match(html, /og-image\.png/);
  assert.match(html, /twitter:image" content="https:\/\/leenusdarnal\.github\.io\/og-image\.png"/);
  assert.match(appHtmlSource, /apple-touch-icon\.png/);
});

test('Slate & Emerald reference palette and sticky glass navigation are applied', () => {
  assert.match(css, /--page:\s*#f8fafc/);
  assert.match(css, /--panel:\s*#ffffff/);
  assert.match(css, /--panel-soft:\s*#f1f5f9/);
  assert.match(css, /--page:\s*#0b0f19/);
  assert.match(css, /--panel:\s*#111827/);
  assert.match(css, /--panel-soft:\s*#1e293b/);
  assert.match(css, /backdrop-filter:\s*blur\(12px\)/);
  assert.match(source, /site-header/);
  assert.match(source, /personal-space\.config\.ts/);
  assert.ok(source.includes("import('../lib/PersonalSpaceConfigurator.svelte')"));
  assert.match(personalSpaceConfigSource, /export const personalSpaceConfig =/);
  assert.match(personalSpaceConfigSource, /palette: 'Slate & Emerald'/);
  assert.match(personalSpaceConfigSource, /hosting: 'GitHub Pages'/);
  assert.match(personalSpaceConfigSource, /defaultTheme: 'system'/);
  assert.match(personalSpaceConfigSource, /themeStorageKey: 'site-theme'/);
  assert.match(css, /--font-mono: "Fira Code"/);
});




test('personal-space panel is driven by a dedicated TypeScript config module', () => {
  for (const field of ['identity:', 'site:', 'appearance:', 'sections:', 'navigation:', 'content:', 'focus:', 'principles:', 'socialImage:', 'defaultTheme:']) {
    assert.ok(personalSpaceConfigSource.includes(field), `Missing config field: ${field}`);
  }
  assert.match(source, /personalSpaceConfig\.content\.personalSpace\.focus/);
  assert.match(source, /personalSpaceConfig\.content\.personalSpace\.principles/);
  assert.match(source, /personalSpaceConfig\.site\.title/);
  assert.match(source, /personalSpaceConfig\.appearance\.themeStorageKey/);
  assert.match(source, /personalSpaceConfig\.sections\.projects/);
  assert.match(source, /personalSpaceConfig\.navigation\.filter/);
  assert.match(source, /JSON\.stringify\(\{/);
  assert.match(html, /personal-space\.config\.ts/);
  assert.match(html, /leenus\.lab/);
  assert.match(html, /GitHub Pages/);
  assert.match(html, /Useful over flashy/);
  assert.match(html, /Curiosity over perfection/);
});

test('theme colour metadata matches the current Slate & Emerald surfaces', () => {
  assert.match(source, /personalSpaceConfig\.appearance\.themeColors\.dark/);
  assert.match(source, /personalSpaceConfig\.appearance\.themeColors\.light/);
});

test('accent foregrounds are explicitly applied to visible CTA text', async () => {
  assert.ok(source.includes('style="color: var(--accent-contrast)"'));
  const detail = await readFile(new URL('../src/routes/projects/[slug]/+page.svelte', import.meta.url), 'utf8');
  assert.ok(detail.includes('style="color: var(--accent-contrast)"'));
});


test('project catalogue is filter-free while developer tools remain optional', () => {
  assert.match(source, /<LabControls projects=/);
  assert.match(source, /#each catalogueProjects as project/);
  assert.doesNotMatch(source, /project-filter|projectFilter|projectFilters|visibleProjects|Filter projects/);
  assert.doesNotMatch(css, /project-filter-(bar|controls|button|status)/);
  assert.doesNotMatch(labControls, /Filter projects|filter-pill|activeFilter|setFilter/);
  assert.match(labControls, /For developers: inspect this site/);
  assert.match(labControls, /DeveloperTools/);
  assert.match(projectActions, /git clone /);
  assert.match(projectActions, /Inspect Architecture/);
});

test('homepage provides practical visitor FAQs and conservative privacy guidance', () => {
  assert.match(html, /Before you get started/);
  assert.match(html, /Do my files leave my device/);
  assert.match(html, /Offline support varies/);
  assert.match(html, /Are salary estimates official/);
  assert.ok(html.includes('10 GET requests for Hugging Face model/CDN assets and two GET requests for ONNX Runtime WASM assets from jsDelivr'));
  assert.ok(projectsSource.includes('Clean-profile runtime audit #51987272513 (26 December 2026) verified a synthetic 64×64 manual and AI workflow'));
  assert.match(html, /browser storage may still be cleared or evicted/);
  assert.doesNotMatch(html, /without uploading your image/i);
  assert.doesNotMatch(projectsSource, /IMAGE TOOL · PRIVACY-FIRST/);
  assert.match(projectsSource, /Clean-profile runtime audit #51915537071/);
  assert.match(projectsSource, /does not certify salary rules, current rates,.*official pay determination/);
});

test('linked-app privacy copy uses current bounded runtime evidence and preserves deployment caveats', () => {
  assert.match(projectsSource, /source HEAD was d101ed705edfa0bd96d28011fac71c61b82d1707/);
  assert.ok(projectsSource.includes('feaa7aa4558457498e1a9e3905a5fba697982dd6'));
  assert.ok(projectsSource.includes('2bd719b711678d8a0f00ab51816888c74077bcb9'));
  assert.match(projectsSource, /not proof of the exact deployed build|live deployment was not independently attested/);
  assert.match(projectsSource, /second independent reviewer sign-off.*pending/);
  assert.match(source, /Clean-profile runtime audit #51915537071/);
  assert.doesNotMatch(source, /all physical devices passed|fully privacy certified/i);
});

test('client diagnostics report WebGPU, FP16, buffer limits, isolation and display capabilities', () => {
  for (const term of ['requestAdapter', 'shader-f16', 'maxBufferSize', 'crossOriginIsolated', 'deviceMemory', 'color-gamut: p3', 'Copy JSON Report']) {
    assert.ok(developerTools.includes(term), 'Missing diagnostics capability: ' + term);
  }
});

test('keyboard palette and raw JSON view are available without a UI dependency', () => {
  assert.match(developerTools, /metaKey \|\| event\.ctrlKey/);
  assert.match(developerTools, /ArrowDown/);
  assert.match(developerTools, /ArrowUp/);
  assert.match(developerTools, /Toggle Raw JSON Mode/);
  assert.match(developerTools, /<dialog/);
});

test('external font stylesheet requests are removed in favour of local system fallbacks', () => {
  assert.doesNotMatch(appHtmlSource, /fonts\.googleapis\.com|fonts\.gstatic\.com/);
});


test('command palette keyboard selection spans both commands and projects', () => {
  assert.match(developerTools, /paletteItems = \$derived/);
  assert.match(developerTools, /matchingProjects\.map/);
  assert.match(developerTools, /\(selectedIndex \+ 1\) % paletteItems\.length/);
  assert.match(developerTools, /\(selectedIndex - 1 \+ paletteItems\.length\) % paletteItems\.length/);
  assert.match(developerTools, /onToggleTheme/);
  assert.match(source, /onToggleTheme=\{toggleTheme\}/);
});

test('hardware diagnostics include SharedArrayBuffer, CPU, display and refresh telemetry', () => {
  for (const term of ['SharedArrayBuffer', 'crossOriginIsolated', 'hardwareConcurrency', 'maxStorageBufferBindingSize', 'devicePixelRatio', 'colorDepth', 'Refresh']) {
    assert.ok(developerTools.includes(term), 'Missing diagnostics detail: ' + term);
  }
  assert.match(developerTools, /Last checked:/);
});

test('copy actions include a clipboard fallback and accessible confirmation', () => {
  assert.match(developerTools, /document\.execCommand\('copy'\)/);
  assert.match(projectActions, /document\.execCommand\('copy'\)/);
  assert.match(projectActions, /aria-live="polite"/);
  assert.match(projectActions, /Could not copy the clone command/);
  assert.match(projectActions, /copyStatus/);
  assert.match(developerTools, /Clipboard unavailable/);
});

test('architecture drawers and command palette retain visible keyboard focus', () => {
  assert.match(css, /architecture-toggle/);
  assert.match(css, /command-item\[aria-selected="true"\]/);
  assert.match(css, /focus-visible/);
  assert.match(developerTools, /role="listbox"/);
  assert.match(developerTools, /aria-selected=\{selectedIndex === index\}/);
});

test('homepage does not make visitor-side GitHub repository metadata requests', () => {
  assert.doesNotMatch(source, /RepoMetadata/);
  assert.doesNotMatch(source, /api\.github\.com/);
  assert.doesNotMatch(source, /data-repo-meta|data-repo-stars/);
  assert.doesNotMatch(source, /sessionStorage\.setItem\(['"]leenus_lab_repos_v1/);
});


test('Inter and Fira Code use local optional font faces to prevent late font-swap layout shifts', () => {
  const faces = css.split('@font-face {').slice(1).map((block) => block.split('}')[0]);
  assert.equal(faces.length, 6);
  for (const weight of [400, 500, 600, 700]) {
    const face = faces.find((block) => block.includes('font-family: "Inter"') && block.includes(`font-weight: ${weight};`));
    assert.ok(face, 'Inter weight ' + weight + ' is bundled locally');
    assert.ok(face.includes('font-display: optional;'));
    assert.ok(face.includes(`inter-latin-${weight}-normal.woff2`));
  }
  for (const weight of [400, 500]) {
    const face = faces.find((block) => block.includes('font-family: "Fira Code"') && block.includes(`font-weight: ${weight};`));
    assert.ok(face, 'Fira Code weight ' + weight + ' is bundled locally');
    assert.ok(face.includes('font-display: optional;'));
    assert.ok(face.includes(`fira-code-latin-${weight}-normal.woff2`));
  }
  assert.match(css, /--font-sans: "Inter"/);
  assert.match(css, /--font-mono: "Fira Code"/);
  assert.ok(!css.includes('@import "@fontsource/inter/'));
  assert.ok(!css.includes('@import "@fontsource/fira-code/'));
  assert.ok(!appHtmlSource.includes('fonts.googleapis.com'));
  assert.ok(!appHtmlSource.includes('fonts.gstatic.com'));
});


test('source-only architecture experiments document verified repositories without inventing live demos', () => {
  const componentPath = new URL('../src/lib/ArchitectureExperiments.svelte', import.meta.url);
  return readFile(componentPath, 'utf8').then((component) => {
    for (const [name, repository] of [
      ['Breadit', 'https://github.com/leenusdarnal/breadit'],
      ['Chirp', 'https://github.com/leenusdarnal/chirp'],
      ['ROFC Web Hub', 'https://github.com/leenusdarnal/rofc-website']
    ]) {
      assert.ok(component.includes(name), 'Missing source experiment: ' + name);
      assert.ok(component.includes(repository), 'Missing source repository link: ' + repository);
    }
    assert.match(component, /Source only/);
    assert.match(component, /Inspect Architecture/);
    assert.match(component, /Browse source repository/);
    assert.doesNotMatch(component, /Launch App|Live Demo|vercel\.app/);
    for (const detail of [
      'Next.js App Router', 'NextAuth GitHub OAuth', 'PostgreSQL',
      'Next.js Pages Router', 'Clerk middleware', 'tRPC',
      'Upstash Redis', 'SvelteKit', 'Svelte 4', 'local WebP assets'
    ]) {
      assert.ok(component.includes(detail), 'Missing verified architecture detail: ' + detail);
    }
    assert.match(html, /More things in the workshop/);
    assert.match(html, /Source only/);
  });
});


test('cross-origin isolation shim scopes COOP and credentialless COEP to document navigations', async () => {
  const worker = await readFile(new URL('../static/coi-serviceworker.js', import.meta.url), 'utf8');
  const registration = await readFile(new URL('../src/lib/cross-origin-isolation.js', import.meta.url), 'utf8');
  assert.match(worker, /request\.mode !== 'navigate'/);
  assert.match(worker, /url\.origin !== self\.location\.origin/);
  assert.match(worker, /Cross-Origin-Opener-Policy', 'same-origin'/);
  assert.match(worker, /Cross-Origin-Embedder-Policy', 'credentialless'/);
  assert.match(worker, /new Response\(response\.body/);
  assert.doesNotMatch(worker, /caches\.open|caches\.match/);
  assert.match(registration, /navigator\.serviceWorker\.register\('\/coi-serviceworker\.js'/);
  assert.match(registration, /updateViaCache: 'none'/);
  assert.match(registration, /window\.isSecureContext/);
  assert.match(registration, /controllerchange/);
  assert.match(source, /registerCrossOriginIsolation/);
  assert.match(developerTools, /Reload to enable shared memory/);
  assert.match(developerTools, /reloadAttempted/);
  assert.match(developerTools, /Cross-origin isolation did not activate in this browser/);
  assert.match(developerTools, /crossOriginIsolation: isolationState/);
  assert.ok(developerTools.includes('runtime_inspector.sh'));
});


test('Lighthouse retains its raw report even when quality thresholds fail', async () => {
  const workflow = await readFile(new URL('../.github/workflows/lighthouse.yml', import.meta.url), 'utf8');
  const reporter = await readFile(new URL('../scripts/report-lighthouse.js', import.meta.url), 'utf8');
  const uploadIndex = workflow.indexOf('name: Upload Lighthouse report');
  const gateIndex = workflow.indexOf('name: Summarise audit scores and enforce quality floor');
  assert.ok(uploadIndex >= 0 && gateIndex > uploadIndex, 'The report must upload before the quality gate');
  assert.match(workflow.slice(uploadIndex, gateIndex), /if: always\(\)/);
  assert.match(workflow.slice(uploadIndex, gateIndex), /if-no-files-found: warn/);
  assert.match(reporter, /first-contentful-paint/);
  assert.match(reporter, /largest-contentful-paint/);
  assert.match(reporter, /total-blocking-time/);
  assert.match(reporter, /cumulative-layout-shift/);
  assert.match(reporter, /overallSavingsMs/);
  assert.match(reporter, /GITHUB_STEP_SUMMARY/);
});


test('source-only experiments provide a quick clone action without implying a live demo', async () => {
  const component = await readFile(new URL('../src/lib/ArchitectureExperiments.svelte', import.meta.url), 'utf8');
  assert.match(component, /async function copyClone\(repository\)/);
  assert.match(component, /git clone ' \+ repository \+ '\.git'/);
  assert.match(component, /navigator\.clipboard\?\.writeText/);
  assert.match(component, /document\.execCommand\('copy'\)/);
  assert.match(component, /aria-label=\{'Copy git clone command for ' \+ experiment\.name\}/);
  assert.match(component, /aria-live="polite"/);
  for (const repository of [
    'https://github.com/leenusdarnal/breadit',
    'https://github.com/leenusdarnal/chirp',
    'https://github.com/leenusdarnal/rofc-website'
  ]) {
    assert.ok(component.includes(repository), 'Missing quick-clone repository: ' + repository);
  }
});


test('Runtime Inspector reports real page performance, network and origin storage diagnostics', () => {
  for (const term of [
    'schemaVersion: 2',
    'getEntriesByType(\'navigation\')',
    'first-contentful-paint',
    'timeToFirstByteMs',
    'domContentLoadedMs',
    'reportedTransferBytes',
    'navigator.onLine',
    'effectiveType',
    'downlinkMbps',
    'storageApi.estimate',
    'storageApi.persisted',
    'viewportWidth',
    'prefers-reduced-motion',
    'Page performance & network',
    'Storage & device context',
    'not sent by this inspector to a remote service'
  ]) {
    assert.ok(developerTools.includes(term), 'Missing Runtime Inspector v2 capability: ' + term);
  }
  assert.match(developerTools, /window\.addEventListener\('online'/);
  assert.match(developerTools, /window\.addEventListener\('offline'/);
  assert.match(developerTools, /window\.removeEventListener\('online'/);
  assert.match(developerTools, /aria-live="polite"/);
  assert.match(css, /\.diagnostic-details > summary:focus-visible/);
  assert.match(css, /\.terminal-state\[data-online="false"\]/);
});

test('Runtime Inspector clearly qualifies browser hints and restricted transfer-size data', () => {
  assert.match(developerTools, /not a guaranteed internet-reachability test/);
  assert.match(developerTools, /cached resources/);
  assert.match(developerTools, /estimates for this site’s origin/);
  assert.match(developerTools, /does not read your files, browsing history or other sites’ storage/);
});


test('projects are maintained in a dedicated typed catalogue, separate from page layout', () => {
  assert.ok(source.includes("import('../lib/PersonalSpaceConfigurator.svelte')"));
  assert.match(projectsSource, /export const projects: readonly ProjectRecord\[\] = \[/);
  for (const slug of ['pixelforge-studio', 'sikkim-government-salary-calculator', 'pixelcutout']) {
    assert.ok(projectsSource.includes(slug), 'Missing project data: ' + slug);
  }
  assert.doesNotMatch(source, /const projects = \[/);
});

test('site identity, SEO, theme defaults, navigation and section visibility are config-driven', () => {
  for (const path of [
    'personalSpaceConfig.identity.name',
    'personalSpaceConfig.site.title',
    'personalSpaceConfig.site.description',
    'personalSpaceConfig.site.socialImage.url',
    'personalSpaceConfig.appearance.defaultTheme',
    'personalSpaceConfig.appearance.themeColors',
    'personalSpaceConfig.sections.about',
    'personalSpaceConfig.sections.contact',
    'personalSpaceConfig.content.hero.headline',
    'personalSpaceConfig.content.hero.description',
    'personalSpaceConfig.content.about.paragraphs',
    'personalSpaceConfig.content.contact.description'
  ]) {
    assert.ok(source.includes(path), 'Homepage is not wired to ' + path);
  }
  assert.match(source, /item\.section/);
  assert.match(source, /personalSpaceConfig\.site\.contactEmail/);
  assert.match(source, /personalSpaceConfig\.site\.repositoryUrl/);
});


test('homepage and case-study routes use the same single typed project catalogue', () => {
  assert.match(projectRouteSource, /import \{ projects \} from '\.\.\/\.\.\/\.\.\/lib\/projects'/);
  assert.match(projectRouteSource, /projects\.map\(\(\{ slug \}\)/);
  assert.doesNotMatch(projectRouteSource, /const projects = \[/);
  assert.match(projectDetailSource, /project\.caseStudy\.summary/);
  assert.match(projectDetailSource, /project\.caseStudy\.description/);
  assert.match(projectDetailSource, /project\.caseStudy\.highlights/);
  assert.match(projectDetailSource, /personalSpaceConfig\.identity\.name/);
  assert.match(projectDetailSource, /personalSpaceConfig\.site\.projectSocialImage/);
  assert.match(projectsSource, /readonly ProjectRecord\[\] = \[/);
  for (const slug of ['pixelforge-studio', 'sikkim-government-salary-calculator', 'pixelcutout']) {
    assert.ok(projectsSource.includes(slug), 'Missing shared project record: ' + slug);
    assert.ok(projectsSource.includes('caseStudy:'), 'Missing case study content in shared catalogue');
  }
});

test('project social image settings are centralized with the other site metadata', () => {
  assert.match(personalSpaceConfigSource, /projectSocialImage:/);
  assert.ok(personalSpaceConfigSource.includes('og-image.png'));
  assert.match(projectDetailSource, /personalSpaceConfig\.site\.projectSocialImage\.url/);
  assert.match(projectDetailSource, /personalSpaceConfig\.site\.url/);
});


test('Personal Space Configurator provides safe local drafts and a live preview', async () => {
  const configurator = await readFile(new URL('../src/lib/PersonalSpaceConfigurator.svelte', import.meta.url), 'utf8');
  assert.ok(source.includes("import('../lib/PersonalSpaceConfigurator.svelte')"));
  assert.ok(source.includes('<ConfiguratorComponent />'));
  for (const feature of [
    'leenus-lab-config-draft-v1',
    'localStorage.setItem',
    'localStorage.getItem',
    'localStorage.removeItem',
    'URL.createObjectURL',
    'leenus-lab-config-draft.json',
    'aria-live="polite"',
    'LIVE PREVIEW',
    'UNPUBLISHED',
    'src/lib/personal-space.config.ts',
    'Drafts stay in this browser'
  ]) {
    assert.ok(configurator.includes(feature), 'Missing configurator capability: ' + feature);
  }
  assert.match(configurator, /bind:value=\{draft\.headline\}/);
  assert.match(configurator, /bind:checked=\{draft\.sections\[section\]\}/);
  assert.match(configurator, /function resetDraft\(\)/);
  assert.match(configurator, /function exportDraft\(\)/);
});


test('Personal Space Configurator validates and bounds local drafts before save or export', async () => {
  const configurator = await readFile(new URL('../src/lib/PersonalSpaceConfigurator.svelte', import.meta.url), 'utf8');
  assert.match(configurator, /function validateDraft\(\)/);
  assert.match(configurator, /new URL\(draft\.githubUrl\)/);
  assert.match(configurator, /url\.protocol !== 'https:'/);
  assert.match(configurator, /url\.hostname !== 'github\.com'/);
  assert.match(configurator, /16384/);
  assert.match(configurator, /saved\.length > 16384/);
  assert.match(configurator, /Array\.isArray\(parsed\)/);
  assert.match(configurator, /maxlength="120"/);
  assert.match(configurator, /maxlength="254"/);
  assert.match(configurator, /const error = validateDraft\(\)/);
});

test('project imagery never labels generated mockups as authentic application screenshots', async () => {
  const homepage = await readFile(new URL('../src/routes/+page.svelte', import.meta.url), 'utf8');
  const projects = await readFile(new URL('../src/lib/projects.ts', import.meta.url), 'utf8');
  assert.match(homepage, /projects\[0\]\.visual === 'pixel'/);
  assert.match(homepage, /pixelcutout-icon\.svg/);
  assert.match(projects, /previewSourceUrl/);
  const detail = await readFile(new URL('../src/routes/projects/[slug]/+page.svelte', import.meta.url), 'utf8');
  assert.match(detail, /Authentic interface preview/);
  assert.doesNotMatch(homepage, /Interface illustration/);
  assert.doesNotMatch(homepage, /Enter amount/);
});


test('RSS feed is prerendered with project links and safe XML metadata', async () => {
  assert.match(feed, /<rss version="2\.0">/);
  assert.match(feed, /<title>PixelForge Studio<\/title>/);
  assert.match(feed, /projects\/pixelforge-studio\//);
  const feedRoute = await readFile(new URL('../src/routes/feed.xml/+server.js', import.meta.url), 'utf8');
  assert.match(feedRoute, /application\/rss\+xml/);
});

test('custom static fallback includes helpful recovery navigation and noindex metadata', async () => {
  assert.ok(fallback.length > 0, 'Static fallback should be generated');
  const errorPage = await readFile(new URL('../src/routes/+error.svelte', import.meta.url), 'utf8');
  assert.match(errorPage, /This page wandered off/);
  assert.match(errorPage, /noindex, nofollow/);
  assert.match(errorPage, /Browse projects/);
});

test('PixelForge comparison is local-only, bounded and accessible', async () => {
  const component = await readFile(new URL('../src/lib/ImageComparison.svelte', import.meta.url), 'utf8');
  assert.match(component, /URL\.createObjectURL/);
  assert.match(component, /URL\.revokeObjectURL/);
  assert.match(component, /20 \* 1024 \* 1024/);
  assert.match(component, /type="range"/);
  assert.match(component, /aria-label="Reveal original image"/);
  assert.match(component, /never uploaded/);
  assert.match(component, /clip-path/);
});

test('PixelForge comparison supports repeat selection, stale-decode protection and clear controls', async () => {
  const component = await readFile(new URL('../src/lib/ImageComparison.svelte', import.meta.url), 'utf8');
  assert.match(component, /selectionVersion/);
  assert.match(component, /pendingUrls = new Set/);
  assert.match(component, /function clearComparison\(\)/);
  assert.match(component, /Clear images/);
  assert.match(component, /input\.value = ''/);
  assert.match(component, /aria-live="polite"/);
  assert.equal((component.match(/accept="image\/png,image\/jpeg,image\/webp,image\/gif,image\/avif"/g) ?? []).length, 2);
});

test('project cards and case studies share audience and first-step guidance', async () => {
  const catalogue = await readFile(new URL('../src/lib/projects.ts', import.meta.url), 'utf8');
  const homepage = await readFile(new URL('../src/routes/+page.svelte', import.meta.url), 'utf8');
  const detail = await readFile(new URL('../src/routes/projects/[slug]/+page.svelte', import.meta.url), 'utf8');
  const quickStart = await readFile(new URL('../src/lib/ProjectQuickStart.svelte', import.meta.url), 'utf8');

  const audienceCount = (catalogue.match(/audience: '/g) ?? []).length;
  const firstActionCount = (catalogue.match(/firstAction: '/g) ?? []).length;
  assert.ok(audienceCount >= 8, 'the project catalogue should retain its established entries');
  assert.equal(firstActionCount, audienceCount, 'every project must define both audience and first-step guidance');
  assert.match(homepage, /<ProjectQuickStart audience=\{projects\[0\]\.audience\}/);
  assert.match(homepage, /<ProjectQuickStart audience=\{project\.audience\}/);
  assert.match(detail, /<ProjectQuickStart audience=\{project\.audience\}/);
  assert.match(quickStart, /Good for/);
  assert.match(quickStart, /First step/);
});

test('secure configuration publisher only accepts an allow-listed exported draft', async () => {
  const publisher = await readFile(new URL('../scripts/publish-personal-space-config.mjs', import.meta.url), 'utf8');
  const workflow = await readFile(new URL('../.github/workflows/publish-personal-space.yml', import.meta.url), 'utf8');
  assert.match(publisher, /const configStart = source\.indexOf/);
  assert.match(publisher, /github\.hostname !== 'github\.com'/);
  assert.match(publisher, /sectionKeys/);
  assert.match(publisher, /writeFile\(file, source\)/);
  assert.doesNotMatch(publisher, /eval\(|new Function\(/);
  assert.match(workflow, /workflow_dispatch/);
  assert.match(workflow, /pull-requests: write/);
  assert.match(workflow, /gh pr create/);
});


test('responsive browser QA runs after Pages deployment and covers phone, tablet and desktop', async () => {
  const workflow = await readFile(new URL('../.github/workflows/responsive-browser-qa.yml', import.meta.url), 'utf8');
  const runner = await readFile(new URL('../scripts/check-responsive.mjs', import.meta.url), 'utf8');
  const verify = await readFile(new URL('../.github/workflows/verify-sveltekit.yml', import.meta.url), 'utf8');
  const deploy = await readFile(new URL('../.github/workflows/deploy.yml', import.meta.url), 'utf8');

  assert.match(workflow, /workflow_run:/);
  assert.match(workflow, /Build and deploy SvelteKit site to GitHub Pages/);
  assert.match(workflow, /workflow_dispatch:/);
  assert.match(workflow, /schedule:/);
  assert.match(workflow, /playwright@1\.62\.1/);
  assert.match(workflow, /upload-artifact/);
  assert.match(runner, /phone-360/);
  assert.match(runner, /phone-390/);
  assert.match(runner, /tablet-768/);
  assert.match(runner, /small-desktop-1024/);
  assert.match(runner, /desktop-1440/);
  assert.match(runner, /hasHorizontalOverflow/);
  assert.match(runner, /themePersistence|site-theme/);
  assert.match(runner, /Compare your PixelForge edits/);
  assert.match(runner, /report\.json/);
  assert.match(verify, /node --check scripts\/check-responsive\.mjs/);
  assert.match(deploy, /node --check scripts\/check-responsive\.mjs/);
});


test('preview refresh dispatches a Pages deployment when captured images change', async () => {
  const workflow = await readFile(new URL('../.github/workflows/capture-project-previews.yml', import.meta.url), 'utf8');
  assert.match(workflow, /actions:\s*write/);
  assert.match(workflow, /id: commit/);
  assert.match(workflow, /changed=true/);
  assert.match(workflow, /steps\.commit\.outputs\.changed == 'true'/);
  assert.match(workflow, /gh workflow run deploy\.yml --ref main/);
  assert.match(workflow, /Capture live project preview screenshots/);
  assert.match(captureScript, /expectedText: 'Keep the subject\.'/);
  assert.ok(captureScript.includes("expectedText: 'Understand your salary, component by component.'"));
  assert.ok(captureScript.includes("const normalizedExpectedText = target.expectedText.replace(/\\s+/g, ' ').trim();"));
  assert.ok(captureScript.includes("const visibleText = document.body?.innerText?.replace(/\\s+/g, ' ').trim() ?? '';"));
  assert.doesNotMatch(captureScript, /expectedText: 'Make your subject'/);
  assert.match(workflow, /npm install --no-save --package-lock=false --ignore-scripts sharp@0\.35\.5/);
  assert.match(workflow, /node scripts\/optimize-project-previews\.mjs/);
  assert.ok(workflow.indexOf('Capture live application interfaces') < workflow.indexOf('Regenerate responsive image variants from fresh screenshots'));
  assert.match(captureScript, /name: 'MeshSpace'[\s\S]*?expectedText: 'MeshSpace'/);
  assert.match(captureScript, /name: 'GuitarLab'[\s\S]*?expectedText: 'GuitarLab'/);
  assert.match(captureScript, /name: 'ForgeKit'[\s\S]*?expectedText: 'ForgeKit'/);
  assert.match(captureScript, /name: 'PDF Utils'[\s\S]*?expectedText: 'Your documents\. Handled locally\.'/);
  assert.match(captureScript, /name: 'Gazette Desk'[\s\S]*?expectedText: 'Gazette'/);
  assert.ok(workflow.indexOf('Regenerate responsive image variants from fresh screenshots') < workflow.indexOf('Commit updated preview images'));
});

test('project action panels expand within cards and secondary sections use compact spacing', () => {
  const panelRule = css.match(/\.project-secondary-panel\s*\{([^}]*)\}/)?.[1];
  assert.ok(panelRule, 'Project More options panel styles must exist');
  assert.match(panelRule, /position:\s*static/, 'The More options panel must participate in card layout instead of escaping and being clipped');
  assert.match(panelRule, /margin-top:\s*\.5rem/, 'The panel must retain a small gap below its trigger');
  assert.doesNotMatch(panelRule, /position:\s*absolute/, 'The More options panel must not be positioned outside card flow');

  const lastRule = (selector) => {
    const start = css.lastIndexOf(selector + ' {');
    const open = css.indexOf('{', start);
    const close = css.indexOf('}', open);
    return start < 0 || open < 0 || close < 0 ? '' : css.slice(open + 1, close);
  };
  for (const selector of ['#updates', '#faq', '#about']) {
    assert.match(lastRule(selector), /padding-block:\s*clamp\(1\.75rem, 4vw, 3rem\)/, selector + ' should use compact, responsive vertical padding');
  }

  const experimentSection = css.match(/\.quiet-disclosure-section\s*\{([^}]*)\}/)?.[1];
  assert.ok(experimentSection, 'The architecture disclosure section must retain its divider');
  assert.match(experimentSection, /margin-block:\s*\.65rem/);
  assert.match(experimentSection, /padding-top:\s*\.65rem/);
});


test('architecture disclosure names include their visible label for WCAG 2.5.3', async () => {
  const actions = await readFile(new URL('../src/lib/ProjectActions.svelte', import.meta.url), 'utf8');
  const experiments = await readFile(new URL('../src/lib/ArchitectureExperiments.svelte', import.meta.url), 'utf8');
  assert.match(actions, /Inspect Architecture for /);
  assert.match(experiments, /Inspect Architecture for /);
  assert.doesNotMatch(actions, /aria-label=\{"Inspect " \+ project\.name \+ " architecture"\}/);
  assert.doesNotMatch(experiments, /aria-label=\{'Inspect ' \+ experiment\.name \+ ' architecture'\}/);
});

test('accessibility QA audits WCAG 2.2 A/AA and keyboard interactions on published routes', async () => {
  const workflow = await readFile(new URL('../.github/workflows/responsive-browser-qa.yml', import.meta.url), 'utf8');
  const runner = await readFile(new URL('../scripts/check-accessibility.mjs', import.meta.url), 'utf8');
  const verify = await readFile(new URL('../.github/workflows/verify-sveltekit.yml', import.meta.url), 'utf8');
  const deploy = await readFile(new URL('../.github/workflows/deploy.yml', import.meta.url), 'utf8');

  assert.ok(workflow.includes('axe-core@4.14.0'));
  assert.ok(workflow.includes('Run WCAG 2.2 A/AA and keyboard accessibility checks'));
  assert.ok(workflow.includes('node scripts/check-accessibility.mjs'));
  assert.ok(workflow.includes('name: responsive-and-accessibility-qa'));
  for (const slug of ['pixelforge-studio', 'sikkim-government-salary-calculator', 'pixelcutout']) {
    assert.ok(runner.includes("'" + slug + "'"));
  }
  for (const tag of ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']) {
    assert.ok(runner.includes("'" + tag + "'"));
  }
  for (const check of ['skipLinkFirst', 'skipLinkActivatesMain', 'visibleFocusIndicator', 'themeKeyboardActivation', 'commandPaletteArrowNavigation', 'commandPaletteEscapeRestoresFocus']) {
    assert.ok(runner.includes(check));
  }
  assert.match(runner, /async function waitForDeveloperTools\(page\)/);
  assert.match(runner, /timeout: 45000, polling: 250/);
  assert.match(runner, /Developer tools failed to load:/);
  assert.equal((runner.match(/waitForDeveloperTools\(page\)/g) ?? []).length, 3);
  assert.ok(developerTools.includes('aria-label="Command palette"'));
  assert.ok(developerTools.includes('role="combobox"'));
  assert.ok(developerTools.includes('aria-activedescendant='));
  assert.ok(developerTools.includes('aria-controls="command-results"'));
  assert.ok(verify.includes('node --check scripts/check-accessibility.mjs'));
  assert.ok(deploy.includes('node --check scripts/check-accessibility.mjs'));
});

test('configuration publishing applies only validated fields and synchronises metadata', async () => {
  const root = await mkdtemp(join(tmpdir(), 'leenus-config-publisher-'));
  try {
    await mkdir(join(root, 'src/lib'), { recursive: true });
    await mkdir(join(root, 'scripts'), { recursive: true });
    await writeFile(join(root, 'src/lib/personal-space.config.ts'), personalSpaceConfigSource);
    const publisher = await readFile(new URL('../scripts/publish-personal-space-config.mjs', import.meta.url), 'utf8');
    const publisherPath = join(root, 'scripts/publish-personal-space-config.mjs');
    await writeFile(publisherPath, publisher);
    const config = {
      name: 'Test Person',
      title: 'Test personal site',
      description: 'A test description.',
      githubUrl: 'https://github.com/test-person',
      contactEmail: 'test@example.com',
      headline: 'Build useful things',
      heroDescription: 'A test hero description.',
      palette: 'Test palette',
      defaultTheme: 'light',
      sections: { projects: true, sourceExperiments: false, personalSpace: true, about: true, contact: false }
    };
    const run = (value) => spawnSync(process.execPath, [publisherPath], {
      cwd: root,
      encoding: 'utf8',
      env: { ...process.env, CONFIG_JSON: JSON.stringify({ config: value }) }
    });
    const valid = run(config);
    assert.equal(valid.status, 0, valid.stderr);
    const updated = await readFile(join(root, 'src/lib/personal-space.config.ts'), 'utf8');
    assert.match(updated, /name: "Test Person"/);
    assert.match(updated, /firstName: "Test"/);
    assert.match(updated, /lastName: "Person"/);
    assert.match(updated, /author: "Test Person"/);
    assert.ok(updated.includes('url: "https://github.com/test-person"'));
    assert.match(updated, /headline: "Build useful things"/);
    assert.match(updated, /sourceExperiments: false/);
    assert.match(updated, /contact: false/);

    const beforeInvalid = updated;
    const invalid = run({ ...config, githubUrl: 'javascript:alert(1)' });
    assert.notEqual(invalid.status, 0, 'Unsafe GitHub URL must be rejected');
    assert.equal(await readFile(join(root, 'src/lib/personal-space.config.ts'), 'utf8'), beforeInvalid);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});


test('developer tools and configurator are code-split until the user opens them', async () => {
  assert.match(labControls, /import\('\.\/DeveloperTools\.svelte'\)/);
  assert.ok(source.includes("import('../lib/PersonalSpaceConfigurator.svelte')"));
  assert.match(labControls, /aria-expanded=\{toolsOpen\}/);
  assert.match(source, /aria-expanded=\{configuratorOpen\}/);
});


test('existing responsive browser QA runs after successful Pages deployment and on schedule', async () => {
  const browserQa = await readFile(new URL('../.github/workflows/responsive-browser-qa.yml', import.meta.url), 'utf8');
  assert.match(browserQa, /workflow_run:/);
  assert.match(browserQa, /Build and deploy SvelteKit site to GitHub Pages/);
  assert.match(browserQa, /types: \[completed\]/);
  assert.match(browserQa, /branches: \[main\]/);
  assert.match(browserQa, /github\.event\.workflow_run\.conclusion == 'success'/);
  assert.match(browserQa, /schedule:/);
  assert.match(browserQa, /playwright@1\.62\.1 axe-core@4\.14\.0/);
  assert.match(browserQa, /timeout-minutes: 5/);
  assert.match(browserQa, /npx playwright install chromium/);
  assert.match(browserQa, /node scripts\/check-responsive\.mjs/);
  assert.match(browserQa, /node scripts\/check-accessibility\.mjs/);
  assert.match(browserQa, /actions\/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9/);
});

test('accessibility browser QA covers every published project case study', async () => {
  const accessibility = await readFile(new URL('../scripts/check-accessibility.mjs', import.meta.url), 'utf8');
  const routeList = accessibility.match(/const routes = \[([^\]]+)\]/)?.[1] ?? '';
  for (const slug of [
    'pixelforge-studio',
    'meshspace',
    'sikkim-government-salary-calculator',
    'pixelcutout',
    'guitarlab',
    'forgekit',
    'pdf-utils',
    'gazette-desk'
  ]) {
    assert.ok(routeList.includes("'" + slug + "'"), 'Accessibility QA is missing case study: ' + slug);
  }
});

test('CI performs dependency and generated internal-link audits', async () => {
  const verifyWorkflow = await readFile(new URL('../.github/workflows/verify-sveltekit.yml', import.meta.url), 'utf8');
  const deployWorkflow = await readFile(new URL('../.github/workflows/deploy.yml', import.meta.url), 'utf8');
  const linkChecker = await readFile(new URL('../scripts/check-static-links.js', import.meta.url), 'utf8');
  assert.match(verifyWorkflow, /npm audit --audit-level=high/);
  assert.match(deployWorkflow, /npm audit --audit-level=high/);
  assert.match(verifyWorkflow, /node scripts\/check-static-links\.js/);
  assert.match(deployWorkflow, /node scripts\/check-static-links\.js/);
  assert.match(linkChecker, /target not found in build output/);
  assert.match(linkChecker, /path escapes build output/);
  assert.match(linkChecker, /srcset/);
});


test('project case studies publish valid, conservative SoftwareApplication JSON-LD', async () => {
  const slugs = ['pixelforge-studio', 'sikkim-government-salary-calculator', 'pixelcutout', 'guitarlab'];

  for (const slug of slugs) {
    const page = await readFile(new URL(`projects/${slug}/index.html`, buildUrl), 'utf8');
    const match = page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(match, slug + ' is missing its JSON-LD block');
    const payload = match[1].match(/\{\s*"@context"[\s\S]*?\}/)?.[0];
    assert.ok(payload, slug + ' is missing the JSON object inside its JSON-LD block');

    const data = JSON.parse(payload);
    assert.equal(data['@context'], 'https://schema.org');
    assert.equal(data['@type'], 'SoftwareApplication');
    assert.ok(data.name, slug + ' missing application name');
    assert.ok(data.description, slug + ' missing supported description');
    assert.match(data.url, /^https:\/\//, slug + ' missing live project URL');
    assert.match(data.codeRepository, /^https:\/\/github\.com\//, slug + ' missing source repository URL');
    assert.ok(data.applicationCategory, slug + ' missing application category');
    assert.doesNotMatch(payload, /[<>&]/, 'JSON-LD must escape HTML-significant characters');
  }
});

test('project case-study FAQs render source-backed product, privacy and limitation answers', async () => {
  assert.match(projectDetailSource, /project\.caseStudy\.faqs\?\.length/);
  assert.match(projectDetailSource, /<details/);
  assert.match(projectDetailSource, /<summary/);
  assert.match(projectDetailSource, /aria-labelledby="faq-heading"/);
  assert.match(projectDetailSource, /item\.question/);
  assert.match(projectDetailSource, /item\.answer/);

  const cases = [
    {
      slug: 'pixelforge-studio',
      questions: ['Where are my edits saved?', 'Can I clear the recovery copies?', 'What image size is supported?'],
      answer: 'up to three recovery copies'
    },
    {
      slug: 'pixelcutout',
      questions: ['Can I process a batch of images?', 'Which images can I use?', 'Does AI removal need an internet connection?'],
      answer: 'one image at a time'
    },
    {
      slug: 'sikkim-government-salary-calculator',
      questions: ['Is this an official Government payroll calculator?', 'What does the first calculation include?', 'Does the calculator cover every pay-fixation case?'],
      answer: 'not an official Government payroll system'
    },
    {
      slug: 'guitarlab',
      questions: ['Is learner progress synced to the cloud?', 'Does GuitarLab listen through my microphone automatically?', 'Have all 152 lessons been musically reviewed?'],
      answer: 'browser-local IndexedDB'
    },
  ];

  for (const item of cases) {
    const page = await readFile(new URL(`projects/${item.slug}/index.html`, buildUrl), 'utf8');
    assert.match(page, /Frequently asked questions/);
    assert.match(page, /<details/);
    for (const question of item.questions) {
      assert.ok(page.includes(question), item.slug + ' missing FAQ: ' + question);
    }
    assert.ok(page.toLowerCase().includes(item.answer.toLowerCase()), item.slug + ' missing source-backed answer.');
  }

  });


test('new project entries reflect their source repository scope and maturity', async () => {
  assert.ok(projectsSource.includes("name: 'GuitarLab'"));
  assert.ok(projectsSource.includes('https://guitarlab.leenusdarnal.workers.dev/'));
  assert.ok(projectsSource.includes('152 lesson records'));
  assert.ok(projectsSource.includes('human musical review'));
  assert.ok(projectsSource.includes('cloud learner-data synchronisation is not enabled'));
  assert.ok(projectsSource.includes("visual: 'guitar'"));

  const architectureExperiments = await readFile(new URL('../src/lib/ArchitectureExperiments.svelte', import.meta.url), 'utf8');
  assert.ok(architectureExperiments.includes("name: 'Bible Study'"));
  assert.ok(architectureExperiments.includes('Documentation-only project'));
  assert.ok(architectureExperiments.includes('application implementation has not started'));
  assert.ok(architectureExperiments.includes('Planned: SvelteKit + TypeScript'));
  assert.ok(architectureExperiments.includes("name: 'StillLex'"));
  assert.ok(architectureExperiments.includes('no imported official legal source documents'));
  assert.ok(architectureExperiments.includes("name: 'WatchMovie'"));
  assert.ok(architectureExperiments.includes('user-configured sources the user is authorised to access'));
  assert.ok(architectureExperiments.includes('does not intend to bypass DRM'));
});

test('ForgeKit is listed as a guide-first engineering project, not a hosted application', () => {
  assert.match(projectsSource, /name: 'ForgeKit'/);
  assert.match(projectsSource, /language-agnostic, guide-first project-starting methodology/);
  assert.match(projectsSource, /Five reusable agent skills/);
  assert.match(projectsSource, /not a runnable application or code generator/);
  assert.match(projectsSource, /visual: 'forgekit'/);
  assert.match(projectActions, /project\.slug === 'forgekit' \? 'Read Guide/);
  assert.match(projectDetailSource, /project\.slug === 'forgekit' \? 'TechArticle'/);
});


test('MeshSpace is a featured live 3D workspace with documented format and storage limits', () => {
  assert.match(projectsSource, /name: 'MeshSpace'/);
  assert.match(projectsSource, /live: 'https:\/\/leenusdarnal\.github\.io\/MeshSpace\//);
  assert.match(projectsSource, /GLB\/GLTF, OBJ and STL model import with an 80 MB per-file limit/);
  assert.match(projectsSource, /does not generate closed section caps/);
  assert.match(projectsSource, /not an independent clean-profile network or storage certification/);
  assert.match(projectsSource, /visual: 'meshspace'/);
  assert.match(projectActions, /project\.slug === 'meshspace' \? 'Open Viewer/);
});


test('featured projects are ordered by latest verified repository commit', () => {
  const orderedNames = [
    'ForgeKit',
    'PDF Utils',
    'Gazette Desk',
    'Sikkim Government Salary Calculator',
    'PixelForge Studio',
    'PixelCutout',
    'MeshSpace',
    'GuitarLab',
    ];
  const projectSection = html.slice(html.indexOf('id="work"'));
  const positions = orderedNames.map((name) => projectSection.indexOf(name));
  assert.ok(positions.every((position) => position >= 0), 'Every ordered project must render');
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b));
  assert.match(projectsSource, /\.sort\(\(a, b\) => Number\(b\.slug === 'forgekit'\) - Number\(a\.slug === 'forgekit'\) \|\| Date\.parse\(b\.lastCommitAt\) - Date\.parse\(a\.lastCommitAt\)\)/);
  const homepage = source;
  const featuredCard = homepage.slice(homepage.indexOf('aria-labelledby="project-featured-title"'), homepage.indexOf('      </article>', homepage.indexOf('aria-labelledby="project-featured-title"')));
  assert.match(featuredCard, /\{projects\[0\]\.name\}/, 'Featured card identity must follow the sorted first project');
  assert.match(featuredCard, /src=\{projects\[0\]\.caseStudy\.previewImage\}/, 'Featured card must render the required authentic preview');
  assert.doesNotMatch(featuredCard, /\{#if projects\[0\]\.caseStudy\.previewImage\}|\{:else/, 'Required preview data makes placeholder branches unnecessary');
  assert.match(projectsSource, /previewImage: string;/, 'Every catalogue project must provide a preview image');
  assert.doesNotMatch(featuredCard, /PixelForge Studio|pixelforge-icon/, 'Featured card must not retain project-specific PixelForge copy or artwork');
});


test('project catalogue records lifecycle, dated verification and latest source activity', () => {
  const records = [...projectsSource.matchAll(/lifecycle: '(live-app|early-access|research-preview|guide)',\s+lastVerifiedAt: (null|'\d{4}-\d{2}-\d{2}'),\s+verificationNote: '([^']+)',\s+updates:\s*\[\s*\{ date: '(\d{4}-\d{2}-\d{2})', summary: '([^']+)', url: '(https:\/\/github\.com\/[^']+\/commit\/[a-f0-9]+)' \}(?:,\s*\{[^}]+\})*\s*\],\s+slug: '([^']+)'/g)];
  assert.equal(records.length, 8, 'Every curated project must have complete lifecycle metadata and a latest source event');
  const slugs = records.map(([, , , , , , , slug]) => slug);
  assert.equal(new Set(slugs).size, 8, 'Project slugs must remain unique');
  assert.ok(records.some(([, lifecycle]) => lifecycle === 'early-access'));
  assert.ok(records.some(([, lifecycle]) => lifecycle === 'research-preview'));
  assert.ok(records.some(([, lifecycle]) => lifecycle === 'guide'));
  assert.equal((projectsSource.match(/lastCommitCheckedAt: '2026-12-29'/g) ?? []).length, 8, 'Every source repository timestamp must be checked on the current audit date');
  assert.equal((projectsSource.match(/lastVerifiedAt: '2026-12-29'/g) ?? []).length, 8, 'Every live destination must have a current availability check date');
  assert.match(projectsSource, /lastCommitAt: '2026-12-28T19:44:34Z'[\s\S]*?slug: 'forgekit'/);
  assert.match(projectsSource, /lastCommitAt: '2026-12-28T05:05:53Z'[\s\S]*?slug: 'pdf-utils'/);
  assert.ok(projectsSource.includes('https://github.com/leenusdarnal/ForgeKit/commit/d78dae20069803a6bd464e275615660a071d2d2664838dab08f340d2915f4b73'), 'ForgeKit latest default-branch commit must be linked');
  assert.ok(projectsSource.includes('https://github.com/leenusdarnal/pdf-utils/commit/dcf06b1462c5ac2aeab6338b2eb6916fc0ccf03c'), 'PDF Utils latest default-branch commit must be linked');
  assert.match(projectsSource, /updates: \[\{ date: '2026-12-28', summary: 'docs: finalize ForgeKit baseline and maintenance handover'/);
  assert.match(projectsSource, /updates: \[\{ date: '2026-12-28', summary: 'docs: sync Repair roadmap with latest mainline verification \(#294\)'/);
  assert.match(projectDetailSource, /Last destination check/);
  assert.match(projectsSource, /export const projects:[\s\S]*?sort\(/);
});

test('project case-study update links meet WCAG 2.2 minimum target size', () => {
  assert.ok(projectDetailSource.includes('class="inline-flex min-h-6 shrink-0 items-center font-medium text-[var(--accent)] underline underline-offset-4"'));
});

test('project detail pages expose lifecycle, verification scope and latest source update', () => {
  assert.match(projectDetailSource, /aria-label="Project lifecycle and verification"/);
  assert.match(projectDetailSource, /project\.lastCommitAt/);
  assert.match(projectDetailSource, /project\.lastCommitCheckedAt/);
  assert.match(projectDetailSource, /project\.lastVerifiedAt \?\? 'Not yet verified'/);
  assert.match(projectDetailSource, /project\.verificationNote/);
  assert.match(projectDetailSource, /Latest source update/);
  assert.match(projectDetailSource, /update\.url/);
});

test('project catalogue maintenance standard is discoverable from the README', async () => {
  const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
  const standard = await readFile(new URL('../docs/PROJECT-CATALOGUE-STANDARD.md', import.meta.url), 'utf8');
  assert.match(readme, /PROJECT-CATALOGUE-STANDARD\.md/);
  assert.match(standard, /Lifecycle definitions/);
  assert.match(standard, /Verification rules/);
  assert.match(standard, /Update history and project roadmaps/);
});


test('Phase 3 engineering documentation is linked, internally consistent and evidence-bounded', async () => {
  const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
  const architecture = await readFile(new URL('../docs/ARCHITECTURE.md', import.meta.url), 'utf8');
  const operations = await readFile(new URL('../docs/DEVELOPMENT-AND-OPERATIONS.md', import.meta.url), 'utf8');
  const privacy = await readFile(new URL('../docs/PRIVACY-AND-DATA-BOUNDARIES.md', import.meta.url), 'utf8');
  const handover = await readFile(new URL('../docs/PROJECT-HANDOVER.md', import.meta.url), 'utf8');
  const blueprint = await readFile(new URL('../docs/HOMEPAGE-ENGINEERING-BLUEPRINT-2026-12-14.md', import.meta.url), 'utf8');

  for (const path of [
    'ARCHITECTURE.md',
    'DEVELOPMENT-AND-OPERATIONS.md',
    'PRIVACY-AND-DATA-BOUNDARIES.md',
    'PROJECT-HANDOVER.md',
    'decisions/'
  ]) assert.ok(readme.includes(path), 'README should link ' + path);

  assert.match(architecture, /SvelteKit static adapter/);
  assert.match(architecture, /GitHub Pages is the sole production target/);
  assert.match(operations, /npm ci/);
  assert.match(operations, /npm run check/);
  assert.match(operations, /npm run build/);
  assert.match(operations, /node scripts\/check-static-links\.js/);
  assert.match(operations, /npm test/);
  assert.match(operations, /rollback \/ recovery/i);
  assert.match(privacy, /not a privacy certification/);
  assert.match(privacy, /clean-profile browser traces/);
  assert.match(privacy, /Network request list, methods, destinations and relevant payload inspection/);
  assert.match(handover, /Current known open quality gates/);
  assert.match(blueprint, /Phase 3 — Documentation and engineering transparency/);
  assert.match(blueprint, /Phase 4 — Targeted visual and interaction refinement/);
  assert.match(blueprint, /Phase 5 — Complete quality evidence and trust review/);
  assert.match(blueprint, /Phase 6 — Release, maintenance and handover/);
});


test('clone action uses a crisp inline vector icon and footer avoids decorative glyph clutter', () => {
  assert.ok(projectActions.includes('viewBox="0 0 20 20"'));
  assert.ok(projectActions.includes('aria-hidden="true"'));
  assert.ok(projectActions.includes('<span>Clone</span>'));
  assert.ok(projectActions.includes('<span>Copied!</span>'));
  assert.ok(!projectActions.includes('⧉'));
  assert.ok(!source.includes('✳'));
});


test('project detail pages provide a keyboard-visible skip link to the main content', () => {
  assert.match(projectDetailSource, /href="#project-main"[^>]*>Skip to project content<\/a>/);
  assert.equal((projectDetailSource.match(/<main id="project-main"/g) ?? []).length, 2, 'Both project and not-found states expose the skip target');
  assert.match(projectDetailSource, /focus:not-sr-only/);
  assert.match(projectDetailSource, /focus:outline-2/);
});
