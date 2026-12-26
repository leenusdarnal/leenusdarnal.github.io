import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import test from 'node:test';

const [
  appHtml, favicon, socialSvg, applePng, socialPng,
  config, styles, page, projects, layout
] = await Promise.all([
  readFile(new URL('../src/app.html', import.meta.url), 'utf8'),
  readFile(new URL('../static/favicon.svg', import.meta.url), 'utf8'),
  readFile(new URL('../static/og-image.svg', import.meta.url), 'utf8'),
  readFile(new URL('../static/apple-touch-icon.png', import.meta.url)),
  readFile(new URL('../static/og-image.png', import.meta.url)),
  readFile(new URL('../src/lib/personal-space.config.ts', import.meta.url), 'utf8'),
  readFile(new URL('../src/app.css', import.meta.url), 'utf8'),
  readFile(new URL('../src/routes/+page.svelte', import.meta.url), 'utf8'),
  readFile(new URL('../src/lib/projects.ts', import.meta.url), 'utf8'),
  readFile(new URL('../src/routes/+layout.svelte', import.meta.url), 'utf8')
]);

function assertPngDimensions(buffer, width, height, label) {
  assert.equal(buffer.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', label + ' is a PNG');
  assert.equal(buffer.readUInt32BE(16), width, label + ' width');
  assert.equal(buffer.readUInt32BE(20), height, label + ' height');
}

test('favicon and Apple touch icon use the homepage L. brand mark and current emerald palette', () => {
  assert.match(appHtml, /href="%sveltekit\.assets%\/favicon\.svg"/);
  assert.match(appHtml, /href="%sveltekit\.assets%\/apple-touch-icon\.png"/);
  assert.match(favicon, /<title[^>]*>Leenus Darnal<\/title>/);
  assert.match(favicon, /#080e0c/);
  assert.match(favicon, /#087a57/);
  assert.match(favicon, /fill="#(?:fff|ffffff)"/);
  assertPngDimensions(applePng, 180, 180, 'Apple touch icon');
  assert.ok(applePng.length > 500, 'Apple touch icon is a real image, not a placeholder');
});

test('social preview has the same identity, tagline and current brand palette', () => {
  assert.match(config, /light: '#f5f7f6'/);
  assert.match(config, /dark: '#080e0c'/);
  assert.match(config, /url: 'https:\/\/leenusdarnal\.github\.io\/og-image\.png'/);
  assert.match(socialSvg, /Leenus Darnal/);
  assert.match(socialSvg, /Darnal\./);
  assert.match(socialSvg, /I build useful things\./);
  assert.match(socialSvg, /#5be0a5/);
  assertPngDimensions(socialPng, 1200, 630, 'Open Graph image');
  assert.ok(socialPng.length > 5_000, 'Open Graph image is a full-size share image, not a stub');
});

test('every project card uses an existing authentic preview and an accurate lifecycle label', async () => {
  const paths = [
    'pixelforge.jpg', 'pixelcutout.jpg', 'salary-calculator.jpg', 'meshspace.jpg',
    'guitarlab.jpg', 'forgekit.jpg', 'pdf-utils.jpg', 'gazette-desk.jpg'
  ];
  assert.ok(page.includes('project.caseStudy.previewImage ?? `/images/project-previews/${project.slug}.jpg`'));
  assert.ok(page.includes('project-preview-lifecycle'));
  for (const filename of paths) {
    const filePath = new URL('../static/images/project-previews/' + filename, import.meta.url);
    const file = await readFile(filePath);
    assert.ok(file.length > 1_000, 'Existing project screenshot is present: ' + filename);
  }
  assert.match(page, /project\.lifecycle === 'guide' \? 'Guide preview'/);
  assert.match(page, /project\.lifecycle === 'early-access' \? 'Early-access preview'/);
  assert.match(page, /project\.lifecycle === 'research-preview' \? 'Research preview'/);
  assert.ok(styles.includes('.project-preview-media'));
  assert.ok(styles.includes('aspect-ratio: 16 / 10'));
  assert.ok(styles.includes('prefers-reduced-motion: reduce'));
});


test('project records require the eight authentic homepage preview captures', () => {
  assert.match(projects, /previewImage: string;/);
  assert.equal((projects.match(/previewImage: '\/images\/project-previews\//g) ?? []).length, 8);
  for (const slug of [
    'pixelforge-studio', 'pixelcutout', 'sikkim-government-salary-calculator',
    'meshspace', 'guitarlab', 'forgekit', 'pdf-utils', 'gazette-desk'
  ]) {
    assert.ok(projects.includes(`previewImage: '/images/project-previews/${slug === 'sikkim-government-salary-calculator' ? 'salary-calculator' : slug === 'pixelforge-studio' ? 'pixelforge' : slug}.jpg'`));
  }
});

test('critical local fonts are preloaded by the shared site layout', () => {
  for (const filename of [
    'inter-latin-400-normal.woff2',
    'inter-latin-600-normal.woff2',
    'inter-latin-700-normal.woff2',
    'fira-code-latin-400-normal.woff2'
  ]) {
    assert.ok(layout.includes(filename), 'Missing critical font preload: ' + filename);
  }
  assert.equal((layout.match(/rel="preload"/g) ?? []).length, 4);
});
