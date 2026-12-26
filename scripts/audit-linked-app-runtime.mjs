#!/usr/bin/env node
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium } from 'playwright';
import {
  RUNTIME_AUDIT_TARGETS,
  buildRuntimeAuditReport,
  sanitizeRequestUrl,
  sanitizeDiagnosticText,
  lookupRepositoryHead,
  createSyntheticTextPdfFixture,
  createSyntheticTriangleGlbFixture
} from './privacy-runtime-audit-core.mjs';

const outputDirectory = resolve(process.env.PRIVACY_RUNTIME_AUDIT_DIR ?? 'artifacts/privacy-runtime-audit');
const navigationTimeoutMs = 60_000;
const observationWindowMs = 7_000;

const PIXELCUTOUT_FIXTURE_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAA3klEQVR4nO3awQ3CMBAFUYJohloogfoogVooxxQAInDYfUL75+hLxpOV5UjZ1lrrMJijFtAkgBbQnNSDz9f7y9rjdmn3IBPwbvOf1itpD7C3ye4IrQG+3VxnhPGHYFuAX99q1xRkArSAJgG0gGar+hqsOMQqborjJyABtIAmAbSAJgG0gCYBtIAmAbSAJgG0gCYBtIAmAbSAJgG0gCYBtIAmAbSAJgG0gCYBtIAmAbSAJgG0gCYBtIAmAbSAZnyAsp+k/oXxE5AAWkCTAFpAkwBaQJMAWkCTAFpAMz7AE/9cHDwblQa9AAAAAElFTkSuQmCC',
  'base64'
);

async function runPixelCutoutManualScenario(page) {
  let stage = 'select-synthetic-image';
  try {
    await page.locator('input[type="file"]').setInputFiles({
      name: 'privacy-audit-fixture.png',
      mimeType: 'image/png',
      buffer: PIXELCUTOUT_FIXTURE_PNG
    });

    stage = 'switch-to-manual-mode';
    await page.getByRole('button', { name: /Use manual colour removal/ }).click({ timeout: 15_000 });

    stage = 'sample-background-colour';
    const image = page.locator('button.sampler img');
    await image.waitFor({ state: 'visible', timeout: 15_000 });
    const bounds = await image.boundingBox();
    if (!bounds) throw new Error('Image preview is not measurable');
    await page.mouse.click(
      bounds.x + Math.max(2, bounds.width * 0.08),
      bounds.y + Math.max(2, bounds.height * 0.08)
    );

    stage = 'apply-full-resolution-manual-removal';
    const apply = page.getByRole('button', { name: 'Apply at full resolution' });
    await apply.waitFor({ state: 'visible', timeout: 15_000 });
    await apply.click();

    stage = 'wait-for-local-result';
    await page.getByRole('button', { name: /Download transparent PNG/ }).waitFor({
      state: 'visible',
      timeout: 30_000
    });
    return { name: 'PixelCutout manual colour removal with synthetic PNG', status: 'passed' };
  } catch {
    const alertMessage = await page.getByRole('alert').textContent().catch(() => '');
    const processingOverlayVisible = await page.locator('.processing-overlay').isVisible().catch(() => false);
    const resultPreviewVisible = await page.locator('#cutout-preview').isVisible().catch(() => false);
    return {
      name: 'PixelCutout manual colour removal with synthetic PNG',
      status: 'failed',
      failedStage: stage,
      alertMessage: alertMessage?.trim().slice(0, 180) || null,
      processingOverlayVisible,
      resultPreviewVisible
    };
  }
}

function isApprovedModelOrigin(origin) {
  return origin === 'https://huggingface.co' ||
    origin === 'https://hf.co' ||
    origin.endsWith('.huggingface.co') ||
    origin.endsWith('.hf.co');
}

function isApprovedRuntimeAssetRequest(request) {
  return request.origin === 'https://cdn.jsdelivr.net' &&
    request.pathname.startsWith('/npm/onnxruntime-web@');
}

async function runPixelCutoutAiScenario(page) {
  let stage = 'return-to-ai-mode';
  try {
    await page.getByRole('button', { name: /Back to AI removal/ }).click({ timeout: 15_000 });

    stage = 'start-ai-model-download-and-inference';
    await page.getByRole('button', { name: 'Remove background' }).click({ timeout: 15_000 });
    await page.locator('#cutout-preview').waitFor({ state: 'visible', timeout: 240_000 });
    await page.getByRole('button', { name: /Download transparent PNG/ }).waitFor({
      state: 'visible',
      timeout: 15_000
    });

    stage = 'verify-ai-result-image';
    const result = await page.locator('#cutout-preview').evaluate((image) => ({
      complete: image.complete,
      width: image.naturalWidth,
      height: image.naturalHeight
    }));
    if (!result.complete || result.width !== 64 || result.height !== 64) {
      throw new Error('AI result image dimensions do not match the synthetic source');
    }

    return {
      name: 'PixelCutout AI model download and inference with synthetic PNG',
      status: 'passed',
      resultImageVerified: true,
      resultWidth: result.width,
      resultHeight: result.height
    };
  } catch {
    const alertMessage = await page.getByRole('alert').textContent().catch(() => '');
    const processingOverlayVisible = await page.locator('.processing-overlay').isVisible().catch(() => false);
    return {
      name: 'PixelCutout AI model download and inference with synthetic PNG',
      status: 'failed',
      failedStage: stage,
      alertMessage: alertMessage?.trim().slice(0, 180) || null,
      processingOverlayVisible
    };
  }
}

async function runPixelForgeRecoveryScenario(page) {
  const recoveryControl = page.locator('button[aria-controls="local-data-panel"]');
  if (await recoveryControl.count() === 0) {
    return {
      name: 'PixelForge local autosave, reload and restore with synthetic document',
      status: 'skipped',
      skipReason: 'The live production deployment does not expose the recovery panel present in the current repository source.'
    };
  }
  let stage = 'create-new-document';
  try {
    await page.locator('#newBtn').click({ timeout: 15_000 });
    await page.locator('#newModal.open').waitFor({ state: 'visible', timeout: 5_000 });
    await page.locator('#newWidth').fill('64');
    await page.locator('#newHeight').fill('64');
    await page.locator('#newName').fill('Privacy audit fixture');
    await page.locator('#newBg').selectOption('transparent');
    await page.locator('#createDocBtn').click();

    stage = 'verify-created-synthetic-document';
    await page.waitForFunction(() => {
      const title = document.querySelector('#docTitle')?.textContent?.trim();
      const dimensions = document.querySelector('#docDimensions')?.textContent?.trim();
      const canvas = document.querySelector('#displayCanvas');
      return title === 'Privacy audit fixture' &&
        dimensions === '64 × 64 px' &&
        canvas?.width === 64 &&
        canvas?.height === 64;
    }, undefined, { timeout: 10_000 });

    stage = 'wait-for-fresh-local-autosave';
    await page.waitForFunction(() =>
      [...document.querySelectorAll('[role="status"]')]
        .some((status) => status.textContent?.includes('Unsaved changes'))
    , undefined, { timeout: 10_000 });
    await page.waitForFunction(() =>
      [...document.querySelectorAll('[role="status"]')]
        .some((status) => status.textContent?.includes('Saved locally'))
    , undefined, { timeout: 15_000 });

    stage = 'verify-local-recovery-inventory';
    await page.locator('button[aria-controls="local-data-panel"]').click();
    const panel = page.locator('#local-data-panel');
    await panel.waitFor({ state: 'visible', timeout: 10_000 });
    const latestAutosave = panel.locator('dd').first();
    await latestAutosave.waitFor({ state: 'visible' });
    await page.waitForFunction(() => {
      const value = document.querySelector('#local-data-panel dd')?.textContent?.trim();
      return Boolean(value && value !== 'None found');
    }, undefined, { timeout: 10_000 });
    const savedAt = (await latestAutosave.textContent())?.trim() ?? '';
    if (!savedAt || savedAt === 'None found') throw new Error('No autosave record found');

    stage = 'reload-clean-page-with-saved-storage';
    await page.reload({ waitUntil: 'domcontentloaded', timeout: 60_000 });

    stage = 'verify-recovery-prompt';
    await page.locator('#recovery-title').waitFor({ state: 'visible', timeout: 15_000 });

    stage = 'restore-local-project';
    await page.getByRole('button', { name: 'Restore project' }).click();
    await page.waitForFunction(() => {
      const title = document.querySelector('#docTitle')?.textContent?.trim();
      const dimensions = document.querySelector('#docDimensions')?.textContent?.trim();
      return title === 'Privacy audit fixture' && dimensions === '64 × 64 px';
    }, undefined, { timeout: 15_000 });

    return {
      name: 'PixelForge local autosave, reload and restore with synthetic document',
      status: 'passed',
      savedAtObserved: true,
      recoveryPromptObserved: true,
      restoredDocumentVerified: true
    };
  } catch {
    const recoveryPromptVisible = await page.locator('#recovery-title').isVisible().catch(() => false);
    const panelVisible = await page.locator('#local-data-panel').isVisible().catch(() => false);
    const manageButton = page.locator('button[aria-controls="local-data-panel"]');
    const manageButtonCount = await manageButton.count().catch(() => 0);
    const manageButtonExpanded = await manageButton.getAttribute('aria-expanded').catch(() => null);
    const statusTexts = (await page.locator('[role="status"]').allTextContents().catch(() => []))
      .map((value) => value.trim()).filter(Boolean).slice(0, 4);
    const restoredTitle = await page.locator('#docTitle').textContent().catch(() => '');
    const restoredDimensions = await page.locator('#docDimensions').textContent().catch(() => '');
    return {
      name: 'PixelForge local autosave, reload and restore with synthetic document',
      status: 'failed',
      failedStage: stage,
      recoveryPromptVisible,
      panelVisible,
      manageButtonCount,
      manageButtonExpanded,
      statusTexts,
      restoredTitleText: restoredTitle?.trim() ?? null,
      restoredDimensionsText: restoredDimensions?.trim() ?? null,
      restoredTitle: restoredTitle?.trim() === 'Privacy audit fixture',
      restoredDimensions: restoredDimensions?.trim() === '64 × 64 px'
    };
  }
}

async function runPixelForgeRecoveryClearScenario(page) {
  let stage = 'open-local-recovery-panel';
  try {
    const panel = page.locator('#local-data-panel');
    if (!(await panel.isVisible().catch(() => false))) {
      await page.locator('button[aria-controls="local-data-panel"]').click();
      await panel.waitFor({ state: 'visible', timeout: 10_000 });
    }

    stage = 'verify-recovery-exists-before-clear';
    await page.waitForFunction(() => {
      const values = document.querySelectorAll('#local-data-panel dd');
      return values.length >= 2 && (
        values[0].textContent?.trim() !== 'None found' ||
        Number(values[1].textContent?.trim()) > 0
      );
    }, undefined, { timeout: 10_000 });
    const recoveryBefore = await panel.locator('dd').allTextContents();
    const cacheNamesBefore = await page.evaluate(async () => (await caches.keys()).sort());

    stage = 'confirm-clear-saved-recovery';
    let confirmationSeen = false;
    page.once('dialog', async (dialog) => {
      confirmationSeen = true;
      await dialog.accept();
    });
    await page.getByRole('button', { name: 'Clear saved recovery' }).click({ timeout: 10_000 });
    if (!confirmationSeen) throw new Error('Clear recovery did not request explicit confirmation');

    stage = 'verify-recovery-inventory-empty';
    await page.getByText('Saved autosave and recovery copies were removed. The open canvas and offline app files were not changed.', { exact: true })
      .waitFor({ state: 'visible', timeout: 15_000 });
    await page.waitForFunction(() => {
      const values = document.querySelectorAll('#local-data-panel dd');
      return values.length >= 2 &&
        values[0].textContent?.trim() === 'None found' &&
        values[1].textContent?.trim() === '0';
    }, undefined, { timeout: 10_000 });

    stage = 'verify-open-canvas-preserved';
    const openCanvas = await page.evaluate(() => ({
      title: document.querySelector('#docTitle')?.textContent?.trim() ?? null,
      dimensions: document.querySelector('#docDimensions')?.textContent?.trim() ?? null,
      canvasWidth: document.querySelector('#displayCanvas')?.width ?? null,
      canvasHeight: document.querySelector('#displayCanvas')?.height ?? null
    }));
    if (
      openCanvas.title !== 'Privacy audit fixture' ||
      openCanvas.dimensions !== '64 × 64 px' ||
      openCanvas.canvasWidth !== 64 ||
      openCanvas.canvasHeight !== 64
    ) throw new Error('The current synthetic canvas did not remain open after recovery deletion');

    stage = 'verify-offline-cache-preserved';
    const cacheNamesAfter = await page.evaluate(async () => (await caches.keys()).sort());
    if (JSON.stringify(cacheNamesAfter) !== JSON.stringify(cacheNamesBefore)) {
      throw new Error('Offline app cache names changed during recovery deletion');
    }

    await panel.getByRole('button', { name: 'Close' }).click();
    await panel.waitFor({ state: 'hidden', timeout: 5_000 });

    return {
      name: 'PixelForge explicit recovery deletion preserves the open canvas and offline cache',
      status: 'passed',
      explicitConfirmationObserved: confirmationSeen,
      recoveryEntriesBefore: {
        latestAutosavePresent: recoveryBefore[0]?.trim() !== 'None found',
        recoveryCopyCount: Number(recoveryBefore[1]?.trim() ?? 0)
      },
      recoveryEntriesCleared: true,
      openCanvasPreserved: true,
      offlineCachePreserved: true,
      cacheNamesBefore,
      cacheNamesAfter
    };
  } catch {
    return {
      name: 'PixelForge explicit recovery deletion preserves the open canvas and offline cache',
      status: 'failed',
      failedStage: stage
    };
  }
}

async function runPixelForgeExportScenario(page) {
  let stage = 'export-synthetic-png';
  try {
    await page.locator('#exportBtn').click();
    await page.locator('#exportModal.open').waitFor({ state: 'visible', timeout: 5_000 });
    await page.locator('#exportFormat').selectOption('png');
    const pngDownloadPromise = page.waitForEvent('download', { timeout: 15_000 });
    await page.locator('#downloadExport').click();
    const pngDownload = await pngDownloadPromise;
    const pngPath = await pngDownload.path();
    if (!pngPath) throw new Error('PNG download did not produce a file');
    const png = await readFile(pngPath);
    const pngSignature = '89504e470d0a1a0a';
    if (png.subarray(0, 8).toString('hex') !== pngSignature) throw new Error('Export is not a PNG file');
    const pngWidth = png.readUInt32BE(16);
    const pngHeight = png.readUInt32BE(20);
    if (pngWidth !== 64 || pngHeight !== 64) throw new Error('PNG dimensions do not match the synthetic document');

    stage = 'export-editable-project';
    await page.getByRole('button', { name: /^File/ }).click();
    const projectDownloadPromise = page.waitForEvent('download', { timeout: 15_000 });
    await page.locator('[data-action="projectSave"]').click();
    const projectDownload = await projectDownloadPromise;
    const projectPath = await projectDownload.path();
    if (!projectPath) throw new Error('Editable project download did not produce a file');
    const project = JSON.parse(await readFile(projectPath, 'utf8'));
    if (
      project.format !== 'PixelForgeProject' ||
      project.w !== 64 ||
      project.h !== 64 ||
      !Array.isArray(project.layers) ||
      project.layers.length === 0
    ) throw new Error('Editable project metadata does not match the synthetic document');

    return {
      name: 'PixelForge PNG and editable-project export with synthetic document',
      status: 'passed',
      pngExportVerified: true,
      pngWidth,
      pngHeight,
      pngBytes: png.byteLength,
      projectExportVerified: true,
      projectWidth: project.w,
      projectHeight: project.h,
      projectLayerCount: project.layers.length,
      projectBytes: (await readFile(projectPath)).byteLength
    };
  } catch {
    return {
      name: 'PixelForge PNG and editable-project export with synthetic document',
      status: 'failed',
      failedStage: stage
    };
  }
}

async function runMeshSpacePersonalModelScenario(page) {
  let stage = 'open-personal-model-library';
  try {
    await page.getByRole('button', { name: 'Import a model' }).click({ timeout: 15_000 });
    await page.getByRole('button', { name: 'My models', exact: true }).click({ timeout: 15_000 });

    stage = 'import-generated-private-glb';
    const fileName = 'homepage-runtime-audit-triangle.glb';
    await page.locator('input[type="file"]').setInputFiles({
      name: fileName,
      mimeType: 'model/gltf-binary',
      buffer: createSyntheticTriangleGlbFixture()
    });
    await page.getByText('Saved to this device. Your model is not uploaded.', { exact: true })
      .waitFor({ state: 'visible', timeout: 30_000 });
    await page.getByTestId('active-model-name').waitFor({ state: 'visible', timeout: 15_000 });

    stage = 'reopen-from-device-local-library';
    const savedModel = page.getByRole('button', { name: 'Open ' + fileName, exact: true });
    await savedModel.waitFor({ state: 'visible', timeout: 15_000 });
    await savedModel.click();
    await page.getByText('Opened from your device-local library.', { exact: true })
      .waitFor({ state: 'visible', timeout: 15_000 });

    stage = 'reopen-from-library-while-offline';
    await page.context().setOffline(true);
    await savedModel.click();
    await page.getByText('Opened from your device-local library.', { exact: true })
      .waitFor({ state: 'visible', timeout: 15_000 });
    await page.context().setOffline(false);

    stage = 'export-rendered-viewport-as-png';
    const downloadPromise = page.waitForEvent('download', { timeout: 15_000 });
    await page.getByRole('button', { name: 'Export image', exact: true }).click({ timeout: 15_000 });
    const download = await downloadPromise;
    const downloadPath = await download.path();
    if (!downloadPath || !download.suggestedFilename().endsWith('.png')) {
      throw new Error('The viewport export did not produce a PNG download');
    }
    const png = await readFile(downloadPath);
    const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    if (png.length < 100 || !png.subarray(0, 8).equals(pngSignature)) {
      throw new Error('The viewport export did not contain a valid PNG signature');
    }
    await page.getByText('Viewport snapshot saved as a PNG.', { exact: true })
      .waitFor({ state: 'visible', timeout: 10_000 });

    stage = 'remove-private-model';
    await page.getByRole('button', { name: 'Remove ' + fileName + ' from library', exact: true }).click();
    await page.getByText('Removed from this device.', { exact: true })
      .waitFor({ state: 'visible', timeout: 15_000 });
    await page.getByText('No saved models yet. Import a GLB, GLTF, OBJ or STL file to add one.', { exact: true })
      .waitFor({ state: 'visible', timeout: 15_000 });

    return {
      name: 'MeshSpace generated private GLB import, online/offline library reopen, viewport PNG export and removal',
      status: 'passed',
      generatedGlbVerified: true,
      savedToLocalLibrary: true,
      reopenedFromLocalLibrary: true,
      offlineLibraryReopenVerified: true,
      viewportPngVerified: true,
      downloadedPngBytes: png.length,
      removedFromLocalLibrary: true
    };
  } catch {
    await page.context().setOffline(false).catch(() => {});
    return {
      name: 'MeshSpace generated private GLB import, online/offline library reopen, viewport PNG export and removal',
      status: 'failed',
      failedStage: stage
    };
  }
}

async function runSalaryCalculatorScenario(page) {
  let stage = 'enter-synthetic-arithmetic-values';
  try {
    await page.locator('#basic-pay').fill('56000');
    await page.locator('#allowances').fill('12000');
    await page.locator('#deductions').fill('8000');

    stage = 'verify-live-arithmetic-result';
    await page.waitForFunction(() =>
      document.querySelector('.net-amount')?.textContent?.includes('60,000')
    , undefined, { timeout: 10_000 });

    stage = 'clear-synthetic-values';
    await page.getByRole('button', { name: 'Clear amounts' }).click();
    await page.waitForFunction(() =>
      document.querySelector('.net-amount')?.textContent?.includes('0.00')
    , undefined, { timeout: 10_000 });

    const inputValuesCleared = await Promise.all([
      page.locator('#basic-pay').inputValue(),
      page.locator('#allowances').inputValue(),
      page.locator('#deductions').inputValue()
    ]);

    return {
      name: 'Salary Calculator synthetic arithmetic and clear workflow',
      status: 'passed',
      expectedNetAmountVerified: true,
      inputsCleared: inputValuesCleared.every((value) => value === '0' || value === '')
    };
  } catch {
    return {
      name: 'Salary Calculator synthetic arithmetic and clear workflow',
      status: 'failed',
      failedStage: stage
    };
  }
}

async function runPdfUtilsTextExportScenario(page) {
  let stage = 'open-pdf-text-export-tool';
  try {
    await page.getByRole('button', { name: 'Open PDF text export tool — Open tool' }).click({ timeout: 15_000 });

    stage = 'select-generated-synthetic-pdf';
    await page.locator('#pdf-text-export-input').setInputFiles({
      name: 'pdf-utils-runtime-audit.pdf',
      mimeType: 'application/pdf',
      buffer: createSyntheticTextPdfFixture()
    });
    await page.getByText('PDF selected. Extract all pages to create a text export.', { exact: true })
      .waitFor({ state: 'visible', timeout: 15_000 });

    stage = 'extract-text-locally';
    await page.getByRole('button', { name: 'Extract text', exact: true }).click();
    const preview = page.locator('pre');
    await preview.waitFor({ state: 'visible', timeout: 30_000 });
    const previewText = await preview.textContent();
    if (!previewText?.includes('PDF Utils local runtime audit fixture')) {
      throw new Error('The extracted text preview did not contain the synthetic fixture marker');
    }

    stage = 'verify-downloaded-text-export';
    const downloadPromise = page.waitForEvent('download', { timeout: 15_000 });
    await page.getByRole('button', { name: 'Download TXT', exact: true }).click();
    const download = await downloadPromise;
    const downloadPath = await download.path();
    if (!downloadPath || !download.suggestedFilename().endsWith('.txt')) {
      throw new Error('The TXT export did not produce the expected local download');
    }
    const exportedText = await readFile(downloadPath, 'utf8');
    if (!exportedText.includes('PDF Utils local runtime audit fixture')) {
      throw new Error('The downloaded TXT file did not contain the synthetic fixture marker');
    }

    return {
      name: 'PDF Utils local text extraction and TXT export with a generated one-page PDF',
      status: 'passed',
      syntheticPdfVerified: true,
      extractedTextVerified: true,
      downloadedTextVerified: true,
      downloadedExtension: '.txt',
      downloadedBytes: Buffer.byteLength(exportedText, 'utf8')
    };
  } catch {
    return {
      name: 'PDF Utils local text extraction and TXT export with a generated one-page PDF',
      status: 'failed',
      failedStage: stage
    };
  }
}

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
  const consoleErrors = [];
  const pageErrors = [];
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

  page.on('pageerror', (error) => {
    pageErrorCount += 1;
    if (pageErrors.length < 10) pageErrors.push(sanitizeDiagnosticText(error?.message ?? error));
  });
  page.on('console', (message) => {
    if (message.type() === 'error') {
      consoleErrorCount += 1;
      if (consoleErrors.length < 10) {
        const location = message.location();
        let source = null;
        if (location?.url) {
          try { source = sanitizeRequestUrl(location.url); } catch {}
        }
        consoleErrors.push({
          message: sanitizeDiagnosticText(message.text()),
          source,
          lineNumber: Number.isInteger(location?.lineNumber) ? location.lineNumber : null,
          columnNumber: Number.isInteger(location?.columnNumber) ? location.columnNumber : null
        });
      }
    }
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

  const initialLoadRequestCount = requests.length;
  const interactionScenarios = [];
  if (target.name === 'PixelForge Studio' && navigationStatus === 200) {
    const scenarioStart = requests.length;
    const scenario = await runPixelForgeRecoveryScenario(page);
    const scenarioRequests = requests.slice(scenarioStart);
    scenario.requestCount = scenarioRequests.length;
    scenario.thirdPartyRequestCount = scenarioRequests.filter((request) => request.origin !== target.expectedOrigin).length;
    scenario.requestsWithBodies = scenarioRequests.filter((request) => request.hasBody).length;
    scenario.privacySignalsClear = scenario.thirdPartyRequestCount === 0 && scenario.requestsWithBodies === 0;
    interactionScenarios.push(scenario);
    if (scenario.status === 'passed') {
      const clearStart = requests.length;
      const clearScenario = await runPixelForgeRecoveryClearScenario(page);
      const clearRequests = requests.slice(clearStart);
      clearScenario.requestCount = clearRequests.length;
      clearScenario.thirdPartyRequestCount = clearRequests.filter((request) => request.origin !== target.expectedOrigin).length;
      clearScenario.requestsWithBodies = clearRequests.filter((request) => request.hasBody).length;
      clearScenario.privacySignalsClear = clearScenario.thirdPartyRequestCount === 0 && clearScenario.requestsWithBodies === 0;
      interactionScenarios.push(clearScenario);

      const exportStart = requests.length;
      const exportScenario = await runPixelForgeExportScenario(page);
      const exportRequests = requests.slice(exportStart);
      exportScenario.requestCount = exportRequests.length;
      exportScenario.thirdPartyRequestCount = exportRequests.filter((request) => request.origin !== target.expectedOrigin).length;
      exportScenario.requestsWithBodies = exportRequests.filter((request) => request.hasBody).length;
      exportScenario.privacySignalsClear = exportScenario.thirdPartyRequestCount === 0 && exportScenario.requestsWithBodies === 0;
      interactionScenarios.push(exportScenario);
    } else {
      interactionScenarios.push({
        name: 'PixelForge PNG and editable-project export with synthetic document',
        status: 'skipped',
        skipReason: 'Local recovery did not pass, so the export fixture was not considered trustworthy.'
      });
      interactionScenarios.push({
        name: 'PixelForge explicit recovery deletion preserves the open canvas and offline cache',
        status: 'skipped',
        skipReason: 'Local recovery did not pass, so a saved-recovery deletion fixture was not available.'
      });
    }
  }
  if (target.name === 'PixelCutout' && navigationStatus === 200) {
    const scenarioStart = requests.length;
    const scenario = await runPixelCutoutManualScenario(page);
    const scenarioRequests = requests.slice(scenarioStart);
    scenario.requestCount = scenarioRequests.length;
    scenario.thirdPartyRequestCount = scenarioRequests.filter((request) => request.origin !== target.expectedOrigin).length;
    scenario.requestsWithBodies = scenarioRequests.filter((request) => request.hasBody).length;
    scenario.privacySignalsClear = scenario.thirdPartyRequestCount === 0 && scenario.requestsWithBodies === 0;
    interactionScenarios.push(scenario);
    if (scenario.status === 'passed') {
      const aiStart = requests.length;
      const aiScenario = await runPixelCutoutAiScenario(page);
      const aiRequests = requests.slice(aiStart);
      const thirdPartyRequests = aiRequests.filter((request) => request.origin !== target.expectedOrigin);
      const approvedModelRequests = thirdPartyRequests.filter((request) => isApprovedModelOrigin(request.origin));
      const approvedRuntimeRequests = thirdPartyRequests.filter(isApprovedRuntimeAssetRequest);
      const approvedAiAssetRequests = [...approvedModelRequests, ...approvedRuntimeRequests];
      const unexpectedThirdPartyRequests = thirdPartyRequests.filter((request) =>
        !isApprovedModelOrigin(request.origin) && !isApprovedRuntimeAssetRequest(request)
      );
      const initialModelRequests = requests.slice(0, initialLoadRequestCount)
        .filter((request) => isApprovedModelOrigin(request.origin));
      aiScenario.requestCount = aiRequests.length;
      aiScenario.thirdPartyRequestCount = thirdPartyRequests.length;
      aiScenario.modelAssetRequestCount = approvedModelRequests.length;
      aiScenario.modelAssetOrigins = [...new Set(approvedModelRequests.map((request) => request.origin))].sort();
      aiScenario.runtimeAssetRequestCount = approvedRuntimeRequests.length;
      aiScenario.runtimeAssetOrigins = [...new Set(approvedRuntimeRequests.map((request) => request.origin))].sort();
      aiScenario.approvedAiAssetRequestCount = approvedAiAssetRequests.length;
      aiScenario.unexpectedThirdPartyRequestCount = unexpectedThirdPartyRequests.length;
      aiScenario.lazyModelLoadVerified = initialModelRequests.length === 0;
      aiScenario.requestsWithBodies = aiRequests.filter((request) => request.hasBody).length;
      aiScenario.privacySignalsClear = approvedModelRequests.length > 0 &&
        unexpectedThirdPartyRequests.length === 0 &&
        initialModelRequests.length === 0 &&
        aiScenario.requestsWithBodies === 0;
      interactionScenarios.push(aiScenario);
    } else {
      interactionScenarios.push({
        name: 'PixelCutout AI model download and inference with synthetic PNG',
        status: 'skipped',
        skipReason: 'The manual-mode fixture did not pass, so the AI scenario was not considered trustworthy.'
      });
    }
  }

  if (target.name === 'MeshSpace' && navigationStatus === 200) {
    const scenarioStart = requests.length;
    const scenario = await runMeshSpacePersonalModelScenario(page);
    const scenarioRequests = requests.slice(scenarioStart);
    const thirdPartyRequests = scenarioRequests.filter((request) => request.origin !== target.expectedOrigin);
    const mutatingRequests = scenarioRequests.filter((request) => ['POST', 'PUT', 'PATCH'].includes(request.method));
    scenario.requestCount = scenarioRequests.length;
    scenario.thirdPartyRequestCount = thirdPartyRequests.length;
    scenario.thirdPartyOrigins = [...new Set(thirdPartyRequests.map((request) => request.origin))].sort();
    scenario.requestsWithBodies = scenarioRequests.filter((request) => request.hasBody).length;
    scenario.mutatingRequestCount = mutatingRequests.length;
    scenario.privacySignalsClear = scenario.thirdPartyRequestCount === 0 &&
      scenario.requestsWithBodies === 0 &&
      scenario.mutatingRequestCount === 0;
    interactionScenarios.push(scenario);
  }

  if (target.name === 'PDF Utils' && navigationStatus === 200) {
    const scenarioStart = requests.length;
    const scenario = await runPdfUtilsTextExportScenario(page);
    const scenarioRequests = requests.slice(scenarioStart);
    const thirdPartyRequests = scenarioRequests.filter((request) => request.origin !== target.expectedOrigin);
    scenario.requestCount = scenarioRequests.length;
    scenario.thirdPartyRequestCount = thirdPartyRequests.length;
    scenario.thirdPartyOrigins = [...new Set(thirdPartyRequests.map((request) => request.origin))].sort();
    scenario.requestsWithBodies = scenarioRequests.filter((request) => request.hasBody).length;
    scenario.privacySignalsClear = scenario.thirdPartyRequestCount === 0 && scenario.requestsWithBodies === 0;
    interactionScenarios.push(scenario);
  }

  if (target.name === 'Sikkim Government Salary Calculator' && navigationStatus === 200) {
    const scenarioStart = requests.length;
    const scenario = await runSalaryCalculatorScenario(page);
    const scenarioRequests = requests.slice(scenarioStart);
    scenario.requestCount = scenarioRequests.length;
    scenario.thirdPartyRequestCount = scenarioRequests.filter((request) => request.origin !== target.expectedOrigin).length;
    scenario.requestsWithBodies = scenarioRequests.filter((request) => request.hasBody).length;
    scenario.privacySignalsClear = scenario.thirdPartyRequestCount === 0 && scenario.requestsWithBodies === 0;
    interactionScenarios.push(scenario);
  }

  const routeObservations = [];
  for (const routePath of target.additionalRoutes ?? []) {
    const routeUrl = new URL(routePath, target.url).toString();
    const requestStart = requests.length;
    let routeStatus = null;
    let routeError = null;
    try {
      const response = await page.goto(routeUrl, {
        waitUntil: 'domcontentloaded',
        timeout: 30_000
      });
      routeStatus = response?.status() ?? null;
    } catch (error) {
      routeError = error?.name ?? 'NavigationError';
    }
    await page.waitForTimeout(1_000).catch(() => {});
    const routeRequests = requests.slice(requestStart);
    routeObservations.push({
      path: sanitizeRequestUrl(routeUrl).pathname,
      status: routeStatus,
      navigationError: routeError,
      requestCount: routeRequests.length,
      thirdPartyRequestCount: routeRequests.filter((request) => request.origin !== target.expectedOrigin).length,
      requestsWithBodies: routeRequests.filter((request) => request.hasBody).length
    });
  }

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
    sourceRepository: target.repository,
    sourceRevision: target.sourceRevision?.sha ?? null,
    sourceRevisionLookupStatus: target.sourceRevision?.status ?? 'not_attempted',
    sourceRevisionObservedAt: target.sourceRevision?.observedAt ?? null,
    requestedUrl: sanitizeRequestUrl(target.url),
    expectedOrigin: target.expectedOrigin,
    finalOrigin,
    navigationStatus,
    navigationError,
    pageErrorCount,
    consoleErrorCount,
    consoleErrors,
    pageErrors,
    initialLoadRequestCount,
    requestCount: requests.length,
    interactionScenarios,
    routeObservations,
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
      const sourceRevision = await lookupRepositoryHead(target.repository);
      results.push(await inspectTarget(browser, { ...target, sourceRevision }));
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
    if (result.sourceRepository) {
      lines.push('Source repository: https://github.com/' + result.sourceRepository);
      lines.push('Observed default-branch HEAD: ' + (result.sourceRevision ?? 'unavailable') +
        ' (' + (result.sourceRevisionLookupStatus ?? 'not_attempted') + '; ' +
        (result.sourceRevisionObservedAt ?? 'timestamp unavailable') + ')');
      lines.push('This source SHA is context only; the live deployment revision is not independently attested.', '');
    }
    if (result.interactionScenarios.length) {
      lines.push('**Interactive scenarios:**', '');
      for (const scenario of result.interactionScenarios) {
        lines.push('- ' + scenario.name + ': ' + scenario.status +
          (scenario.failedStage ? ' at ' + scenario.failedStage : '') +
          (scenario.alertMessage ? ' — ' + scenario.alertMessage : '') +
          (scenario.requestCount !== undefined ? ' (' + scenario.requestCount + ' requests; ' +
            scenario.thirdPartyRequestCount + ' third-party; ' + scenario.requestsWithBodies + ' with bodies)' : '') +
          (scenario.privacySignalsClear === false ? ' — privacy signal requires review' : ''));
      }
      lines.push('');
    }
    if (result.consoleErrors?.length || result.pageErrors?.length) {
      lines.push('**Sanitized browser diagnostics (message capped at 500 characters; source query values removed):**', '');
      for (const diagnostic of result.consoleErrors ?? []) {
        lines.push('- Console error: ' + diagnostic.message +
          (diagnostic.source ? ' (' + diagnostic.source.origin + diagnostic.source.pathname +
            (diagnostic.lineNumber !== null ? ':' + diagnostic.lineNumber : '') + ')' : ''));
      }
      for (const diagnostic of result.pageErrors ?? []) {
        lines.push('- Uncaught page error: ' + diagnostic);
      }
      lines.push('');
    }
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
  const failedScenarios = results.flatMap((result) => result.interactionScenarios)
    .filter((scenario) => scenario.status === 'failed' || scenario.privacySignalsClear === false);
  process.stdout.write('Runtime audit wrote ' + jsonPath + ' and ' + markdownPath + '\n');
  process.stdout.write(results.map((result) =>
    result.name + ': HTTP ' + (result.navigationStatus ?? result.navigationError) +
    ', ' + result.requestCount + ' requests, ' + result.thirdPartyRequestCount + ' third-party'
  ).join('\n') + '\n');

  if (failedNavigations.length || failedScenarios.length) process.exitCode = 1;
}

main().catch((error) => {
  process.stderr.write((error?.stack ?? String(error)) + '\n');
  process.exitCode = 1;
});
