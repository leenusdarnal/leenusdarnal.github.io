import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';

import {
  RUNTIME_AUDIT_TARGETS,
  buildRuntimeAuditReport,
  lookupRepositoryHead,
  createSyntheticTextPdfFixture,
  createSyntheticTriangleGlbFixture,
  sanitizeRequestUrl,
  sanitizeDiagnosticText,
  summarizeStorageSnapshot
} from '../scripts/privacy-runtime-audit-core.mjs';

test('runtime audit covers all eight featured linked applications', () => {
  assert.deepEqual(RUNTIME_AUDIT_TARGETS.map((target) => target.name), [
    'PixelForge Studio',
    'MeshSpace',
    'Sikkim Government Salary Calculator',
    'PixelCutout',
    'GuitarLab',
    'ForgeKit',
    'PDF Utils',
    'Gazette Desk'
  ]);
  assert.deepEqual(RUNTIME_AUDIT_TARGETS.map((target) => target.repository), [
    'leenusdarnal/pixelforge-studio',
    'leenusdarnal/MeshSpace',
    'leenusdarnal/sikkim-govt-salary-calculator-',
    'leenusdarnal/pixelcutout',
    'leenusdarnal/guitarlab',
    'leenusdarnal/ForgeKit',
    'leenusdarnal/pdf-utils',
    'leenusdarnal/sikkim-gazette-research-desk'
  ]);
  const guitarLab = RUNTIME_AUDIT_TARGETS.find((target) => target.name === 'GuitarLab');
  const pdfUtils = RUNTIME_AUDIT_TARGETS.find((target) => target.name === 'PDF Utils');
  assert.deepEqual(guitarLab.additionalRoutes, [
    '/learn', '/practice', '/tools', '/skills', '/repertoire', '/onboarding', '/settings/data'
  ]);
  assert.deepEqual(pdfUtils.additionalRoutes, ['advanced', 'protect-pdf', 'unlock-pdf']);
  assert.deepEqual(pdfUtils.additionalRoutes.map((path) => new URL(path, pdfUtils.url).pathname), [
    '/pdf-utils/advanced',
    '/pdf-utils/protect-pdf',
    '/pdf-utils/unlock-pdf'
  ]);
});

test('synthetic GLB runtime fixture has a valid v2 header, JSON and binary triangle chunks', () => {
  const fixture = createSyntheticTriangleGlbFixture();
  assert.ok(Buffer.isBuffer(fixture));
  assert.equal(fixture.readUInt32LE(0), 0x46546c67);
  assert.equal(fixture.readUInt32LE(4), 2);
  assert.equal(fixture.readUInt32LE(8), fixture.byteLength);

  const jsonLength = fixture.readUInt32LE(12);
  assert.equal(fixture.readUInt32LE(16), 0x4e4f534a);
  const document = JSON.parse(fixture.subarray(20, 20 + jsonLength).toString('utf8').trim());
  assert.equal(document.asset.version, '2.0');
  assert.equal(document.asset.generator, 'Homepage clean-profile runtime audit');
  assert.equal(document.meshes[0].primitives[0].attributes.POSITION, 1);

  const binaryHeader = 20 + jsonLength;
  const binaryLength = fixture.readUInt32LE(binaryHeader);
  assert.equal(fixture.readUInt32LE(binaryHeader + 4), 0x004e4942);
  assert.equal(binaryLength, 44);
  assert.equal(binaryHeader + 8 + binaryLength, fixture.byteLength);
});

test('synthetic PDF runtime fixture has a valid header, content marker and correct cross-reference offsets', () => {
  const fixture = createSyntheticTextPdfFixture();
  assert.ok(Buffer.isBuffer(fixture));
  const document = fixture.toString('ascii');
  assert.ok(document.startsWith('%PDF-1.4\n'));
  assert.ok(document.includes('PDF Utils local runtime audit fixture'));
  const xrefMatch = document.match(/xref\n0 6\n0000000000 65535 f \n((?:\d{10} 00000 n \n){5})/);
  assert.ok(xrefMatch, 'The fixture must include a six-entry xref table');
  const offsets = [...xrefMatch[1].matchAll(/(\d{10}) 00000 n \n/g)].map((match) => Number(match[1]));
  assert.equal(offsets.length, 5);
  offsets.forEach((offset, index) => assert.ok(document.slice(offset).startsWith((index + 1) + ' 0 obj\n')));
  const startXref = Number(document.match(/startxref\n(\d+)\n%%EOF/)?.[1]);
  assert.ok(Number.isInteger(startXref));
  assert.equal(document.slice(startXref, startXref + 5), 'xref\n');
});

test('source HEAD lookup records the latest public default-branch SHA without retaining response data', async () => {
  let requestedUrl = null;
  let requestedOptions = null;
  const result = await lookupRepositoryHead(
    'leenusdarnal/pixelforge-studio',
    async (url, options) => {
      requestedUrl = url;
      requestedOptions = options;
      return { ok: true, status: 200, json: async () => [{ sha: 'a'.repeat(40), commit: { message: 'not retained' } }] };
    },
    () => '2026-12-26T00:00:00.000Z'
  );

  assert.equal(requestedUrl, 'https://api.github.com/repos/leenusdarnal/pixelforge-studio/commits?per_page=1');
  assert.equal(requestedOptions.headers.accept, 'application/vnd.github+json');
  assert.equal(requestedOptions.headers['x-github-api-version'], '2022-11-28');
  assert.deepEqual(result, {
    status: 'observed',
    sha: 'a'.repeat(40),
    observedAt: '2026-12-26T00:00:00.000Z'
  });
});

test('source HEAD lookup accepts GitHub SHA-256 object identifiers', async () => {
  const sha = 'c'.repeat(64);
  const result = await lookupRepositoryHead(
    'leenusdarnal/ForgeKit',
    async () => ({ ok: true, status: 200, json: async () => [{ sha }] }),
    () => '2026-12-26T00:00:00.000Z'
  );
  assert.deepEqual(result, {
    status: 'observed',
    sha,
    observedAt: '2026-12-26T00:00:00.000Z'
  });
});

test('source HEAD lookup fails closed when GitHub is unavailable or a repo is malformed', async () => {
  const unavailable = await lookupRepositoryHead(
    'leenusdarnal/pixelcutout',
    async () => ({ ok: false, status: 403 }),
    () => '2026-12-26T00:00:00.000Z'
  );
  assert.equal(unavailable.status, 'http_403');
  assert.equal(unavailable.sha, null);

  const malformed = await lookupRepositoryHead(
    'not a repository',
    async () => { throw new Error('The fetcher must not be called'); },
    () => '2026-12-26T00:00:00.000Z'
  );
  assert.equal(malformed.status, 'invalid_repository');
  assert.equal(malformed.sha, null);
});

test('request URL summaries discard query values and fragments', () => {
  assert.deepEqual(
    sanitizeRequestUrl('https://models.example.test/resolve?token=secret&revision=main#fragment'),
    {
      origin: 'https://models.example.test',
      pathname: '/resolve',
      queryKeys: ['revision', 'token']
    }
  );
});

test('request URL summaries redact secret-like and opaque path segments but preserve useful routes', () => {
  const token = 'ghp_' + 'A'.repeat(36);
  const jwt = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyIn0.signatureValue';
  const opaque = 'a8F3kP9xQ2mN7vB4cD6eR1tY5uW0zLhS';
  assert.deepEqual(
    sanitizeRequestUrl(`https://api.example.test/v1/${token}/${jwt}/${opaque}/files/report.pdf?key=hidden`),
    {
      origin: 'https://api.example.test',
      pathname: '/v1/[redacted]/[redacted]/[redacted]/files/report.pdf',
      queryKeys: ['key']
    }
  );
  assert.equal(
    sanitizeRequestUrl('https://api.example.test/users/12345/assets/app-2026.12.16.js').pathname,
    '/users/12345/assets/app-2026.12.16.js'
  );
  assert.equal(
    sanitizeRequestUrl(`https://api.example.test/%67%68%70%5F${'B'.repeat(36)}/files`).pathname,
    '/[redacted]/files'
  );
  assert.equal(
    sanitizeRequestUrl(`https://api.example.test/xoxb-${'C'.repeat(24)}/files`).pathname,
    '/[redacted]/files'
  );
});

test('browser diagnostic summaries redact URL query values, secrets and JWTs', () => {
  const summary = sanitizeDiagnosticText('Failed https://example.test/api?token=secret123&key=private with ghp_' + 'A'.repeat(36) + ' and eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyIn0.signatureValue');
  assert.equal(summary, 'Failed https://example.test/api with [secret-redacted] and [jwt-redacted]');
  assert.ok(sanitizeDiagnosticText('x'.repeat(700)).length <= 500);
});

test('runtime audit runner and shared core pass Node syntax checks', async () => {
  for (const path of ['scripts/audit-linked-app-runtime.mjs', 'scripts/privacy-runtime-audit-core.mjs']) {
    const result = spawnSync(process.execPath, ['--check', path], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr || path + ' failed syntax validation');
  }
});

test('runtime audit retains capped sanitized console and page-error diagnostics', async () => {
  const script = await readFile(new URL('../scripts/audit-linked-app-runtime.mjs', import.meta.url), 'utf8');
  const core = await readFile(new URL('../scripts/privacy-runtime-audit-core.mjs', import.meta.url), 'utf8');
  assert.match(script, /page\.on\('console'/);
  assert.match(script, /message\.text\(\)/);
  assert.match(script, /message\.location\(\)/);
  assert.match(script, /sanitizeDiagnosticText/);
  assert.match(script, /consoleErrors\.length < 10/);
  assert.match(script, /pageErrors\.length < 10/);
  assert.match(core, /consoleErrors: \(result\.consoleErrors \?\? \[\]\)\.slice\(0, 10\)/);
  assert.match(core, /pageErrors: \(result\.pageErrors \?\? \[\]\)\.slice\(0, 10\)/);
});

test('storage inventory is deterministic and records names only', () => {
  assert.deepEqual(summarizeStorageSnapshot({
    localStorageKeys: ['z', 'a', 'a'],
    sessionStorageKeys: [],
    indexedDbNames: ['editor', 'cache'],
    cacheNames: ['app-v2'],
    serviceWorkerScopes: ['/'],
    cookieNames: ['session', 'theme']
  }), {
    localStorageKeys: ['a', 'z'],
    sessionStorageKeys: [],
    indexedDbNames: ['cache', 'editor'],
    cacheNames: ['app-v2'],
    serviceWorkerScopes: ['/'],
    cookieNames: ['session', 'theme']
  });
});

test('runtime audit report documents its bounded initial-load scope', () => {
  const report = buildRuntimeAuditReport([{
    name: 'Fixture',
    requests: [{ origin: 'https://example.test', pathname: '/', queryKeys: [] }],
    responses: [],
    storage: { localStorageKeys: ['draft'] }
  }], '2026-12-15T00:00:00.000Z');

  assert.equal(report.generatedAt, '2026-12-15T00:00:00.000Z');
  assert.ok(report.scope.some((item) => item.includes('initial page-load requests and storage inventories for all eight featured applications')));
  assert.ok(report.scope.some((item) => item.includes('MeshSpace private GLB import, online/offline local-library reopen, viewport PNG export and removal')));
  assert.ok(report.scope.some((item) => item.includes('Request bodies, cookie values')));
  assert.deepEqual(report.results[0].storage.localStorageKeys, ['draft']);
  const revisionReport = buildRuntimeAuditReport([{
    name: 'Fixture',
    sourceRepository: 'leenusdarnal/example',
    sourceRevision: 'b'.repeat(40),
    sourceRevisionLookupStatus: 'observed',
    sourceRevisionObservedAt: '2026-12-15T00:00:00.000Z',
    requests: [], responses: [], storage: {}
  }]);
  assert.equal(revisionReport.results[0].sourceRevision, 'b'.repeat(40));
  assert.ok(revisionReport.scope.some((item) => item.includes('not proof of the exact code revision currently deployed')));
});

test('runtime audit workflow is scheduled, reproducible and retains evidence', async () => {
  const workflow = await readFile(new URL('../.github/workflows/privacy-runtime-audit.yml', import.meta.url), 'utf8');
  assert.match(workflow, /workflow_dispatch:/);
  assert.match(workflow, /schedule:/);
  assert.match(workflow, /runs-on: ubuntu-24\.04/);
  assert.match(workflow, /playwright@1\.62\.1/);
  assert.match(workflow, /node scripts\/audit-linked-app-runtime\.mjs/);
  assert.match(workflow, /retention-days: 90/);
});

test('runtime audit records request body size only, never payload contents or cookie values', async () => {
  const script = await readFile(new URL('../scripts/audit-linked-app-runtime.mjs', import.meta.url), 'utf8');
  assert.match(script, /request\.postDataBuffer\(\)\?\.byteLength/);
  assert.match(script, /cookies\.map\(\(cookie\) => cookie\.name\)/);
  assert.doesNotMatch(script, /postData\(\)/);
  assert.doesNotMatch(script, /cookie\.value/);
});

test('PixelCutout manual runtime scenario stays separate from the AI workflow', async () => {
  const script = await readFile(new URL('../scripts/audit-linked-app-runtime.mjs', import.meta.url), 'utf8');
  assert.match(script, /privacy-audit-fixture\.png/);
  const fixtureBase64 = script.match(/const PIXELCUTOUT_FIXTURE_PNG = Buffer\.from\(\s*'([^']+)'/)?.[1];
  assert.ok(fixtureBase64, 'The synthetic image fixture must be embedded in the runtime audit');
  const fixture = Buffer.from(fixtureBase64, 'base64');
  assert.deepEqual([...fixture.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  assert.equal(fixture.readUInt32BE(16), 64);
  assert.equal(fixture.readUInt32BE(20), 64);
  const manualScenario = script.match(/async function runPixelCutoutManualScenario\(page\) \{([\s\S]*?)\n\}/)?.[1];
  assert.ok(manualScenario, 'The manual scenario should remain independently testable');
  assert.match(manualScenario, /Use manual colour removal/);
  assert.match(manualScenario, /Apply at full resolution/);
  assert.match(manualScenario, /Download transparent PNG/);
  assert.doesNotMatch(manualScenario, /Remove background/);
  assert.match(manualScenario, /alertMessage/);
  assert.match(manualScenario, /processingOverlayVisible/);
});

test('PixelForge runtime scenario creates, autosaves, reloads and restores a synthetic document', async () => {
  const script = await readFile(new URL('../scripts/audit-linked-app-runtime.mjs', import.meta.url), 'utf8');
  assert.match(script, /Privacy audit fixture/);
  assert.match(script, /#newBtn/);
  assert.match(script, /#newModal\.open/);
  assert.match(script, /verify-created-synthetic-document/);
  assert.match(script, /#displayCanvas/);
  assert.match(script, /wait-for-fresh-local-autosave/);
  assert.match(script, /querySelectorAll\('\[role="status"\]'\)/);
  assert.match(script, /button\[aria-controls="local-data-panel"\]/);
  assert.match(script, /Saved locally/);
  assert.match(script, /#recovery-title/);
  assert.match(script, /restoredTitleText/);
  assert.match(script, /restoredDimensionsText/);
  assert.match(script, /Restore project/);
  assert.match(script, /64 × 64 px/);
});

test('PixelForge runtime audit verifies explicit recovery deletion and its data boundary', async () => {
  const script = await readFile(new URL('../scripts/audit-linked-app-runtime.mjs', import.meta.url), 'utf8');
  const scenarioStart = script.indexOf('async function runPixelForgeRecoveryClearScenario(page) {');
  const scenarioEnd = script.indexOf('async function runPixelForgeExportScenario(page) {', scenarioStart);
  assert.ok(scenarioStart >= 0 && scenarioEnd > scenarioStart, 'The recovery-clear scenario should be independently testable');
  const scenario = script.slice(scenarioStart, scenarioEnd);
  assert.match(scenario, /Clear saved recovery/);
  assert.match(scenario, /dialog\.accept\(\)/);
  assert.match(scenario, /recoveryEntriesCleared/);
  assert.match(scenario, /openCanvasPreserved/);
  assert.match(scenario, /offlineCachePreserved/);
  assert.match(scenario, /cacheNamesBefore/);
  assert.match(scenario, /cacheNamesAfter/);
  assert.ok(scenario.includes('Number(values[1].textContent?.trim()) > 0'));
  const pixelForgeFlowStart = script.indexOf("if (target.name === 'PixelForge Studio'");
  const pixelForgeFlowEnd = script.indexOf("if (target.name === 'PixelCutout'", pixelForgeFlowStart);
  const pixelForgeFlow = script.slice(pixelForgeFlowStart, pixelForgeFlowEnd);
  assert.ok(pixelForgeFlow.indexOf('runPixelForgeRecoveryScenario(page)') < pixelForgeFlow.indexOf('runPixelForgeRecoveryClearScenario(page)'));
  assert.ok(pixelForgeFlow.indexOf('runPixelForgeRecoveryClearScenario(page)') < pixelForgeFlow.indexOf('runPixelForgeExportScenario(page)'));
  assert.match(script, /PixelForge explicit recovery deletion preserves the open canvas and offline cache/);
});

test('MeshSpace runtime scenario exercises a synthetic private GLB round-trip, offline reopen and viewport PNG export', async () => {
  const script = await readFile(new URL('../scripts/audit-linked-app-runtime.mjs', import.meta.url), 'utf8');
  assert.match(script, /runMeshSpacePersonalModelScenario/);
  assert.match(script, /homepage-runtime-audit-triangle\\.glb/);
  assert.match(script, /Saved to this device\\. Your model is not uploaded\\./);
  assert.match(script, /Opened from your device-local library\\./);
  assert.match(script, /setOffline\\(true\\)/);
  assert.match(script, /Export image/);
  assert.match(script, /downloadedPngBytes/);
  assert.match(script, /pngSignature/);
  assert.match(script, /Removed from this device\\./);
  assert.match(script, /mutatingRequestCount/);
  assert.match(script, /MeshSpace generated private GLB import, online/offline library reopen, viewport PNG export and removal/);
});

test('PDF Utils runtime scenario exercises one synthetic local text-extraction workflow', async () => {
  const script = await readFile(new URL('../scripts/audit-linked-app-runtime.mjs', import.meta.url), 'utf8');
  assert.match(script, /runPdfUtilsTextExportScenario/);
  assert.match(script, /pdf-utils-runtime-audit\.pdf/);
  assert.match(script, /#pdf-text-export-input/);
  assert.match(script, /PDF Utils local text extraction and TXT export/);
  assert.match(script, /Download TXT/);
  assert.match(script, /downloadedTextVerified/);
  assert.match(script, /thirdPartyOrigins/);
});

test('Salary Calculator runtime scenario uses synthetic values and verifies reset', async () => {
  const script = await readFile(new URL('../scripts/audit-linked-app-runtime.mjs', import.meta.url), 'utf8');
  assert.match(script, /#basic-pay/);
  assert.match(script, /#allowances/);
  assert.match(script, /#deductions/);
  assert.match(script, /'56000'/);
  assert.match(script, /'12000'/);
  assert.match(script, /'8000'/);
  assert.match(script, /60,000/);
  assert.match(script, /Clear amounts/);
  assert.match(script, /inputsCleared/);
});

test('PixelForge runtime scenario verifies PNG and editable project exports', async () => {
  const script = await readFile(new URL('../scripts/audit-linked-app-runtime.mjs', import.meta.url), 'utf8');
  assert.match(script, /runPixelForgeExportScenario/);
  assert.match(script, /pngSignature/);
  assert.match(script, /readUInt32BE\(16\)/);
  assert.match(script, /readUInt32BE\(20\)/);
  assert.match(script, /data-action="projectSave"/);
  assert.match(script, /PixelForgeProject/);
  assert.match(script, /projectLayerCount/);
});

test('PixelCutout runtime scenario verifies AI model download, inference and approved hosts', async () => {
  const script = await readFile(new URL('../scripts/audit-linked-app-runtime.mjs', import.meta.url), 'utf8');
  assert.match(script, /runPixelCutoutAiScenario/);
  assert.match(script, /Back to AI removal/);
  assert.match(script, /Remove background/);
  assert.match(script, /#cutout-preview/);
  assert.match(script, /huggingface\.co/);
  assert.match(script, /\.hf\.co/);
  assert.match(script, /unexpectedThirdPartyRequestCount/);
  assert.match(script, /modelAssetRequestCount/);
  assert.match(script, /isApprovedRuntimeAssetRequest/);
  assert.match(script, /cdn\.jsdelivr\.net/);
  assert.match(script, /onnxruntime-web/);
  assert.match(script, /lazyModelLoadVerified/);
});

test('secondary public routes are observed as metadata-only navigations', async () => {
  const script = await readFile(new URL('../scripts/audit-linked-app-runtime.mjs', import.meta.url), 'utf8');
  assert.match(script, /for \(const routePath of target\.additionalRoutes \?\? \[\]\)/);
  assert.match(script, /routeObservations\.push\(/);
  assert.match(script, /requestsWithBodies: routeRequests\.filter\(\(request\) => request\.hasBody\)\.length/);
  assert.match(script, /routeObservations,/);
  assert.match(script, /timeout: 30_000/);
});
