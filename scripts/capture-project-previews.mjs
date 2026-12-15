import { appendFile, mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const outputDirectory = 'static/images/project-previews';
const viewport = { width: 1440, height: 900 };

const targets = [
  {
    name: 'PixelForge Studio',
    file: 'pixelforge.jpg',
    url: 'https://pixelforge-studio-pied.vercel.app/',
    expectedText: 'PixelForge STUDIO',
    colorScheme: 'dark'
  },
  {
    name: 'PixelCutout',
    file: 'pixelcutout.jpg',
    url: 'https://pixelcutout-three.vercel.app/',
    expectedText: 'Keep the subject.',
    colorScheme: 'dark'
  },
  {
    name: 'Sikkim Government Salary Calculator',
    file: 'salary-calculator.jpg',
    url: 'https://leenusdarnal.github.io/sikkim-govt-salary-calculator-/',
    expectedText: 'Understand your salary, component by component.',
    colorScheme: 'light'
  },
  {
    name: 'Metronome',
    file: 'metronome-preview.png',
    outputDirectory: 'static/images',
    url: 'https://react-metronome-dusky.vercel.app/',
    expectedText: 'Metronome',
    viewport: { width: 1440, height: 400 },
    colorScheme: 'light'
  }

  {
    name: 'MeshSpace',
    file: 'meshspace.jpg',
    url: 'https://leenusdarnal.github.io/MeshSpace/',
    expectedText: 'MeshSpace',
    colorScheme: 'dark'
  },
  {
    name: 'GuitarLab',
    file: 'guitarlab.jpg',
    url: 'https://guitarlab.leenusdarnal.workers.dev/',
    expectedText: 'GuitarLab',
    colorScheme: 'dark'
  },
  {
    name: 'ForgeKit',
    file: 'forgekit.jpg',
    url: 'https://leenusdarnal.github.io/ForgeKit/',
    expectedText: 'ForgeKit',
    colorScheme: 'light'
  },
  {
    name: 'PDF Utils',
    file: 'pdf-utils.jpg',
    url: 'https://leenusdarnal.github.io/pdf-utils/',
    expectedText: 'Your documents. Handled locally.',
    colorScheme: 'light'
  },
  {
    name: 'Gazette Desk',
    file: 'gazette-desk.jpg',
    url: 'https://gazette-desk.vercel.app/',
    expectedText: 'Gazette',
    colorScheme: 'light'
  },
];

await mkdir(outputDirectory, { recursive: true });
const browser = await chromium.launch({ headless: true });
const results = [];

try {
  for (const target of targets) {
    const targetOutputDirectory = target.outputDirectory ?? outputDirectory;
    const path = `${targetOutputDirectory}/${target.file}`;
    let context;

    try {
      await mkdir(targetOutputDirectory, { recursive: true });
      context = await browser.newContext({
        viewport: target.viewport ?? viewport,
        deviceScaleFactor: 1,
        colorScheme: target.colorScheme,
        reducedMotion: 'reduce'
      });

      const page = await context.newPage();
      const response = await page.goto(target.url, {
        waitUntil: 'domcontentloaded',
        timeout: 45000
      });

      if (!response || response.status() >= 400) {
        throw new Error(`${target.name} returned HTTP ${response?.status() ?? 'no response'}`);
      }

      const normalizedExpectedText = target.expectedText.replace(/\s+/g, ' ').trim();
      await page.waitForFunction(
        expected => {
          const visibleText = document.body?.innerText?.replace(/\s+/g, ' ').trim() ?? '';
          return visibleText.includes(expected);
        },
        normalizedExpectedText,
        { timeout: 30000 }
      );
      await page.waitForTimeout(1200);

      const screenshotType = target.file.toLowerCase().endsWith('.png') ? 'png' : 'jpeg';
      await page.screenshot({
        path,
        type: screenshotType,
        ...(screenshotType === 'jpeg' ? { quality: 82 } : {}),
        fullPage: false,
        animations: 'disabled'
      });

      results.push({ name: target.name, status: 'captured', path, httpStatus: response.status() });
      console.log(`Captured ${target.name}: ${path} (${response.status()})`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      results.push({ name: target.name, status: 'stale-preserved', path, error: message });
      console.warn(`::warning title=Project preview not refreshed::${target.name}: ${message}. Existing screenshot was left untouched.`);
    } finally {
      await context?.close();
    }
  }
} finally {
  await browser.close();
}

const captured = results.filter(result => result.status === 'captured').length;
const failed = results.filter(result => result.status !== 'captured');
const summary = [
  '# Project preview capture',
  '',
  `**Result:** ${captured}/${results.length} screenshots refreshed. Failed targets retain their previous screenshot when one exists.`,
  '',
  '| Project | Result | Details |',
  '| --- | --- | --- |',
  ...results.map(result => `| ${result.name} | ${result.status} | ${result.error ?? result.path} |`),
  ''
].join('\n');

console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) {
  await appendFile(process.env.GITHUB_STEP_SUMMARY, summary);
}
