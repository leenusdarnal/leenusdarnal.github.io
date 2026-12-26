import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { inflateSync } from 'node:zlib';
import test from 'node:test';

const [favicon, legacyFavicon, socialSvg, legacySocialSvg, appleIcon, socialPng, appHtml, config, homepage, projectSource] = await Promise.all([
  readFile(new URL('../static/favicon.svg', import.meta.url), 'utf8'),
  readFile(new URL('../site/favicon.svg', import.meta.url), 'utf8'),
  readFile(new URL('../static/og-image.svg', import.meta.url), 'utf8'),
  readFile(new URL('../site/og-image.svg', import.meta.url), 'utf8'),
  readFile(new URL('../static/apple-touch-icon.png', import.meta.url)),
  readFile(new URL('../static/og-image.png', import.meta.url)),
  readFile(new URL('../src/app.html', import.meta.url), 'utf8'),
  readFile(new URL('../src/lib/personal-space.config.ts', import.meta.url), 'utf8'),
  readFile(new URL('../src/routes/+page.svelte', import.meta.url), 'utf8'),
  readFile(new URL('../src/lib/projects.ts', import.meta.url), 'utf8')
]);

function inspectPng(buffer, expectedWidth, expectedHeight, label) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  assert.deepEqual(buffer.subarray(0, 8), signature, label + ' has a PNG signature');

  let offset = 8;
  let dimensions = null;
  let sawImageData = false;
  let sawEnd = false;
  const imageData = [];

  while (offset + 12 <= buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString('ascii', offset + 4, offset + 8);
    const chunkEnd = offset + 12 + length;
    assert.ok(chunkEnd <= buffer.length, label + ' has complete PNG chunks');

    const data = buffer.subarray(offset + 8, offset + 8 + length);
    if (type === 'IHDR') {
      dimensions = { width: data.readUInt32BE(0), height: data.readUInt32BE(4) };
    }
    if (type === 'IDAT') {
      sawImageData = true;
      imageData.push(data);
    }
    offset = chunkEnd;
    if (type === 'IEND') {
      sawEnd = true;
      break;
    }
  }

  assert.ok(dimensions, label + ' has an IHDR chunk');
  assert.deepEqual(dimensions, { width: expectedWidth, height: expectedHeight });
  assert.ok(sawImageData && sawEnd, label + ' has image data and an IEND chunk');
  assert.equal(offset, buffer.length, label + ' ends cleanly after IEND');
  assert.ok(inflateSync(Buffer.concat(imageData)).length > 0, label + ' image data decompresses');
}

test('favicon and Apple touch icon use the same emerald L. monogram', () => {
  assert.equal(favicon, legacyFavicon, 'published and source favicon copies stay aligned');
  assert.match(favicon, /fill="#5be0a5"/);
  assert.match(favicon, /stroke="#080e0c"/);
  assert.match(favicon, /circle cx="49" cy="49"/);
  assert.doesNotMatch(favicon, /#b9ef70/);
  inspectPng(appleIcon, 180, 180, 'Apple touch icon');
  assert.ok(appleIcon.length > 1000, 'Apple touch icon is a real image, not an empty placeholder');
  assert.ok(appHtml.includes('href="%sveltekit.assets%/favicon.svg"'));
  assert.ok(appHtml.includes('href="%sveltekit.assets%/apple-touch-icon.png"'));
});

test('social preview SVG and PNG are current, valid and correctly sized', () => {
  assert.equal(socialSvg, legacySocialSvg, 'published and source social artwork stay aligned');
  assert.match(socialSvg, /Leenus Darnal/);
  assert.match(socialSvg, /#5be0a5/);
  assert.match(socialSvg, /Useful tools, practical projects and experiments/);
  assert.doesNotMatch(socialSvg, /#b9ef70|#527d2c/);
  inspectPng(socialPng, 1200, 630, 'Open Graph image');
  assert.ok(socialPng.length > 5000, 'Open Graph image is a complete raster asset');
  assert.ok(config.includes("url: 'https://leenusdarnal.github.io/og-image.png'"));
});

test('project gallery uses existing captures and keeps status labels accurate', () => {
  assert.ok(homepage.includes('project.caseStudy.previewImage ??'));
  assert.ok(homepage.includes('/images/project-previews/'));
  assert.ok(homepage.includes('project-preview-lifecycle'));
  assert.ok(projectSource.includes("slug: 'meshspace'"));
  assert.ok(projectSource.includes("slug: 'guitarlab'"));
  assert.ok(projectSource.includes("slug: 'pdf-utils'"));
  assert.ok(projectSource.includes("slug: 'gazette-desk'"));
});
