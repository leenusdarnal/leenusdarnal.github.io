import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const [monitor, captureWorkflow, captureScript, homepage, config, experiments, projects, responsive] = await Promise.all([
  readFile(new URL('../.github/workflows/monitor-sites.yml', import.meta.url), 'utf8'),
  readFile(new URL('../.github/workflows/capture-project-previews.yml', import.meta.url), 'utf8'),
  readFile(new URL('../scripts/capture-project-previews.mjs', import.meta.url), 'utf8'),
  readFile(new URL('../src/routes/+page.svelte', import.meta.url), 'utf8'),
  readFile(new URL('../src/lib/personal-space.config.ts', import.meta.url), 'utf8'),
  readFile(new URL('../src/lib/ArchitectureExperiments.svelte', import.meta.url), 'utf8'),
  readFile(new URL('../src/lib/projects.ts', import.meta.url), 'utf8'),
  readFile(new URL('../scripts/check-responsive.mjs', import.meta.url), 'utf8')
]);

test('homepage and linked-project uptime checks run as separate jobs', () => {
  assert.ok(monitor.includes('https://leenusdarnal.github.io/'));
  assert.ok(monitor.includes('  homepage:'), 'Homepage uptime must be a separate job');
  assert.ok(monitor.includes('  linked-projects:'), 'Linked app checks must be separate from homepage uptime');
  assert.doesNotMatch(monitor, /sikkim-government-salary-calculator\.vercel\.app/);
  for (const url of [
    'https://pixelforge-studio-pied.vercel.app/',
    'https://leenusdarnal.github.io/sikkim-govt-salary-calculator-/',
    'https://pixelcutout-three.vercel.app/',
    'https://leenusdarnal.github.io/MeshSpace/',
    'https://leenusdarnal.github.io/ForgeKit/',
    'https://leenusdarnal.github.io/pdf-utils/'
  ]) assert.ok(monitor.includes(url), 'Missing monitored application: ' + url);
});

test('mobile navigation uses readable 13px labels and maintains 44px navigation targets', () => {
  const navigation = homepage.match(/<nav aria-label="Main navigation"[\s\S]*?<\/nav>/)?.[0];
  assert.ok(navigation, 'Main navigation is present');
  assert.ok(navigation.includes('text-[13px]'));
  assert.match(navigation, /min-h-11/);
  assert.match(navigation, /size-11/);
});

test('desktop navigation keeps primary destinations visible and groups secondary links under More', () => {
  const navigation = homepage.slice(homepage.indexOf('<nav aria-label="Main navigation"'), homepage.indexOf('</nav>') + 6);
  assert.ok(navigation.includes('desktop-more-navigation'));
  assert.ok(navigation.includes('More <svg'));
  assert.ok(navigation.includes("['Projects', 'About', 'Contact'].includes(item.label)"));
  assert.ok(navigation.includes("!['Projects', 'About', 'Contact'].includes(item.label)"));
  assert.ok(navigation.includes('desktop-more-panel'));
  assert.ok(navigation.includes('GitHub<span aria-hidden="true">↗</span>'));
  assert.ok(navigation.includes('mobile-navigation-panel'));
  assert.ok(navigation.includes('onkeydown={handleMobileNavigationKeydown}'));
});

test('hero stays focused on identity and one primary route into the projects', () => {
  assert.match(homepage, /class="hero-section minimal-hero relative py-14/);
  assert.match(homepage, /class="hero-primary-action">Explore projects/);
  assert.doesNotMatch(homepage, /hero-shortcuts|hero-tool-launcher|hero-watermark/);
  for (const id of ['work', 'updates', 'faq']) {
    assert.ok(homepage.includes('id="' + id + '"'), 'Missing navigable section #' + id);
  }
});

test('secondary homepage content is progressively disclosed instead of competing with projects', () => {
  for (const summary of [
    'Recent improvements and changelog',
    'Code experiments and architecture notes',
    'Personal space and configuration',
    'Quick answers and privacy notes',
    'About and background'
  ]) assert.ok(homepage.includes(summary), 'Missing disclosure: ' + summary);
  assert.ok((homepage.match(/class="quiet-disclosure"/g) ?? []).length >= 5);
  assert.match(homepage, /<section id="contact"/);
});

test('major homepage sections use one continuous numbering sequence', () => {
  assert.match(homepage, /01 \/ PROJECTS & EXPERIMENTS/);
  assert.match(experiments, /02 \/ CODE EXPERIMENTS/);
  assert.match(config, /eyebrow: '03 \/ PERSONAL SPACE'/);
  assert.match(config, /eyebrow: '04 \/ A LITTLE ABOUT ME'/);
  assert.match(config, /eyebrow: '05 \/ SAY HELLO'/);
});


test('project repository activity snapshots are dated and checked against their source commit', () => {
  const snapshots = [...projects.matchAll(/lastCommitAt: '([^']+)',\s*lastCommitCheckedAt: '([^']+)',[\s\S]*?slug: '([^']+)'/g)]
    .map(([, commitAt, checkedAt, slug]) => ({ commitAt, checkedAt, slug }));
  assert.equal(snapshots.length, 8, 'All eight curated projects have a repository activity snapshot');
  for (const item of snapshots) {
    assert.ok(Number.isFinite(Date.parse(item.commitAt)), item.slug + ' has a valid latest commit timestamp');
    assert.ok(item.checkedAt >= item.commitAt.slice(0, 10), item.slug + ' snapshot date is not earlier than the latest commit');
  }
  assert.match(projects, /\.sort\(\(a, b\) => Number\(b\.slug === 'forgekit'\) - Number\(a\.slug === 'forgekit'\) \|\| Date\.parse\(b\.lastCommitAt\) - Date\.parse\(a\.lastCommitAt\)\)/);
});


test('responsive image source cap accounts for rendered width and device-pixel ratio', () => {
  assert.match(responsive, /const maxEfficientVariantWidth = Math\.max\(768, Math\.ceil\(preview\.requiredPixelWidth \/ 0\.85\)\)/);
  assert.match(responsive, /preview\.variantWidth <= maxEfficientVariantWidth/);
  assert.doesNotMatch(responsive, /preview\.variantWidth <= 768/);
});
