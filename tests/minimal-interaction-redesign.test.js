import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const [homepage, styles, projects, experiments, config, packageJson, quickStart, projectActions, labControls, accessibilityScript] = await Promise.all([
  readFile(new URL('../src/routes/+page.svelte', import.meta.url), 'utf8'),
  readFile(new URL('../src/app.css', import.meta.url), 'utf8'),
  readFile(new URL('../src/lib/projects.ts', import.meta.url), 'utf8'),
  readFile(new URL('../src/lib/ArchitectureExperiments.svelte', import.meta.url), 'utf8'),
  readFile(new URL('../src/lib/personal-space.config.ts', import.meta.url), 'utf8'),
  readFile(new URL('../package.json', import.meta.url), 'utf8'),
  readFile(new URL('../src/lib/ProjectQuickStart.svelte', import.meta.url), 'utf8'),
  readFile(new URL('../src/lib/ProjectActions.svelte', import.meta.url), 'utf8'),
  readFile(new URL('../src/lib/LabControls.svelte', import.meta.url), 'utf8'),
  readFile(new URL('../scripts/check-accessibility.mjs', import.meta.url), 'utf8')
]);

test('the section menu targets all major sections and keeps Experiments on a stable anchor', () => {
  for (const href of ['#work', '#updates', '#experiments', '#space', '#faq', '#about', '#contact']) {
    assert.ok(config.includes(href), 'Missing section navigation target: ' + href);
  }
  assert.ok(homepage.includes('<section id="experiments"'), 'Homepage keeps a visible Experiments anchor');
  assert.ok(experiments.includes('<section id="source-experiments"'), 'Experiment content retains its own section landmark');
  assert.match(styles, /@media \(min-width: 1200px\)/);
});

test('all sticky-header navigation destinations clear the header after anchor navigation', () => {
  assert.match(
    styles,
    /main > :is\(#work, #updates, #experiments, #space, #faq, #about, #contact\)\s*\{\s*scroll-margin-top: 5rem;/s
  );
  for (const href of ['#work', '#updates', '#experiments', '#space', '#faq', '#about', '#contact']) {
    assert.ok(config.includes(href), 'Missing sticky-header destination: ' + href);
  }
});

test('the compact catalogue preserves the exact current records and keeps ForgeKit first', () => {
  const expectedSlugs = [
    'pixelforge-studio',
    'meshspace',
    'sikkim-government-salary-calculator',
    'pixelcutout',
    'guitarlab',
    'forgekit',
    'pdf-utils',
    'gazette-desk'
  ];
  const slugs = [...projects.matchAll(/^\s{4}slug:\s*'([^']+)'/gm)].map((match) => match[1]);
  assert.deepEqual(new Set(slugs), new Set(expectedSlugs), 'The catalogue should preserve every current project without hard-coding a record count');
  assert.match(projects, /\.sort\(\(a, b\) => Number\(b\.slug === 'forgekit'\) - Number\(a\.slug === 'forgekit'\) \|\| Date\.parse\(b\.lastCommitAt\) - Date\.parse\(a\.lastCommitAt\)\)/);
  assert.match(homepage, /projects\[0\]\.name/);
  assert.match(homepage, /projects\.slice\(1\)/);
  assert.match(homepage, /Read Guide/);
});

test('the minimal hero avoids duplicating the project gallery with a second tool launcher', () => {
  assert.doesNotMatch(homepage, /heroFeaturedProjects|hero-tool-launcher|Pick a tool/);
  assert.match(homepage, /class="hero-primary-action">Explore projects/);
  assert.match(homepage, /projects\[0\]\.name/);
});

test('project filter count badges remain readable at the smallest phone width', () => {
  assert.match(styles, /\.project-filter-button span \{[\s\S]*?font-size: \.75rem;/);
});

test('project gallery filters use truthful lifecycle groups and preserve ForgeKit as the featured project', () => {
  assert.match(homepage, /let projectFilter = \$state\('all'\)/);
  assert.match(homepage, /const catalogueProjects = projects\.slice\(1\)/);
  assert.match(homepage, /label: 'All projects'/);
  assert.match(homepage, /label: 'Live apps'/);
  assert.match(homepage, /label: 'In progress'/);
  assert.match(homepage, /project\.lifecycle === 'live-app'/);
  assert.match(homepage, /project\.lifecycle === 'early-access' \|\| project\.lifecycle === 'research-preview'/);
  assert.match(homepage, /role="group" aria-label="Project status"/);
  assert.match(homepage, /aria-pressed=\{projectFilter === filter\.id\}/);
  assert.match(homepage, /aria-live="polite"/);
  assert.match(homepage, /\{#each visibleProjects as project \(project\.slug\)\}/);
  assert.match(styles, /\.project-filter-button:focus-visible/);
  assert.match(styles, /\.project-filter-button\.active/);
  assert.ok(styles.includes('@media (prefers-reduced-motion: reduce) {\n  .project-filter-button { transition: none; }'));
  const featuredStart = homepage.indexOf('home-project-card--featured');
  const featuredEnd = homepage.indexOf('project-filter-bar', featuredStart);
  assert.ok(featuredStart >= 0 && featuredEnd > featuredStart, 'Featured ForgeKit remains outside the filterable list');
  assert.ok(homepage.slice(featuredStart, featuredEnd).includes('projects[0].name'));
});

test('project rows keep all metadata and actions available through progressive disclosure', () => {
  assert.match(homepage, /class="mt-5 project-list"/);
  assert.match(homepage, /home-project-card--standard project-card project-row/);
  assert.equal((homepage.match(/class="project-more-details"/g) ?? []).length, 2);
  for (const source of [
    'ProjectQuickStart audience={projects[0].audience}',
    'ProjectQuickStart audience={project.audience}',
    'project.features',
    'project.stack',
    '<ProjectActions project={projects[0]} />',
    '<ProjectActions {project} />'
  ]) assert.ok(homepage.includes(source), 'Missing project detail/action: ' + source);
  assert.match(quickStart, /audience/);
  assert.match(quickStart, /firstAction/);
  assert.match(projectActions, /Source Code/);
  assert.match(projectActions, /Project Notes/);
  assert.match(projectActions, /Inspect Architecture/);
  assert.match(projectActions, /git clone/);
});

test('all six source experiments and their architecture disclosures remain in the workshop', () => {
  for (const name of ['Breadit', 'Chirp', 'ROFC Web Hub', 'StillLex', 'WatchMovie', 'Bible Study']) {
    assert.ok(experiments.includes("name: '" + name + "'"), 'Missing source experiment: ' + name);
  }
  assert.match(experiments, /source-experiments-grid/);
  assert.match(experiments, /Inspect Architecture/);
  assert.match(experiments, /Documentation-only project/);
  assert.match(experiments, /Source experiment/);
});

test('seven dated updates show the current homepage release while preserving the earlier history', () => {
  assert.match(homepage, /class="updates-list"/);
  assert.match(homepage, /WHAT'S NEW · 26 DEC 2026/);
  for (const heading of [
    'Explore projects through authentic previews',
    'A consistent identity from tab to footer',
    'Typography and project status are easier to read',
    'Find ForgeKit in the project catalogue',
    'Salary Calculator destination corrected',
    'Preview captures fail independently',
    'Homepage health is reported separately'
  ]) assert.ok(homepage.includes(heading), 'Missing dated update: ' + heading);
  assert.equal((homepage.match(/class="update-row"/g) ?? []).length, 7);
  assert.equal((homepage.match(/datetime="2026-12-15"/g) ?? []).length, 4);
  assert.equal((homepage.match(/datetime="2026-12-26"/g) ?? []).length, 3);
  assert.equal((homepage.match(/class="faq-item"/g) ?? []).length, 4);
  for (const question of [
    'Are the tools free to use?',
    'Do my files leave my device?',
    'Can I use the tools offline?',
    'Are salary estimates official?'
  ]) assert.ok(homepage.includes(question), 'Missing FAQ: ' + question);
  assert.match(homepage, /Hugging Face/);
  assert.match(homepage, /jsDelivr/);
  assert.match(homepage, /independent reference tool/);
});

test('personal space, about, contact, configurator, navigation and SEO entry points are preserved', () => {
  for (const id of ['top', 'work', 'updates', 'space', 'faq', 'about', 'contact']) {
    assert.ok(homepage.includes('id="' + id + '"'), 'Missing section #' + id);
  }
  assert.match(homepage, /personal-space-configurator/);
  assert.match(homepage, /Edit this space & preview changes/);
  assert.match(config, /Browser-native tools/);
  assert.match(config, /Privacy-first apps/);
  assert.match(config, /Creative coding/);
  assert.match(config, /Learning by building/);
  assert.match(config, /I enjoy turning everyday problems/);
  assert.match(config, /I like making things that feel simple to use/);
  assert.match(config, /contactEmail:/);
  assert.match(homepage, /application\/ld\+json/);
  assert.match(homepage, /application\/rss\+xml/);
});

test('micro-interactions are restrained, pointer-enhanced and reduced-motion aware', () => {
  assert.match(styles, /--interaction-duration:\s*150ms/);
  assert.match(styles, /@media \(hover:\s*hover\) and \(pointer:\s*fine\)/);
  assert.match(styles, /@media \(prefers-reduced-motion:\s*reduce\)/);
  assert.match(styles, /transform:\s*translate\(2px, -2px\)/);
  assert.match(styles, /button:active[\s\S]*?scale\(\.985\)/);
  assert.match(styles, /\.hero-watermark\s*\{\s*display:\s*none;/);
  assert.match(styles, /body\s*\{\s*background:\s*var\(--page\);/);
  assert.doesNotMatch(styles.slice(styles.lastIndexOf('/* LEENUS.LAB — quiet surfaces')), /animation:\s*[^;]*infinite/i);
  assert.match(styles.slice(styles.lastIndexOf('/* LEENUS.LAB — quiet surfaces')), /prefers-reduced-motion:[^)]*reduce/);
});

test('project cards keep one primary action and disclose secondary actions on demand', () => {
  assert.match(projectActions, /class="[^"]*project-action-primary[^"]*"/);
  assert.match(projectActions, /<details class="project-secondary-actions">/);
  assert.match(projectActions, /<summary>More options/);
  assert.match(projectActions, /Source Code/);
  assert.match(projectActions, /Project Notes/);
  assert.match(projectActions, /Copy git clone command/);
  assert.match(projectActions, /<details class="architecture-drawer">/);
  assert.doesNotMatch(projectActions, /project-action-secondary inline-flex/);
});

test('GuitarLab compact preview uses theme-aware contrast tokens', () => {
  assert.match(homepage, /text-\[var\(--ink\)\]/);
  assert.doesNotMatch(homepage, /text-\[#25342c\]/);
  assert.doesNotMatch(homepage, /border-\[#a9b7aa\]/);
});

test('developer tools expose a hydrated-ready state before accepting keyboard activation', () => {
  assert.match(labControls, /data-lab-controls-enhanced=\{enhanced \? 'true' : 'false'\}/);
  assert.match(labControls, /disabled=\{!enhanced\}/);
  assert.match(accessibilityScript, /async function waitForLabControlsHydration/);
  assert.equal((accessibilityScript.match(/await waitForLabControlsHydration\(page\)/g) ?? []).length, 3);
});


test('project preview micro-interactions are subtle, desktop-only and reduced-motion safe', () => {
  const redesignStyles = styles.slice(styles.lastIndexOf('/* LEENUS.LAB — quiet surfaces'));
  assert.match(redesignStyles, /@media \(hover: hover\) and \(pointer: fine\)[\s\S]*?\.project-list > \.project-row:hover > div:first-child > div/);
  assert.match(redesignStyles, /transform: scale\(1\.018\) rotate\(\.2deg\)/);
  assert.match(redesignStyles, /\.project-list > \.project-row:focus-within > div:first-child > div/);
  assert.match(redesignStyles, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.project-list > \.project-row:hover > div:first-child > div[\s\S]*?transform: none/);
});

test('the featured ForgeKit panel uses its authentic responsive guide capture', () => {
  const forgekitStart = projects.indexOf("slug: 'forgekit'");
  const forgekitEnd = projects.indexOf("\n  },", forgekitStart);
  const forgekitRecord = projects.slice(forgekitStart, forgekitEnd);
  assert.match(forgekitRecord, /previewImage: '\/images\/project-previews\/forgekit\.jpg'/);
  assert.match(forgekitRecord, /previewWidth: 1440/);
  assert.match(forgekitRecord, /previewHeight: 900/);
  assert.ok(homepage.includes("projects[0].lifecycle === 'guide' ? 'Guide preview'"));
  assert.ok(homepage.includes("projects[0].lifecycle === 'early-access' ? 'Early-access preview'"));
  assert.ok(homepage.includes("projects[0].lifecycle === 'research-preview' ? 'Research preview'"));
  assert.ok(homepage.includes("'Live application preview'"), 'Live application state remains explicit');
});

test('coarse-pointer project feedback is tactile without adding motion or hover emulation', () => {
  const touchBlock = styles.match(/\/\* Touch feedback is state-only[\s\S]*?@media \(hover: none\) and \(pointer: coarse\) \{([\s\S]*?)\n\}/);
  assert.ok(touchBlock, 'Missing coarse-pointer feedback rules');
  assert.match(touchBlock[1], /\.home-project-card:active/);
  assert.match(touchBlock[1], /border-color: var\(--accent-border\)/);
  assert.match(touchBlock[1], /opacity: \.76/);
  assert.doesNotMatch(touchBlock[1], /transform:|filter:|animation:/);
});

test('the redesign does not add a runtime or animation dependency', () => {
  const manifest = JSON.parse(packageJson);
  const dependencies = { ...manifest.dependencies, ...manifest.devDependencies };
  assert.ok(!Object.keys(dependencies).some((name) => /gsap|framer-motion|motion\/|animejs/i.test(name)));
  assert.ok(homepage.includes('prefers-reduced-motion') || styles.includes('prefers-reduced-motion'));
});


test('featured ForgeKit always uses its required authentic screenshot, never fallback artwork', () => {
  const featuredStart = homepage.indexOf('home-project-card--featured');
  const featuredEnd = homepage.indexOf('home-project-card--standard', featuredStart);
  const featured = homepage.slice(featuredStart, featuredEnd);
  assert.ok(featured.includes('src={projects[0].caseStudy.previewImage}'));
  assert.ok(featured.includes('class="project-preview-name">{projects[0].name}'));
  assert.ok(featured.includes('class="project-preview-lifecycle"'));
  assert.ok(!featured.includes('{:else'), 'No generic or decorative featured fallback remains');
  assert.ok(projects.includes('previewImage: string;'), 'A genuine image is required by the catalogue type');
  assert.ok(projects.includes("slug: 'forgekit'"));
  assert.ok(projects.includes("previewImage: '/images/project-previews/forgekit.jpg'"));
});
