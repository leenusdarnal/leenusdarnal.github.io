import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const baseUrl = (process.env.SITE_URL || 'https://leenusdarnal.github.io/').replace(/\/$/, '') + '/';
const outputDir = 'artifacts/responsive';
const projectCatalogueSource = await readFile(new URL('../src/lib/projects.ts', import.meta.url), 'utf8');
const projectSlugs = [...projectCatalogueSource.matchAll(/^\s+slug: '([^']+)'/gm)].map(([, slug]) => slug);
const projectPreviewAssets = [...projectCatalogueSource.matchAll(/previewImage: '\/images\/project-previews\/([^']+\.jpg)'/gm)].map(([, filename]) => filename);
assert.ok(projectSlugs.length > 0, 'Project catalogue must contain at least one project slug');
assert.equal(projectPreviewAssets.length, projectSlugs.length, 'Every project must have one original preview fallback asset');
const themes = ['dark', 'light'];
const viewports = [
  { name: 'phone-320', width: 320, height: 800, mobile: true },
  { name: 'phone-360', width: 360, height: 800, mobile: true },
  { name: 'phone-390', width: 390, height: 844, mobile: true },
  { name: 'tablet-768', width: 768, height: 1024, mobile: true },
  { name: 'small-desktop-1024', width: 1024, height: 900, mobile: false },
  { name: 'desktop-1440', width: 1440, height: 1000, mobile: false }
];

const report = {
  site: baseUrl,
  testedAt: new Date().toISOString(),
  viewports: [],
  caseStudy: null
};
const browserErrors = [];
let browser;

async function inspectOverflow(page) {
  return page.evaluate(() => {
    const root = document.documentElement;
    const body = document.body;
    const offenders = [...document.querySelectorAll('body *')]
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        return rect.width > 0 &&
          rect.height > 0 &&
          style.position !== 'fixed' &&
          rect.right > root.clientWidth + 1 &&
          rect.left >= -1;
      })
      .slice(0, 12)
      .map((element) => ({
        tag: element.tagName.toLowerCase(),
        id: element.id || null,
        className: typeof element.className === 'string' ? element.className.slice(0, 120) : null,
        right: Math.round(element.getBoundingClientRect().right)
      }));

    return {
      viewportWidth: window.innerWidth,
      overflowReferenceWidth: root.clientWidth,
      visualViewportWidth: window.visualViewport?.width ?? null,
      documentClientWidth: root.clientWidth,
      screenWidth: window.screen.width,
      devicePixelRatio: window.devicePixelRatio,
      viewportMeta: document.querySelector('meta[name="viewport"]')?.content ?? null,
      documentWidth: root.scrollWidth,
      bodyWidth: body.scrollWidth,
      hasHorizontalOverflow: root.scrollWidth > root.clientWidth + 1,
      offenders
    };
  });
}

async function checkViewport(browser, viewport, theme) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    isMobile: viewport.mobile,
    hasTouch: viewport.mobile,
    deviceScaleFactor: viewport.mobile ? 2 : 1,
    serviceWorkers: 'allow'
  });
  await context.addInitScript((value) => {
    try {
      if (!localStorage.getItem('site-theme')) localStorage.setItem('site-theme', value);
    } catch {}
  }, theme);
  const page = await context.newPage();
  // Apply the profile at page level as well as context level. This keeps the
  // intended CSS viewport explicit across Chromium mobile-emulation changes.
  await page.setViewportSize({ width: viewport.width, height: viewport.height });
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  try {
    const response = await page.goto(baseUrl, { waitUntil: 'domcontentloaded', timeout: 60_000 });
    assert.ok(response, viewport.name + ': homepage did not return a response');
    assert.ok(response.status() < 400, viewport.name + ': homepage returned HTTP ' + response.status());
    await page.locator('#work').waitFor({ state: 'attached', timeout: 20_000 });

    // Secondary sections are intentionally collapsed on first load. Open only
    // the disclosures needed for content checks, then restore the quiet default
    // state before capturing screenshots or testing navigation.
    const faqDisclosure = page.locator('#faq details.quiet-disclosure > summary');
    const updatesDisclosure = page.locator('#updates details.quiet-disclosure > summary');
    const spaceDisclosure = page.locator('#space details.quiet-disclosure > summary');
    const aboutDisclosure = page.locator('#about details.quiet-disclosure > summary');
    await faqDisclosure.click();
    await page.getByRole('heading', { name: 'Before you get started.' }).waitFor({ state: 'visible' });
    await updatesDisclosure.click();
    await page.getByRole('heading', { name: 'Recent improvements.' }).waitFor({ state: 'visible' });
    await spaceDisclosure.click();
    await page.locator('.terminal-body pre code').waitFor({ state: 'visible' });
    await aboutDisclosure.click();
    await page.getByRole('heading', { name: /Curious by nature/ }).waitFor({ state: 'visible' });
    await page.evaluate(() => document.fonts?.ready);

    // Screenshots can come from a phone browser with "Desktop site" enabled.
    // Assert the layout against the actual CSS viewport, not the device frame.
    const layoutTracks = await page.evaluate(() => {
      const columns = (selector) => {
        const element = document.querySelector(selector);
        if (!element) return null;
        return getComputedStyle(element).gridTemplateColumns.trim().split(/\s+/).filter(Boolean).length;
      };
      return {
        cssViewportWidth: window.innerWidth,
        visualViewportWidth: window.visualViewport?.width ?? null,
        projectColumns: columns('#work .project-list'),
        changelogColumns: columns('#updates .updates-list > .update-row'),
        personalSpaceColumns: columns('#space .terminal-layout'),
        aboutColumns: columns('#about .quiet-disclosure-content > .grid')
      };
    });
    assert.equal(layoutTracks.cssViewportWidth, viewport.width, viewport.name + ': browser CSS viewport must match the configured profile');
    if (viewport.width <= 720) {
      assert.equal(layoutTracks.projectColumns, 1, viewport.name + ': project gallery must use one column in a true phone-width CSS viewport');
      assert.equal(layoutTracks.changelogColumns, 1, viewport.name + ': changelog entries must stack in a true phone-width CSS viewport');
      assert.equal(layoutTracks.personalSpaceColumns, 1, viewport.name + ': personal-space preview must stack in a true phone-width CSS viewport');
    }
    if (viewport.width < 768) {
      assert.equal(layoutTracks.aboutColumns, 1, viewport.name + ': About content must stack below the medium breakpoint');
    }
    report.viewports.push({ ...viewport, responsiveLayoutTracks: layoutTracks });

    // The playground editor and preview intentionally split only at Tailwind's
    // large-screen breakpoint. Verify the CSS result instead of judging a
    // physical-phone screenshot that may have Desktop site mode enabled.
    const configuratorToggle = page.locator('#space button[aria-controls="personal-space-configurator"]');
    await configuratorToggle.click();
    const configuratorSummary = page.locator('#personal-space-configurator .configurator > details > summary');
    await configuratorSummary.waitFor({ state: 'visible' });
    await configuratorSummary.click();
    const configuratorGrid = page.locator('#personal-space-configurator .configurator > details > div.grid');
    const configuratorColumns = await configuratorGrid.evaluate((element) =>
      getComputedStyle(element).gridTemplateColumns.trim().split(/\s+/).filter(Boolean).length
    );
    assert.equal(
      configuratorColumns,
      viewport.width >= 1024 ? 2 : 1,
      viewport.name + ': configuration editor and preview should only split at the large-screen breakpoint'
    );
    await configuratorSummary.click();
    await configuratorToggle.click();

    // Developer tools remain opt-in. When opened, diagnostics switch to one
    // column at narrow CSS widths and retain two columns only on wider layouts.
    const developerToolsToggle = page.locator('.lab-controls button[aria-controls="developer-tools-panel"]');
    assert.equal(await developerToolsToggle.getAttribute('aria-expanded'), 'false', viewport.name + ': developer tools must start collapsed');
    assert.equal(await page.locator('#developer-tools-panel .diagnostic-grid').count(), 0, viewport.name + ': diagnostics must not mount before the visitor opens developer tools');
    await developerToolsToggle.click();
    const diagnosticGrid = page.locator('#developer-tools-panel .diagnostic-grid').first();
    await diagnosticGrid.waitFor({ state: 'visible' });
    const diagnosticColumns = await diagnosticGrid.evaluate((element) =>
      getComputedStyle(element).gridTemplateColumns.trim().split(/\s+/).filter(Boolean).length
    );
    assert.equal(
      diagnosticColumns,
      viewport.width <= 560 ? 1 : 2,
      viewport.name + ': developer diagnostics columns must follow the actual CSS viewport'
    );
    await developerToolsToggle.click();
    assert.equal(await developerToolsToggle.getAttribute('aria-expanded'), 'false', viewport.name + ': developer tools should close after inspection');

    const layoutAfterOptionalTools = await inspectOverflow(page);
    assert.equal(
      layoutAfterOptionalTools.hasHorizontalOverflow,
      false,
      viewport.name + ': optional workspace or developer tools introduced horizontal overflow: ' + JSON.stringify(layoutAfterOptionalTools)
    );

    const imageAudit = await page.evaluate(async () => {
      const externalImages = [...document.images]
        .map((image) => image.currentSrc || image.src)
        .filter((src) => src && new URL(src, location.href).origin !== location.origin);
      const externalResources = performance.getEntriesByType('resource')
        .map((entry) => entry.name)
        .filter((url) => {
          try { return new URL(url, location.href).origin !== location.origin; }
          catch { return false; }
        });
      const previewElements = [...document.querySelectorAll('[data-project-card] picture > img')];
      const projectPreviews = await Promise.all(previewElements.map(async (image) => {
        image.loading = 'eager';
        let decodeError = null;
        try {
          await image.decode();
        } catch (error) {
          decodeError = error instanceof Error ? error.message : String(error);
        }

        const currentSrc = image.currentSrc || image.src;
        const picture = image.closest('picture');
        const sources = [...(picture?.querySelectorAll('source') ?? [])].map((source) => ({
          type: source.type,
          sizes: source.sizes,
          candidates: source.srcset.split(',').map((candidate) => {
            const [url, descriptor] = candidate.trim().split(/\s+/);
            return {
              url: new URL(url, location.href).href,
              width: Number((descriptor ?? '').replace(/w$/, ''))
            };
          })
        }));
        const sourceCandidates = sources.flatMap((source) => source.candidates);
        const selectedUrl = new URL(currentSrc, location.href);
        const selectedVariant = selectedUrl.pathname.match(/-(480|768|1200|1440)\.(avif|webp)$/i);
        const selectedCandidate = sourceCandidates.find((candidate) => candidate.url === selectedUrl.href);
        const selectedResource = performance.getEntriesByName(currentSrc).at(-1);
        const bounds = image.getBoundingClientRect();

        return {
          fallbackAsset: new URL(image.src, location.href).pathname.split('/').pop(),
          alt: image.alt,
          currentSrc,
          format: selectedVariant?.[2]?.toLowerCase() ?? null,
          variantWidth: Number(selectedVariant?.[1] ?? 0),
          naturalWidth: image.naturalWidth,
          naturalHeight: image.naturalHeight,
          complete: image.complete,
          decodeError,
          renderedWidth: bounds.width,
          renderedHeight: bounds.height,
          devicePixelRatio: window.devicePixelRatio,
          requiredPixelWidth: Math.ceil(bounds.width * window.devicePixelRatio),
          imageSizes: image.sizes,
          sourceTypes: sources.map((source) => source.type),
          sourceSizes: sources.map((source) => source.sizes),
          srcsetCandidateCount: sourceCandidates.length,
          selectedMatchesSrcset: Boolean(selectedCandidate),
          selectedWidthMatchesDescriptor: selectedCandidate?.width === Number(selectedVariant?.[1] ?? 0),
          transferSize: selectedResource?.transferSize ?? null,
          encodedBodySize: selectedResource?.encodedBodySize ?? null
        };
      }));
      return { externalImages, externalResources, projectPreviews };
    });
    assert.deepEqual(
      imageAudit.externalImages,
      [],
      viewport.name + ': homepage image assets must be served from this site: ' + JSON.stringify(imageAudit.externalImages)
    );
    assert.deepEqual(
      imageAudit.externalResources,
      [],
      viewport.name + ': homepage loaded cross-origin resources: ' + JSON.stringify(imageAudit.externalResources)
    );

    assert.equal(
      imageAudit.projectPreviews.length,
      projectPreviewAssets.length,
      viewport.name + ': every catalogue project should have one responsive card preview'
    );
    assert.deepEqual(
      imageAudit.projectPreviews.map((preview) => preview.fallbackAsset).sort(),
      [...projectPreviewAssets].sort(),
      viewport.name + ': project preview fallbacks must match the shared catalogue'
    );
    for (const preview of imageAudit.projectPreviews) {
      const label = viewport.name + ' ' + preview.fallbackAsset;
      assert.ok(preview.complete && preview.naturalWidth > 0 && preview.naturalHeight > 0 && !preview.decodeError, label + ': preview must decode successfully: ' + JSON.stringify(preview));
      assert.ok(preview.format === 'avif' || preview.format === 'webp', label + ': a modern responsive format should be selected instead of the JPEG fallback: ' + preview.currentSrc);
      assert.ok(preview.selectedMatchesSrcset, label + ': currentSrc must match a declared picture srcset candidate');
      // naturalWidth is density-corrected using the selected srcset candidate and sizes slot; the rendered box can be narrower due to card layout. Record it, but do not compare it to the physical source width or rendered box.
      assert.ok(preview.selectedWidthMatchesDescriptor, label + ': selected URL width must match its srcset descriptor');
      assert.ok(preview.variantWidth >= preview.requiredPixelWidth * 0.85, label + ': selected bitmap width is undersized for its rendered width and device pixel ratio: ' + JSON.stringify(preview));
      assert.ok(preview.renderedWidth > 0 && preview.imageSizes, label + ': responsive width and sizes metadata must be present');
      assert.deepEqual([...preview.sourceTypes].sort(), ['image/avif', 'image/webp'], label + ': AVIF and WebP source fallbacks must both be present');
      assert.ok(preview.sourceSizes.every(Boolean), label + ': every source must declare sizes');
      assert.equal(preview.srcsetCandidateCount, 8, label + ': AVIF and WebP must each offer 480/768/1200/1440 width candidates');
      if (viewport.width <= 768) {
        // Keep a 768px floor for compact cards, but allow enough physical pixels for the rendered
        // card width at the emulated DPR. A 768 CSS-pixel tablet at DPR 2 can legitimately need
        // a 1440px candidate; an unconditional 768px source cap under-serves that viewport.
        const maxEfficientVariantWidth = Math.max(768, Math.ceil(preview.requiredPixelWidth / 0.85));
        assert.ok(preview.variantWidth <= maxEfficientVariantWidth, label + ': mobile/tablet viewport selected an unnecessarily large variant for its rendered width and DPR: ' + JSON.stringify({ ...preview, maxEfficientVariantWidth }));
      }
    }
    await page.getByRole('heading', { name: 'Recent improvements.' }).waitFor({ state: 'visible' });

    const technicalTextFontSize = await page.locator('.terminal-body pre code').evaluate((element) =>
      Number.parseFloat(getComputedStyle(element).fontSize)
    );
    assert.ok(
      technicalTextFontSize >= 12,
      viewport.name + ': technical preview text is smaller than 12px (' + technicalTextFontSize + 'px)'
    );

    const smallReadableText = await page.evaluate(() => {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const offenders = [];
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (!node.textContent?.trim()) continue;
        const element = node.parentElement;
        if (!element || element.closest('h1, h2, h3, h4, h5, h6, svg, [aria-hidden="true"]')) continue;
        if (element.getClientRects().length === 0) continue;
        const size = Number.parseFloat(getComputedStyle(element).fontSize);
        if (size < 12) offenders.push({ tag: element.tagName.toLowerCase(), text: node.textContent.trim().slice(0, 50), size });
      }
      return offenders.slice(0, 12);
    });
    assert.deepEqual(
      smallReadableText,
      [],
      viewport.name + ': visible reading text below 12px: ' + JSON.stringify(smallReadableText)
    );

    const initialLayout = await inspectOverflow(page);
    assert.equal(
      initialLayout.hasHorizontalOverflow,
      false,
      viewport.name + ': horizontal overflow detected: ' + JSON.stringify(initialLayout)
    );

    await spaceDisclosure.click();
    await updatesDisclosure.click();
    await faqDisclosure.click();

    const navigation = page.getByRole('navigation', { name: 'Main navigation' });
    const mobileNavigation = navigation.locator('details.mobile-navigation');
    const hasMobileDisclosure = await mobileNavigation.isVisible();
    if (hasMobileDisclosure) {
      const menuTrigger = mobileNavigation.locator('summary');
      assert.equal(await menuTrigger.getAttribute('aria-controls'), 'mobile-navigation-panel', viewport.name + ': mobile Menu must identify its controlled panel');
      assert.equal(await mobileNavigation.locator('#mobile-navigation-panel').count(), 1, viewport.name + ': mobile Menu panel id must resolve');

      const assertMinimumTapTarget = async (locator, label) => {
        const size = await locator.evaluate((element) => {
          const rect = element.getBoundingClientRect();
          return { width: rect.width, height: rect.height };
        });
        assert.ok(
          size.width >= 44 && size.height >= 44,
          viewport.name + ': ' + label + ' must provide a 44px minimum tap target; got ' + JSON.stringify(size)
        );
      };
      await assertMinimumTapTarget(menuTrigger, 'mobile Menu trigger');
      await assertMinimumTapTarget(navigation.getByRole('button', { name: /^Switch to (light|dark) theme$/ }), 'theme toggle');

      await menuTrigger.click();
      for (const link of await mobileNavigation.locator('#mobile-navigation-panel a').all()) {
        await assertMinimumTapTarget(link, 'mobile navigation link');
      }
      const firstMobileLink = mobileNavigation.getByRole('link', { name: 'Projects', exact: true });
      await firstMobileLink.focus();
      await page.keyboard.press('Escape');
      assert.equal(await mobileNavigation.evaluate((menu) => menu.open), false, viewport.name + ': Escape should close the mobile navigation');
      assert.equal(await menuTrigger.evaluate((trigger) => trigger === document.activeElement), true, viewport.name + ': Escape should restore focus to the Menu trigger');
    } else {
      const desktopDisclosure = navigation.locator('details.desktop-more-navigation');
      const desktopTrigger = desktopDisclosure.locator('summary');
      assert.equal(await desktopTrigger.getAttribute('aria-controls'), 'desktop-more-panel', viewport.name + ': More must identify its controlled panel');
      assert.equal(await desktopDisclosure.locator('#desktop-more-panel').count(), 1, viewport.name + ': More panel id must resolve');
      await desktopTrigger.click();
      await desktopDisclosure.getByRole('link', { name: 'Updates', exact: true }).focus();
      await page.keyboard.press('Escape');
      assert.equal(await desktopDisclosure.evaluate((menu) => menu.open), false, viewport.name + ': Escape should close the desktop More menu');
      assert.equal(await desktopTrigger.evaluate((trigger) => trigger === document.activeElement), true, viewport.name + ': Escape should restore focus to More');
      await desktopTrigger.click();
      await desktopDisclosure.getByRole('link', { name: 'Updates', exact: true }).click();
      await page.waitForFunction(() => window.location.hash === '#updates');
      assert.equal(await desktopDisclosure.evaluate((menu) => menu.open), false, viewport.name + ': selecting a secondary destination should close More');
    }
    for (const [label, hash] of [['Projects', '#work'], ['About', '#about'], ['Contact', '#contact']]) {
      if (hasMobileDisclosure && !(await mobileNavigation.evaluate((menu) => menu.open))) {
        await mobileNavigation.locator('summary').click();
      }
      const link = navigation.getByRole('link', { name: label, exact: true });
      assert.equal(await link.count(), 1, viewport.name + ': missing ' + label + ' navigation link');
      await link.click();
      await page.waitForFunction((expected) => window.location.hash === expected, hash);
      if (hasMobileDisclosure) {
        assert.equal(await mobileNavigation.evaluate((menu) => menu.open), false, viewport.name + ': selecting ' + label + ' should close the mobile navigation');
      }
    }

    const projectCardCount = await page.locator('article[data-project-card]').count();
    assert.equal(
      projectCardCount,
      projectSlugs.length,
      viewport.name + ': project cards must match the shared catalogue (' + projectSlugs.length + ')'
    );
    for (const slug of projectSlugs) {
      assert.ok(
        await page.locator('a[href="/projects/' + slug + '/"]').count(),
        viewport.name + ': missing case-study link for ' + slug
      );
    }

    // The More options panel used to be absolutely positioned and clipped by
    // the project cards. Exercise featured and standard cards at each viewport.
    const actionCardIndexes = [...new Set([0, Math.floor(projectCardCount / 2), projectCardCount - 1])];
    for (const index of actionCardIndexes) {
      const card = page.locator('article[data-project-card]').nth(index);
      const menu = card.locator('details.project-secondary-actions').first();
      assert.equal(await menu.count(), 1, viewport.name + ': project card ' + index + ' must expose More options');
      const trigger = menu.locator(':scope > summary');
      await menu.scrollIntoViewIfNeeded();
      await trigger.click();
      const panel = menu.locator(':scope > .project-secondary-panel');
      await panel.waitFor({ state: 'visible' });
      await panel.scrollIntoViewIfNeeded();
      const geometry = await panel.evaluate((element) => {
        const panelRect = element.getBoundingClientRect();
        const cardRect = element.closest('[data-project-card]').getBoundingClientRect();
        const triggerRect = element.parentElement.querySelector(':scope > summary').getBoundingClientRect();
        return {
          position: getComputedStyle(element).position,
          top: panelRect.top,
          bottom: panelRect.bottom,
          height: panelRect.height,
          triggerBottom: triggerRect.bottom,
          cardBottom: cardRect.bottom,
          viewportHeight: window.innerHeight
        };
      });
      assert.equal(geometry.position, 'static', viewport.name + ': More options must remain in normal card flow');
      assert.ok(geometry.height > 0, viewport.name + ': More options panel must have visible content');
      assert.ok(geometry.top >= geometry.triggerBottom - 1, viewport.name + ': More options panel must appear below its trigger');
      assert.ok(geometry.bottom <= geometry.cardBottom + 1, viewport.name + ': More options panel must expand the card instead of being clipped');
      assert.ok(geometry.top >= -1 && geometry.bottom <= geometry.viewportHeight + 1, viewport.name + ': More options panel must be scrollable into the visible viewport');
      await trigger.click();
    }

    const disclosureSpacing = await page.evaluate(() => {
      const sections = ['updates', 'faq', 'about'].map((id) => {
        const style = getComputedStyle(document.getElementById(id));
        return {
          id,
          paddingTop: Number.parseFloat(style.paddingTop),
          paddingBottom: Number.parseFloat(style.paddingBottom)
        };
      });
      const experiments = getComputedStyle(document.querySelector('#experiments'));
      return {
        sections,
        experimentMargin: Number.parseFloat(experiments.marginBlockStart),
        experimentPadding: Number.parseFloat(experiments.paddingTop)
      };
    });
    for (const section of disclosureSpacing.sections) {
      assert.ok(section.paddingTop <= 52 && section.paddingBottom <= 52, viewport.name + ': ' + section.id + ' has excessive collapsed-section spacing: ' + JSON.stringify(section));
    }
    assert.ok(disclosureSpacing.experimentMargin <= 12 && disclosureSpacing.experimentPadding <= 12, viewport.name + ': architecture disclosure spacing is excessive: ' + JSON.stringify(disclosureSpacing));

    const themeButton = page.getByRole('button', { name: /^Switch to (light|dark) theme$/ });
    assert.equal(await themeButton.count(), 1, viewport.name + ': theme button is missing or unnamed');
    const themeBefore = await page.locator('html').getAttribute('data-theme');
    assert.equal(themeBefore, theme, viewport.name + ': expected initial ' + theme + ' theme');
    await page.screenshot({
      path: outputDir + '/homepage-' + viewport.name + '-' + theme + '.png',
      fullPage: true,
      animations: 'disabled'
    });
    await themeButton.click();
    const themeAfter = await page.locator('html').getAttribute('data-theme');
    assert.notEqual(themeAfter, themeBefore, viewport.name + ': theme button did not change the theme');
    assert.equal(
      await page.evaluate(() => localStorage.getItem('site-theme')),
      themeAfter,
      viewport.name + ': theme preference was not saved'
    );
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction((expected) => document.documentElement.getAttribute('data-theme') === expected, themeAfter);
    assert.equal(
      await page.locator('html').getAttribute('data-theme'),
      themeAfter,
      viewport.name + ': saved theme was not restored after reload'
    );

    await page.screenshot({
      path: outputDir + '/homepage-' + viewport.name + '-' + themeAfter + '.png',
      fullPage: true,
      animations: 'disabled'
    });

    const finalLayout = await inspectOverflow(page);
    assert.equal(
      finalLayout.hasHorizontalOverflow,
      false,
      viewport.name + ': horizontal overflow appeared after interactions: ' + JSON.stringify(finalLayout)
    );
    assert.deepEqual(pageErrors, [], viewport.name + ': uncaught browser errors');
    browserErrors.push(...pageErrors.map((message) => viewport.name + ': ' + message));

    report.viewports.push({
      ...viewport,
      theme,
      configuredPageViewport: page.viewportSize(),
      httpStatus: response.status(),
      initialLayout,
      finalLayout,
      projectCards: projectCardCount,
      themePersistence: true,
      technicalTextFontSize,
      smallReadableText,
      sameOriginImageAssets: imageAudit.externalImages.length === 0,
      sameOriginInitialResources: imageAudit.externalResources.length === 0,
      projectPreviews: imageAudit.projectPreviews,
      recentUpdatesVisible: true,
      navigation: 'passed',
      browserErrors: pageErrors
    });
    console.log('PASS ' + viewport.name + ' (' + viewport.width + '×' + viewport.height + ') ' + theme + ' → ' + themeAfter);
  } catch (error) {
    await page.screenshot({
      path: outputDir + '/failure-' + viewport.name + '-' + theme + '.png',
      fullPage: true,
      animations: 'disabled'
    }).catch(() => {});
    throw error;
  } finally {
    await context.close();
  }
}

try {
  await mkdir(outputDir, { recursive: true });
  browser = await chromium.launch({ headless: true });

  for (const viewport of viewports) {
    for (const theme of themes) {
      await checkViewport(browser, viewport, theme);
    }
  }

  const detailContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
    serviceWorkers: 'allow'
  });
  const detailPage = await detailContext.newPage();
  const detailErrors = [];
  detailPage.on('pageerror', (error) => detailErrors.push(error.message));

  try {
    const detailUrl = new URL('projects/pixelforge-studio/', baseUrl).toString();
    const response = await detailPage.goto(detailUrl, { waitUntil: 'domcontentloaded', timeout: 60_000 });
    assert.ok(response && response.status() < 400, 'PixelForge case study did not load successfully');
    await detailPage.getByRole('heading', { name: 'Compare your PixelForge edits.' }).waitFor({ state: 'visible' });
    await detailPage.getByText('Good for', { exact: true }).waitFor({ state: 'visible' });
    await detailPage.getByText('First step', { exact: true }).waitFor({ state: 'visible' });
    assert.equal(await detailPage.locator('input[type="file"]').count(), 2, 'PixelForge comparison should expose two local file inputs');
    assert.equal(await detailPage.locator('input[type="range"]').count(), 0, 'Comparison slider should remain hidden until both images are selected');

    const layout = await inspectOverflow(detailPage);
    assert.equal(layout.hasHorizontalOverflow, false, 'PixelForge case study has horizontal overflow: ' + JSON.stringify(layout));
    assert.deepEqual(detailErrors, [], 'PixelForge case study raised uncaught browser errors');
    await detailPage.screenshot({
      path: outputDir + '/pixelforge-case-study-phone.png',
      fullPage: true,
      animations: 'disabled'
    });

    report.caseStudy = {
      url: detailUrl,
      httpStatus: response.status(),
      layout,
      localFileInputs: 2,
      comparisonInitiallyEmpty: true,
      browserErrors: detailErrors
    };
    console.log('PASS PixelForge mobile case study');
  } finally {
    await detailContext.close();
  }

  assert.deepEqual(browserErrors, [], 'Uncaught browser errors were recorded');
  await writeFile(outputDir + '/report.json', JSON.stringify(report, null, 2) + '\n');
  console.log('Responsive browser QA passed for all ' + viewports.length + ' viewport profiles in both themes and the PixelForge case study.');
} catch (error) {
  await writeFile(outputDir + '/report.json', JSON.stringify({ ...report, failure: error.message }, null, 2) + '\n');
  console.error(error);
  process.exitCode = 1;
} finally {
  await browser?.close();
}
