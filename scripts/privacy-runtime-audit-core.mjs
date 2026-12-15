export const RUNTIME_AUDIT_TARGETS = [
  {
    name: 'PixelForge Studio',
    url: 'https://pixelforge-studio-pied.vercel.app/',
    expectedOrigin: 'https://pixelforge-studio-pied.vercel.app'
  },
  {
    name: 'PixelCutout',
    url: 'https://pixelcutout-three.vercel.app/',
    expectedOrigin: 'https://pixelcutout-three.vercel.app'
  },
  {
    name: 'Sikkim Government Salary Calculator',
    url: 'https://leenusdarnal.github.io/sikkim-govt-salary-calculator-/',
    expectedOrigin: 'https://leenusdarnal.github.io'
  }
];

export function sanitizeRequestUrl(value) {
  const url = new URL(value);
  return {
    origin: url.origin,
    pathname: url.pathname,
    queryKeys: [...new Set(url.searchParams.keys())].sort()
  };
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
      'This run records initial page-load requests for all applications, PixelForge local recovery plus PNG and editable-project exports, PixelCutout manual colour removal and AI model download/inference, and a synthetic arithmetic/reset workflow for the Salary Calculator.',
      'All images, documents and salary amounts are generated test content. The PixelCutout AI workflow records approved Hugging Face model and ONNX Runtime CDN origins plus request counts; it does not record model or image payloads.',
      'Request bodies, cookie values, authorization headers, local-storage values and page text are never recorded.',
      'URL query values and fragments are discarded; only query parameter names are retained.',
      'Third-party model, font, analytics and application requests are listed as observed destinations, not automatically classified as data exfiltration.',
      'This is a bounded runtime observation, not a complete privacy certification or a substitute for testing interactive workflows.'
    ],
    results: results.map((result) => ({
      ...result,
      storage: summarizeStorageSnapshot(result.storage),
      requests: result.requests.slice(0, 300),
      responses: result.responses.slice(0, 300),
      interactionScenarios: result.interactionScenarios ?? []
    }))
  };
}
