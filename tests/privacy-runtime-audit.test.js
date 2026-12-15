import assert from 'node:assert/strict';
import test from 'node:test';

import {
  RUNTIME_AUDIT_TARGETS,
  buildRuntimeAuditReport,
  sanitizeRequestUrl,
  summarizeStorageSnapshot
} from '../scripts/privacy-runtime-audit-core.mjs';

test('runtime audit covers the three privacy-sensitive linked applications', () => {
  assert.deepEqual(RUNTIME_AUDIT_TARGETS.map((target) => target.name), [
    'PixelForge Studio',
    'PixelCutout',
    'Sikkim Government Salary Calculator'
  ]);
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
  assert.ok(report.scope.some((item) => item.includes('initial page-load requests only')));
  assert.ok(report.scope.some((item) => item.includes('Request bodies, cookie values')));
  assert.deepEqual(report.results[0].storage.localStorageKeys, ['draft']);
});
