export const RUNTIME_AUDIT_TARGETS = [
  {
    name: 'PixelForge Studio',
    repository: 'leenusdarnal/pixelforge-studio',
    url: 'https://pixelforge-studio-pied.vercel.app/',
    expectedOrigin: 'https://pixelforge-studio-pied.vercel.app'
  },
  {
    name: 'MeshSpace',
    repository: 'leenusdarnal/MeshSpace',
    url: 'https://leenusdarnal.github.io/MeshSpace/',
    expectedOrigin: 'https://leenusdarnal.github.io'
  },
  {
    name: 'Sikkim Government Salary Calculator',
    repository: 'leenusdarnal/sikkim-govt-salary-calculator-',
    url: 'https://leenusdarnal.github.io/sikkim-govt-salary-calculator-/',
    expectedOrigin: 'https://leenusdarnal.github.io'
  },
  {
    name: 'PixelCutout',
    repository: 'leenusdarnal/pixelcutout',
    url: 'https://pixelcutout-three.vercel.app/',
    expectedOrigin: 'https://pixelcutout-three.vercel.app'
  },
  {
    name: 'GuitarLab',
    repository: 'leenusdarnal/guitarlab',
    url: 'https://guitarlab.leenusdarnal.workers.dev/',
    expectedOrigin: 'https://guitarlab.leenusdarnal.workers.dev',
    additionalRoutes: [
      '/learn',
      '/practice',
      '/tools',
      '/skills',
      '/repertoire',
      '/onboarding',
      '/settings/data'
    ]
  },
  {
    name: 'ForgeKit',
    repository: 'leenusdarnal/ForgeKit',
    url: 'https://leenusdarnal.github.io/ForgeKit/',
    expectedOrigin: 'https://leenusdarnal.github.io'
  },
  {
    name: 'PDF Utils',
    repository: 'leenusdarnal/pdf-utils',
    url: 'https://leenusdarnal.github.io/pdf-utils/',
    expectedOrigin: 'https://leenusdarnal.github.io',
    additionalRoutes: ['advanced', 'protect-pdf', 'unlock-pdf']
  },
  {
    name: 'Gazette Desk',
    repository: 'leenusdarnal/sikkim-gazette-research-desk',
    url: 'https://gazette-desk.vercel.app/',
    expectedOrigin: 'https://gazette-desk.vercel.app'
  }
];

export function createSyntheticTriangleGlbFixture(generator = 'Homepage clean-profile runtime audit') {
  const binary = Buffer.alloc(44);
  binary.writeUInt16LE(0, 0);
  binary.writeUInt16LE(1, 2);
  binary.writeUInt16LE(2, 4);
  const positions = [0, 0, 0, 1, 0, 0, 0, 1, 0];
  positions.forEach((value, index) => binary.writeFloatLE(value, 8 + index * 4));

  const document = {
    asset: { version: '2.0', generator },
    buffers: [{ byteLength: binary.length }],
    bufferViews: [
      { buffer: 0, byteOffset: 0, byteLength: 6, target: 34963 },
      { buffer: 0, byteOffset: 8, byteLength: 36, target: 34962 }
    ],
    accessors: [
      { bufferView: 0, componentType: 5123, count: 3, type: 'SCALAR', min: [0], max: [2] },
      { bufferView: 1, componentType: 5126, count: 3, type: 'VEC3', min: [0, 0, 0], max: [1, 1, 0] }
    ],
    meshes: [{ primitives: [{ attributes: { POSITION: 1 }, indices: 0 }] }],
    nodes: [{ mesh: 0 }],
    scenes: [{ nodes: [0] }],
    scene: 0
  };
  const json = Buffer.from(JSON.stringify(document));
  const jsonLength = Math.ceil(json.length / 4) * 4;
  const jsonChunk = Buffer.alloc(jsonLength, 0x20);
  json.copy(jsonChunk);

  const totalLength = 12 + 8 + jsonChunk.length + 8 + binary.length;
  const glb = Buffer.alloc(totalLength);
  glb.writeUInt32LE(0x46546c67, 0);
  glb.writeUInt32LE(2, 4);
  glb.writeUInt32LE(totalLength, 8);
  glb.writeUInt32LE(jsonChunk.length, 12);
  glb.writeUInt32LE(0x4e4f534a, 16);
  jsonChunk.copy(glb, 20);
  const binaryHeader = 20 + jsonChunk.length;
  glb.writeUInt32LE(binary.length, binaryHeader);
  glb.writeUInt32LE(0x004e4942, binaryHeader + 4);
  binary.copy(glb, binaryHeader + 8);
  return glb;
}

export function createSyntheticTextPdfFixture() {
  const fixtureText = 'PDF Utils local runtime audit fixture';
  const contentStream = 'BT /F1 18 Tf 72 720 Td (' + fixtureText + ') Tj ET';
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    '<< /Length ' + Buffer.byteLength(contentStream, 'ascii') + ' >>\nstream\n' + contentStream + '\nendstream'
  ];
  let document = '%PDF-1.4\n';
  const offsets = [0];
  for (let index = 0; index < objects.length; index += 1) {
    offsets.push(Buffer.byteLength(document, 'ascii'));
    document += (index + 1) + ' 0 obj\n' + objects[index] + '\nendobj\n';
  }
  const xrefOffset = Buffer.byteLength(document, 'ascii');
  document += 'xref\n0 ' + (objects.length + 1) + '\n0000000000 65535 f \n';
  for (let index = 1; index < offsets.length; index += 1) {
    document += String(offsets[index]).padStart(10, '0') + ' 00000 n \n';
  }
  document += 'trailer\n<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xrefOffset + '\n%%EOF\n';
  return Buffer.from(document, 'ascii');
}

export async function lookupRepositoryHead(repository, fetcher = globalThis.fetch, now = () => new Date().toISOString()) {
  const observedAt = now();
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repository)) {
    return { status: 'invalid_repository', sha: null, observedAt };
  }

  try {
    const response = await fetcher(
      `https://api.github.com/repos/${repository}/commits?per_page=1`,
      {
        headers: {
          accept: 'application/vnd.github+json',
          'x-github-api-version': '2022-11-28'
        },
        signal: AbortSignal.timeout(8_000)
      }
    );
    if (!response.ok) {
      return { status: `http_${response.status}`, sha: null, observedAt };
    }

    const commits = await response.json();
    const sha = commits?.[0]?.sha;
    if (typeof sha !== 'string' || !/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/i.test(sha)) {
      return { status: 'invalid_response', sha: null, observedAt };
    }

    return { status: 'observed', sha: sha.toLowerCase(), observedAt };
  } catch {
    return { status: 'unavailable', sha: null, observedAt };
  }
}

const SENSITIVE_PATH_SEGMENT_PATTERNS = [
  /^(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})$/i,
  /^glpat-[A-Za-z0-9_-]{20,}$/i,
  /^xox[baprs]-[A-Za-z0-9-]{10,}$/i,
  /^npm_[A-Za-z0-9]{20,}$/i,
  /^AKIA[0-9A-Z]{16}$/i,
  /^sk-[A-Za-z0-9_-]{20,}$/i,
  /^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/,
  /^(?:bearer|basic)\s+\S+$/i,
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
];

function decodePathSegment(segment) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function hasHighEntropy(segment) {
  if (segment.length < 32 || !/^[A-Za-z0-9_-]+$/.test(segment)) return false;
  const frequencies = new Map();
  for (const character of segment) {
    frequencies.set(character, (frequencies.get(character) ?? 0) + 1);
  }
  const entropy = [...frequencies.values()].reduce((sum, count) => {
    const probability = count / segment.length;
    return sum - probability * Math.log2(probability);
  }, 0);
  return entropy >= 3.5;
}

function isSensitivePathSegment(segment) {
  return SENSITIVE_PATH_SEGMENT_PATTERNS.some((pattern) => pattern.test(segment))
    || hasHighEntropy(segment);
}

export function sanitizeRequestUrl(value) {
  const url = new URL(value);
  const pathname = url.pathname
    .split('/')
    .map((segment) => isSensitivePathSegment(decodePathSegment(segment)) ? '[redacted]' : segment)
    .join('/');
  return {
    origin: url.origin,
    pathname,
    queryKeys: [...new Set(url.searchParams.keys())].sort()
  };
}

export function sanitizeDiagnosticText(value) {
  return String(value ?? '')
    .replace(/https?:\/\/[^\s"'<>]+/gi, (raw) => {
      try {
        const url = new URL(raw.replace(/[),.;]+$/, ''));
        const safe = sanitizeRequestUrl(url.href);
        return safe.origin + safe.pathname;
      } catch {
        return '[url-redacted]';
      }
    })
    .replace(/\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|glpat-[A-Za-z0-9_-]{20,}|xox[baprs]-[A-Za-z0-9-]{10,}|npm_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9_-]{20,})\b/gi, '[secret-redacted]')
    .replace(/\bBearer\s+\S+/gi, 'Bearer [redacted]')
    .replace(/([?&](?:token|key|secret|signature|auth|code)=)[^&\s]+/gi, '$1[redacted]')
    .replace(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g, '[jwt-redacted]')
    .slice(0, 500);
}

export function summarizeStorageSnapshot(snapshot = {}) {
  const sort = (values) => [...new Set(values ?? [])].sort();
  return {
    localStorageKeys: sort(snapshot.localStorageKeys),
    sessionStorageKeys: sort(snapshot.sessionStorageKeys),
    indexedDbNames: sort(snapshot.indexedDbNames),
    cacheNames: sort(snapshot.cacheNames),
    serviceWorkerScopes: sort(snapshot.serviceWorkerScopes),
    cookieNames: sort(snapshot.cookieNames)
  };
}

export function buildRuntimeAuditReport(results, generatedAt = new Date().toISOString()) {
  return {
    title: 'Clean-profile linked application runtime audit',
    generatedAt,
    scope: [
      'Each application was opened in a new browser context with an empty cookie jar and fresh browser storage.',
      'For each linked application, the latest public default-branch commit SHA is captured as source context. This is not proof of the exact code revision currently deployed at the live URL.',
      'This run records initial page-load requests and storage inventories for all eight featured applications; it also follows seven public GuitarLab routes and three public PDF Utils routes when configured.',
      'Deep synthetic interactions cover PixelForge local recovery/restore, explicit recovery deletion and PNG/editable-project exports; MeshSpace private GLB import, online/offline local-library reopen, viewport PNG export and removal; PixelCutout manual colour removal and AI model download/inference; Salary Calculator arithmetic/reset; and one PDF Utils text-extraction/download workflow using a generated single-page PDF. These are representative probes, not full product certification.',
      'All images, documents and salary amounts are generated test content. The PixelCutout AI workflow records approved Hugging Face model and ONNX Runtime CDN origins plus request counts; it does not record model or image payloads.',
      'Request bodies, cookie values, authorization headers, local-storage values and page text are never recorded.',
      'URL query values and fragments are discarded; only query parameter names are retained. Token-like, UUID and high-entropy path segments are replaced with [redacted].',
      'Third-party model, font, analytics and application requests are listed as observed destinations, not automatically classified as data exfiltration.',
      'This is a bounded runtime observation, not a complete privacy certification or a substitute for testing interactive workflows.'
    ],
    results: results.map((result) => ({
      ...result,
      storage: summarizeStorageSnapshot(result.storage),
      consoleErrors: (result.consoleErrors ?? []).slice(0, 10),
      pageErrors: (result.pageErrors ?? []).slice(0, 10),
      requests: result.requests.slice(0, 300),
      responses: result.responses.slice(0, 300),
      interactionScenarios: result.interactionScenarios ?? []
    }))
  };
}
