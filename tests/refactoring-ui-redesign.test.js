import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const [homepage, styles, responsive, projectActions] = await Promise.all([
  readFile(new URL('../src/routes/+page.svelte', import.meta.url), 'utf8'),
  readFile(new URL('../src/app.css', import.meta.url), 'utf8'),
  readFile(new URL('../scripts/check-responsive.mjs', import.meta.url), 'utf8'),
  readFile(new URL('../src/lib/ProjectActions.svelte', import.meta.url), 'utf8')
]);

test('the Refactoring UI system defines fixed HSL palette, spacing and elevation tokens', () => {
  for (const shade of ['950', '900', '800', '700', '600', '500', '400', '300', '200', '100', '50']) {
    assert.ok(styles.includes('--neutral-' + shade + ': hsl('), 'Missing neutral shade ' + shade);
  }
  for (const shade of ['950', '900', '800', '700', '600', '500', '400', '300', '200', '100']) {
    assert.ok(styles.includes('--emerald-' + shade + ': hsl('), 'Missing emerald shade ' + shade);
  }
  for (const token of ['--space-1', '--space-2', '--space-3', '--space-4', '--space-6', '--space-8', '--space-12', '--space-16', '--space-24']) {
    assert.ok(styles.includes(token), 'Missing spacing token ' + token);
  }
  for (const level of [1, 2, 3, 4, 5]) assert.ok(styles.includes('--elevation-' + level + ':'));
});

test('the hero is minimal, avoids duplicate tool launchers and keeps one clear primary action', () => {
  const start = homepage.indexOf('<section id="top"');
  const end = homepage.indexOf('</section>', start);
  assert.ok(start >= 0 && end > start, 'Homepage hero exists');
  const hero = homepage.slice(start, end);
  assert.ok(hero.includes('hero-title'));
  assert.ok(hero.includes('hero-primary-action'));
  assert.ok(hero.includes('Explore projects'));
  assert.ok(!hero.includes('hero-tool-launcher'));
  assert.ok(!hero.includes('hero-aside-note'));
  assert.ok(!hero.includes('hero-shortcuts'));
  assert.ok(!hero.includes('min-h-[540px]') && !hero.includes('min-h-[600px]') && !hero.includes('min-h-[650px]'));
  assert.ok(hero.includes('personalSpaceConfig.content.hero.headline'));
  assert.equal((hero.match(/href={project\\.live}/g) ?? []).length, 0);
});

test('narrow screens use an accessible disclosure menu without obscuring the theme toggle', () => {
  const start = homepage.indexOf('<nav aria-label="Main navigation"');
  const end = homepage.indexOf('</nav>', start);
  assert.ok(start >= 0 && end > start, 'Main navigation exists');
  const nav = homepage.slice(start, end);
  assert.ok(nav.includes('details class="mobile-navigation"'));
  assert.ok(nav.includes('summary class="mobile-navigation-trigger"'));
  assert.equal((nav.match(/aria-label={theme === 'dark'/g) ?? []).length, 1);
  assert.ok(responsive.includes("navigation.locator('details.mobile-navigation')"));
  assert.ok(responsive.includes("await mobileNavigation.locator('summary').click()"));
});

test('mobile and desktop navigation disclosures identify their controlled panels', () => {
  assert.match(homepage, /summary aria-controls="desktop-more-panel"/);
  assert.match(homepage, /id="desktop-more-panel" class="desktop-more-panel"/);
  assert.match(homepage, /summary class="mobile-navigation-trigger" aria-controls="mobile-navigation-panel"/);
  assert.match(homepage, /id="mobile-navigation-panel" class="mobile-navigation-panel"/);
  assert.ok(responsive.includes("desktopDisclosure.locator('summary')"));
  assert.ok(responsive.includes("Escape should restore focus to More"));
  assert.ok(responsive.includes("Escape should restore focus to the Menu trigger"));
  assert.ok(responsive.includes("selecting a secondary destination should close More"));
});

test('mobile navigation and theme controls meet the 44px tap-target minimum', () => {
  assert.ok(responsive.includes("assertMinimumTapTarget(menuTrigger, 'mobile Menu trigger')"));
  assert.ok(responsive.includes("assertMinimumTapTarget(navigation.getByRole('button'"));
  assert.ok(responsive.includes("mobile-navigation-panel a"));
  assert.ok(responsive.includes("size.width >= 44 && size.height >= 44"));
});

test('homepage project cards use consistent featured and standard elevation treatments', () => {
  assert.ok(homepage.includes('home-project-card--featured'));
  assert.ok(homepage.includes('home-project-card--standard'));
  assert.ok(styles.includes('.home-project-card:hover'));
  assert.ok(styles.includes('.home-project-card--featured'));
});

test('project preview names have a stable high-contrast surface over arbitrary screenshots', () => {
  assert.match(styles, /\.project-preview-name\s*\{[^}]*background:\s*#041309;[^}]*color:\s*#f4fbf6;/s);
  assert.match(styles, /\.project-preview-name\s*\{[^}]*border-radius:\s*999px;/s);
});

test('project lifecycle labels retain stable contrast over every screenshot', () => {
  assert.match(styles, /\.project-preview-lifecycle\s*\{[^}]*background:\s*#041309;[^}]*color:\s*#f4fbf6;/s);
  assert.match(styles, /\.project-preview-lifecycle\s*\{[^}]*border-radius:\s*999px;/s);
  assert.doesNotMatch(styles, /\.project-preview-lifecycle\s*\{[^}]*backdrop-filter:/s);
});

test('new hero and navigation microcopy respects the 12px reading-text minimum', () => {
  assert.match(
    styles,
    /\.hero-eyebrow,\s*\.hero-aside-kicker,\s*\.hero-tool-index,\s*\.hero-tool-type,\s*\.mobile-navigation-label\s*\{[^}]*font-size:\s*\.75rem;/
  );
});


test('viewer-first refresh restores the featured authentic preview and a responsive project-card grid', () => {
  assert.match(styles, /\.home-project-card--featured\s*>\s*div\s*>\s*div\[aria-hidden="true"\]\s*\{[^}]*display:\s*flex/s);
  assert.match(styles, /\.project-list\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s);
  assert.match(styles, /@media\s*\(max-width:\s*720px\)\s*\{[^}]*\.project-list\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)/s);
  assert.match(styles, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  assert.ok(homepage.includes('projects.slice(1)'), 'Existing project catalogue remains data-driven');
  assert.ok(homepage.includes('ArchitectureExperiments'), 'Existing experiments section remains present');
  assert.ok(homepage.includes('id="updates"') && homepage.includes('id="faq"') && homepage.includes('id="contact"'));
});


test('project gallery reuses existing PixelForge, PixelCutout and GuitarLab brand marks', () => {
  assert.ok(homepage.includes('/images/project-icons/pixelforge-icon.svg'));
  assert.ok(homepage.includes('/images/project-icons/pixelcutout-icon.svg'));
  assert.ok(homepage.includes('/images/project-icons/guitarlab-logo.svg'));
  assert.ok(styles.includes('.project-preview-wordmark'));
  assert.ok(!homepage.includes('data:image/svg+xml'), 'Do not invent replacement project artwork');
});


test('featured ForgeKit preview uses the same high-contrast name and lifecycle labels as the gallery', () => {
  const featuredStart = homepage.indexOf('home-project-card--featured');
  const featuredEnd = homepage.indexOf('home-project-card--standard', featuredStart);
  const featured = homepage.slice(featuredStart, featuredEnd);
  assert.ok(featured.includes('class="project-preview-meta"'));
  assert.ok(featured.includes('class="project-preview-name">{projects[0].name}'));
  assert.ok(featured.includes('class="project-preview-lifecycle"'));
  assert.ok(featured.includes("projects[0].lifecycle === 'guide' ? 'Guide preview'"));
  assert.match(styles, /\.home-project-card--featured \.project-preview-name,[\s\S]*?\.home-project-card--featured \.project-preview-lifecycle/);
});

test('footer provides an accessible back-to-top link without replacing existing footer information', () => {
  assert.match(homepage, /<footer class="site-footer/);
  assert.match(homepage, /href="#top" class="footer-back-to-top" aria-label="Back to top of page"/);
  assert.ok(homepage.includes('personalSpaceConfig.site.repositoryUrl'));
  assert.ok(homepage.includes('personalSpaceConfig.site.builtWith'));
  assert.match(styles, /\.site-footer\s*\{[^}]*border-top:\s*1px solid var\(--line\)/s);
  assert.match(styles, /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.footer-back-to-top/);
});


test('project cards give visitors one clear primary action and tuck secondary controls into More options', () => {
  assert.match(projectActions, /class="project-action-link project-action-primary/);
  assert.match(projectActions, /<details class="project-secondary-actions">/);
  assert.match(projectActions, /<summary>More options/);
  assert.ok(projectActions.includes('Source Code'));
  assert.ok(projectActions.includes('Project Notes'));
  assert.ok(projectActions.includes('Clone'));
  assert.match(projectActions, /<details class="architecture-drawer">/);
  assert.match(styles, /\.project-secondary-actions > summary/);
  assert.match(styles, /\.project-secondary-panel > a/);
  assert.match(styles, /\.project-secondary-panel > button/);
  assert.match(styles, /\.project-secondary-actions > summary:focus-visible/);
});
