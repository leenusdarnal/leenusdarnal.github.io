#!/usr/bin/env node
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium } from 'playwright';
import {
  RUNTIME_AUDIT_TARGETS,
  buildRuntimeAuditReport,
  sanitizeRequestUrl
} from './privacy-runtime-audit-core.mjs';

const outputDirectory = resolve(process.env.PRIVACY_RUNTIME_AUDIT_DIR ?? 'artifacts/privacy-runtime-audit');
const navigationTimeoutMs = 60_000;
const observationWindowMs = 7_000;

async function inspectTarget(browser, target) {
  const context = await browser.newContext({
    viewport: { width: 1365, height: 900 },
    locale: 'en-US',
    serviceWorkers: 'allow'
  });
  const page = await context.newPage();
  const requests = [];
  const responses = [];
  const failedRequests = [];
  let pageErrorCount = 0;
  let consoleErrorCount = 0;
  let navigationStatus = null;
  let navigationError = null;

  context.on('request', (request) => {
    let url;
    try {
      url = sanitizeRequestUrl(request.url());
    } catch {
      return;
    }
    const bodyBytes = request.postDataBuffer()?.byteLength ?? 0;
    requests.push({
      ...url,
      method: request.method(),
      resourceType: request.resourceType(),
      hasBody: bodyBytes > 0,
      bodyBytes
    });
  });

  context.on('response', (response) => {
    let url;
    try {
      url = sanitizeRequestUrl(response.url());
    } catch {
      return;
    }
    responses.push({ ...url, status: response.status(), ok: response.ok() });
  });

  context.on('requestfailed', (request) => {
    let url;
    try {
      url = sanitizeRequestUrl(request.url());
    } catch {
      return;
    }
    failedRequests.push({ ...url, method: request.method(), resourceType: request.resourceType() });
  });

  page.on('pageerror', () => { pageErrorCount += 1; });
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrorCount += 1;
  });

  try {
    const response = await page.goto(target.url, {
      waitUntil: 'domcontentloaded',
      timeout: navigationTimeoutMs
    });
    navigationStatus = response?.status() ?? null;
  } catch (error) {
    navigationError = error?.name ?? 'NavigationError';
  }

  await page.waitForTimeout(observationWindowMs).catch(() => {});

  let storage = {};
  try {
    storage = await page.evaluate(async () => {
      const safe = async (operation, fallback = []) => {
        try { return await operation(); } catch { return fallback; }
      };
      const localStorageKeys = await safe(() => Object.keys(localStorage));
      const sessionStorageKeys = await safe(() => Object.keys(sessionStorage));
      const indexedDbNames = await safe(async () => {
        if (typeof indexedDB.databases !== 'function') return [];
        return (await indexedDB.databases()).map((database) => database.name).filter(Boolean);
      });
      const cacheNames = await safe(() => caches.keys());
      const serviceWorkerScopes = await safe(async () =>
        (await navigator.serviceWorker?.getRegistrations?.() ?? []).map((registration) => registration.scope)
      );
      const cookieNames = document.cookie.split(';').map((part) => part.trim().split('=')[0]).filter(Boolean);
      return {
        localStorageKeys,
        sessionStorageKeys,
        indexedDbNames,
        cacheNames,
        serviceWorkerScopes,
        cookieNames
      };
    });
  } catch {
    storage = {};
  }

  const cookies = await context.cookies(target.url).catch(() => []);
  storage.cookieNames = [...(storage.cookieNames ?? []), ...cookies.map((cookie) => cookie.name)];

  const finalUrl = page.url();
  let finalOrigin = null;
  try { finalOrigin = new URL(finalUrl).origin; } catch {}

  await context.close();

  return {
    name: target.name,
    requestedUrl: sanitizeRequestUrl(target.url),
    expectedOrigin: target.expectedOrigin,
    finalOrigin,
    navigationStatus,
    navigationError,
    pageErrorCount,
    consoleErrorCount,
    requestCount: requests.length,
    thirdPartyRequestCount: requests.filter((request) => request.origin !== target.expectedOrigin).length,
    requests,
    responses,
    failedRequests,
    storage
  };
}

async function main() {
  await mkdir(outputDirectory, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  let results = [];
  try {
    for (const target of RUNTIME_AUDIT_TARGETS) {
      results.push(await inspectTarget(browser, target));
    }
  } finally {
    await browser.close();
  }

  const report = buildRuntimeAuditReport(results);
  const jsonPath = resolve(outputDirectory, 'runtime-audit.json');
  const markdownPath = resolve(outputDirectory, 'runtime-audit.md');
  await writeFile(jsonPath, JSON.stringify(report, null, 2) + '\n');

  const lines = [
    '# Clean-profile linked application runtime audit',
    '',
    '**Generated:** ' + report.generatedAt,
    '',
    ...report.scope.map((item) => '- ' + item),
    '',
    '| Application | Navigation | Requests | Third-party requests | Storage keys / stores | Page errors |',
    '| --- | ---: | ---: | ---: | ---: | ---: |'
  ];
  for (const result of report.results) {
    const storageCount = Object.values(result.storage).reduce((sum, values) => sum + values.length, 0);
    lines.push('| ' + result.name + ' | ' + (result.navigationStatus ?? result.navigationError ?? 'unknown') +
      ' | ' + result.requestCount + ' | ' + result.thirdPartyRequestCount + ' | ' + storageCount +
      ' | ' + (result.pageErrorCount + result.consoleErrorCount) + ' |');
  }
  lines.push('', '## Observed requests', '');
  for (const result of report.results) {
    lines.push('### ' + result.name, '');
    lines.push('| Method | Origin | Path | Query keys | Type | Body present | Body bytes |');
    lines.push('| --- | --- | --- | --- | --- | --- | ---: |');
    for (const request of result.requests) {
      lines.push('| ' + request.method + ' | ' + request.origin + ' | ' + request.pathname +
        ' | ' + (request.queryKeys.join(', ') || '—') + ' | ' + request.resourceType +
        ' | ' + (request.hasBody ? 'yes' : 'no') + ' | ' + request.bodyBytes + ' |');
    }
    lines.push('', '**Storage inventory (names only):**', '');
    for (const [kind, values] of Object.entries(result.storage)) {
      lines.push('- ' + kind + ': ' + (values.join(', ') || 'none observed'));
    }
    lines.push('');
  }
  await writeFile(markdownPath, lines.join('\n') + '\n');

  const failedNavigations = results.filter((result) =>
    result.navigationError || result.navigationStatus === null ||
    result.navigationStatus < 200 || result.navigationStatus >= 400
  );
  process.stdout.write('Runtime audit wrote ' + jsonPath + ' and ' + markdownPath + '\n');
  process.stdout.write(results.map((result) =>
    result.name + ': HTTP ' + (result.navigationStatus ?? result.navigationError) +
    ', ' + result.requestCount + ' requests, ' + result.thirdPartyRequestCount + ' third-party'
  ).join('\n') + '\n');

  if (failedNavigations.length) process.exitCode = 1;
}

main().catch((error) => {
  process.stderr.write((error?.stack ?? String(error)) + '\n');
  process.exitCode = 1;
});
