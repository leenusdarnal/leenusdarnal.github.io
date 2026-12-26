/**
 * Shared project catalogue for homepage cards and prerendered case studies.
 *
 * Keep a project's identity, links, stack and long-form notes together here.
 * UI components own only presentation; route files select records by slug.
 */
export type ProjectCategory = 'client-compute' | 'full-stack' | 'svelte' | 'react';
export type ProjectLifecycle = 'live-app' | 'early-access' | 'research-preview' | 'guide';
export type ProjectVisual = 'pixel' | 'meshspace' | 'salary' | 'cutout' | 'guitar' | 'forgekit' | 'pdfutils' | 'gazette';

export interface ProjectRecord {
  number: string;
  lastCommitAt: string;
  lastCommitCheckedAt: string;
  lifecycle: ProjectLifecycle;
  lastVerifiedAt: string | null;
  verificationNote: string;
  updates: readonly { date: string; summary: string; url: string }[];
  slug: string;
  categories: readonly ProjectCategory[];
  name: string;
  type: string;
  description: string;
  audience: string;
  firstAction: string;
  stack: readonly string[];
  features: readonly string[];
  live: string;
  source: string;
  visual: ProjectVisual;
  caseStudy: {
    category: string;
    summary: string;
    description: string;
    role: string;
    highlights: readonly string[];
    approach?: readonly string[];
    constraints?: readonly string[];
    nextSteps?: readonly string[];
    previewImage?: string;
    previewAlt?: string;
    previewSourceUrl?: string;
    previewSourceLabel?: string;
    previewWidth?: number;
    previewHeight?: number;
    privacy?: string;
    disclaimer?: string;
    faqs?: readonly { question: string; answer: string }[];
  };
}

const projectRecords: readonly ProjectRecord[] = [
  {
    number: '00',
    lastCommitAt: '2026-12-15T18:37:35Z',
    lastCommitCheckedAt: '2026-12-26',
    lifecycle: 'live-app',
    lastVerifiedAt: '2026-12-26',
    verificationNote: 'Clean-profile runtime audit #51915537071 (2026-12-26) loaded the live app with HTTP 200 and verified a synthetic 64×64 document create/autosave/reload/restore plus PNG and editable .pfs exports. Recovery used 17 same-origin requests; both export workflows generated zero requests. No third-party requests, request bodies, page errors or console errors were observed in those scenarios. Storage names included IndexedDB pixelforge-studio-local, Cache Storage pixelforge-1797359874370 and a service-worker scope. The separately observed source HEAD was d101ed705edfa0bd96d28011fac71c61b82d1707; it is context only, not deployment attestation. Storage values, request bodies and deletion/retention after shutdown were not inspected.',
    updates: [{ date: '2026-12-15', summary: 'a11y: honour reduced motion preference (#19)', url: 'https://github.com/leenusdarnal/pixelforge-studio/commit/d101ed705edfa0bd96d28011fac71c61b82d1707' }, { date: '2026-12-15', summary: 'Fix: refresh document metadata after local project restore (#18)', url: 'https://github.com/leenusdarnal/pixelforge-studio/commit/3bfc9f2fa11afe2246beeaa2299cd636066204ab' }],
    slug: 'pixelforge-studio',
    categories: ['svelte'],
    name: 'PixelForge Studio',
    type: 'IMAGE EDITOR · BROWSER APP',
    description: 'Edit images in your browser with layers, masks, selection tools and editable text. Keep working with local autosaves and export a .pfs file for a separate backup.',
    audience: 'People who want practical image edits with local projects and portable backups.',
    firstAction: 'Open the editor, create a canvas or import an image, then export a .pfs backup.',
    stack: ['SvelteKit', 'Tailwind CSS', 'Canvas API'],
    features: ['Editable text layers', '24 MP document target', 'Offline-first local projects'],
    live: 'https://pixelforge-studio-pied.vercel.app/',
    source: 'https://github.com/leenusdarnal/pixelforge-studio',
    visual: 'pixel',
    caseStudy: {
      category: 'Image editor · Browser app',
      summary: 'A mobile-friendly, offline-first image editor designed to make practical image editing available directly in the browser.',
      description: 'PixelForge Studio brings common image-editing workflows into a browser-based workspace. Its feature set includes layers, masks, selection tools and editable text, with local autosave and portable .pfs project files so work can remain on the user’s device.',
      role: 'Independent project',
      highlights: ['Editable text layers', '24 MP document target', 'Offline-first local projects', 'Portable .pfs project files'],
      approach: ['SvelteKit and Svelte 5 provide the application shell and workbench.', 'Canvas APIs handle the editing surface; IndexedDB stores local autosaves and recovery copies.', 'Portable .pfs project files provide a separate backup path without cloud sync.'],
      constraints: ['The editor targets 24 megapixels and a maximum 6,000-pixel document side.', 'Actual performance depends on device memory, layer count, masks and browser limits.', 'Web Workers are documented as planned, not active in the current release.'],
      nextSteps: ['Continue splitting the transitional canvas runtime into smaller feature modules.'],
      privacy: 'The project README documents IndexedDB autosaves and recovery copies on the current device, with no account or cloud sync. Clean-profile runtime audit #51915537071 (26 December 2026) loaded the live destination (HTTP 200), created a synthetic 64×64 document, observed autosave, reloaded and restored the document, and verified its title and dimensions. PNG and editable .pfs exports passed format/dimension checks. The tested recovery path used 17 same-origin requests and the export paths used zero requests; no third-party requests, request bodies, page errors or console errors were observed in those interactions. The audit recorded storage names only (IndexedDB pixelforge-studio-local, Cache Storage pixelforge-1797359874370 and a service-worker scope), not values. The latest public source HEAD observed was d101ed705edfa0bd96d28011fac71c61b82d1707, but the deployed artifact was not independently attested to that SHA. Browser storage can be cleared or evicted; export a .pfs file for a separate backup. This is bounded synthetic-path evidence, not a complete privacy certification or a review of every route, retention path or deletion workflow.',
      faqs: [
        { question: 'Where are my edits saved?', answer: 'Autosaves and up to three recovery copies are stored in IndexedDB on this device. No account or cloud sync is required. Browser storage can be cleared or evicted, so export an editable .pfs project for a separate backup.' },
        { question: 'Can I clear the recovery copies?', answer: 'Yes. Open Manage local recovery and confirm the clear action. It removes the saved autosave and recovery copies, but it does not close or erase the canvas currently open or remove the offline app-shell cache. New edits can create fresh recovery snapshots.' },
        { question: 'What image size is supported?', answer: 'The documented target is 24 megapixels with a maximum document side of 6,000 pixels. Larger imports are scaled down proportionally. This is a guardrail, not a guarantee of performance on every device; layers, masks and available memory matter.' },
        { question: 'Can PixelForge work offline?', answer: 'PixelForge is described as offline-first and includes an app-shell cache. Offline use depends on the app and its assets having been loaded and cached successfully in the browser.' }
      ],
      previewImage: '/images/project-previews/pixelforge.jpg',
      previewAlt: 'Live PixelForge Studio interface showing the image-editing workspace, toolbar and layers panel.',
      previewSourceUrl: 'https://pixelforge-studio-pied.vercel.app/',
      previewSourceLabel: 'live application',
      previewWidth: 1440,
      previewHeight: 900
    }
  },
  {
    number: '00',
    lastCommitAt: '2026-12-14T18:13:44Z',
    lastCommitCheckedAt: '2026-12-26',
    lifecycle: 'live-app',
    lastVerifiedAt: '2026-12-15',
    verificationNote: 'Browser checks covered sample switching, public preset, orbit/zoom, camera controls and model inspection; import/export and runtime privacy remain unverified.',
    updates: [{ date: '2026-12-14', summary: 'fix: isolate Pages artifacts by workflow attempt', url: 'https://github.com/leenusdarnal/MeshSpace/commit/9a3e86251e31f75f500b7b64f30e990c10fc72e9' }],
    slug: 'meshspace',
    categories: ['svelte'],
    name: 'MeshSpace',
    type: '3D MODEL VIEWER · BROWSER WORKSPACE',
    description: 'Inspect 3D models in your browser with orbit, zoom, camera views, measurements and clipping. Explore public presets or import GLB/GLTF, OBJ and STL files.',
    audience: 'Designers, makers and anyone who needs to view or inspect 3D models on a phone, tablet or desktop.',
    firstAction: 'Open a public preset to explore the viewer, or import a GLB/GLTF, OBJ or STL model (up to 80 MB).',
    stack: ['SvelteKit 3', 'Svelte 5', 'TypeScript', 'Three.js', 'Tailwind CSS 4'],
    features: ['Interactive 3D viewer and camera presets', 'Distance and angle measurement', 'Device-local model library'],
    live: 'https://leenusdarnal.github.io/MeshSpace/',
    source: 'https://github.com/leenusdarnal/MeshSpace',
    visual: 'meshspace',
    caseStudy: {
      previewImage: '/images/project-previews/meshspace.jpg',
      previewAlt: 'MeshSpace 3D model viewer with sample model, camera controls and preset catalog.',
      previewWidth: 1440,
      previewHeight: 900,
      category: '3D model viewer · Browser workspace',
      summary: 'A mobile-first browser workspace for viewing, measuring and inspecting 3D models with public presets and device-local storage.',
      description: 'MeshSpace provides a Three.js viewer for exploring public presets and inspecting personal 3D models. Its documented workflow includes orbit and zoom controls, camera presets, distance and angle measurements, clipping, model inspection and PNG viewport export.',
      role: 'Independent project',
      highlights: [
        'Orbit, zoom, camera presets and reset controls',
        'Two-point distance and three-point angle measurements',
        'Adjustable clipping plane and PNG viewport export',
        'GLB/GLTF, OBJ and STL model import with an 80 MB per-file limit',
        'Mesh, material, vertex and triangle inspection with per-mesh visibility controls',
        'A device-local IndexedDB library and a versioned offline application shell'
      ],
      approach: [
        'The application uses SvelteKit 3, Svelte 5, TypeScript, Tailwind CSS 4 and Three.js.',
        'The repository documents client-side model processing and says model files are not uploaded to a MeshSpace server.',
        'GLB/GLTF dimensions are converted from metres to millimetres; OBJ/STL dimensions retain their source units because those formats do not standardize units.',
        'The deployed viewer includes public presets and a device-local model library. The homepage browser check verified sample switching, preset opening, orbit, zoom, camera views and model inspection.'
      ],
      constraints: [
        'Imported files have an 80 MB per-file limit; practical performance also depends on model complexity and device resources.',
        'GLTF files must have embedded buffers and URI-based images. OBJ material sidecars are not loaded; STL uses a neutral material and does not preserve file colours.',
        'STEP/STP and FBX are not supported for direct rendering. Draco and KTX2/Basis decoding are not enabled.',
        'The clipping plane hides one side of the model but does not generate closed section caps.',
        'Offline storage is not a backup: browser data can be cleared or evicted. Keep original model files elsewhere.'
      ],
      privacy: 'MeshSpace documentation says models are processed in the browser and model files are not uploaded to a MeshSpace server. Saved models use IndexedDB in the current browser profile; that storage can be cleared or evicted and is not a backup. These are repository-documented behaviours, not an independent clean-profile network or storage certification.'
    }
  },
  {
    number: '00',
    lastCommitAt: '2026-12-15T18:37:39Z',
    lastCommitCheckedAt: '2026-12-26',
    lifecycle: 'live-app',
    lastVerifiedAt: '2026-12-26',
    verificationNote: 'Clean-profile runtime audit #51915537071 (2026-12-26) loaded the live calculator with HTTP 200; synthetic values (₹56,000 basic + ₹12,000 allowances − ₹8,000 deductions) produced ₹60,000 net and Clear reset the inputs. The interaction generated zero requests, third-party requests or request bodies; no browser storage names or cookies were observed in that fresh context. The separately observed source HEAD was 2bd719b711678d8a0f00ab51816888c74077bcb9; it is source context, not proof of the exact deployed build. The 794-cell matrix still needs independent second-review and employee-applicability validation.',
    updates: [{ date: '2026-12-15', summary: 'a11y: add visible focus and reduced motion styles (#19)', url: 'https://github.com/leenusdarnal/sikkim-govt-salary-calculator-/commit/2bd719b711678d8a0f00ab51816888c74077bcb9' }, { date: '2026-11-28', summary: 'test: transcribe Gazette-only pay matrix levels', url: 'https://github.com/leenusdarnal/sikkim-govt-salary-calculator-/commit/4493787e09883353e0175a4f5756bbd2694eb463' }],
    slug: 'sikkim-government-salary-calculator',
    categories: [],
    name: 'Sikkim Government Salary Calculator',
    type: 'REFERENCE TOOL · SIKKIM',
    description: 'Estimate basic pay plus DA first, then explore optional allowances, deductions and planning tools. An independent reference calculator, not an official payroll system.',
    audience: 'Sikkim Government employees exploring a non-authoritative monthly pay estimate.',
    firstAction: 'Choose a pay level and basic-pay cell, set the DA rate and calculate the base estimate.',
    stack: ['SvelteKit 3', 'Svelte 5', 'TypeScript', 'Tailwind CSS 4'],
    features: ['23 pay levels · 794 cells', 'Temporary-pay and arrears planners', 'GPF, service history and payslip tools'],
    live: 'https://leenusdarnal.github.io/sikkim-govt-salary-calculator-/',
    source: 'https://github.com/leenusdarnal/sikkim-govt-salary-calculator-',
    visual: 'salary',
    caseStudy: {
      category: 'Reference tool · Sikkim',
      summary: 'An independent browser-based reference tool for estimating gross pay, common deductions and in-hand salary.',
      description: 'The calculator covers all 23 State pay levels and 794 pay-matrix cells, with separate workflows for temporary pay, arrears, GPF, pay progression and payslip generation. It is an independent estimate tool; confirm rates and eligibility against signed orders and the DDO / Accounts section.',
      role: 'Independent project',
      highlights: ['23 State pay levels · 794 pay-matrix cells', 'Temporary-pay and arrears planners', 'GPF, service-history and payslip tools'],
      approach: ['SvelteKit 3, Svelte 5, TypeScript and Tailwind CSS 4 provide the application structure.', 'The main flow starts with pay level, basic pay and DA before exposing optional tools.', 'The 2018 Gazette Part A matrix has test fixtures for all 794 populated cells: 549 values cross-check against State Bank of Sikkim Annexure-I and 245 Gazette-only values are manually transcribed. A second independent reviewer sign-off is still pending.', 'Rates and historical schedules are source-referenced and effective-dated where supported.', 'Employee-specific records remain in browser-local storage; the app does not request payroll credentials.'],
      constraints: ['It is an independent estimate tool, not an official payroll system or pay-fixation authority.', 'Promotion fixation, retrospective arrears and other rule-dependent cases remain guarded where full validation is incomplete.', 'Verify current rates and employee eligibility against signed orders and the DDO / Accounts section.'],
      disclaimer: 'This is not an official Government of Sikkim calculator. It is an independent estimate tool and should not be treated as an authoritative pay determination. Confirm current rates, eligibility and deductions against signed orders and the DDO / Accounts section.',
      privacy: 'The project README states that calculations run in the browser and employee-specific records use browser-local storage or session-only workflows; the app does not request payroll credentials. Clean-profile runtime audit #51915537071 (26 December 2026) loaded the live calculator (HTTP 200), entered synthetic values (₹56,000 basic + ₹12,000 allowances − ₹8,000 deductions), verified ₹60,000 net and cleared the inputs. The interaction generated zero requests, third-party requests or request bodies, and no storage names or cookies were observed in that fresh context. The latest public source HEAD observed was 2bd719b711678d8a0f00ab51816888c74077bcb9; the deployed artifact was not independently attested to that SHA. The 2018 Gazette Part A matrix has fixtures for all 794 populated cells (549 cross-checked against State Bank Annexure-I and 245 manually transcribed from Gazette-only columns), but a second independent reviewer sign-off and employee-applicability validation remain pending. This runtime check does not certify salary rules, current rates, every calculator workflow or an official pay determination.',
      faqs: [
        { question: 'Is this an official Government payroll calculator?', answer: 'No. It is an independent estimate tool, not an official Government payroll system or pay-fixation authority. Confirm rates, eligibility and deductions against current signed Government orders and the employee’s DDO / Accounts section.' },
        { question: 'What does the first calculation include?', answer: 'The main flow starts with Pay Level, Basic Pay and DA to produce a Basic Pay + DA gross estimate. Optional allowances, deductions, historical context and separate planning tools are available after the first result.' },
        { question: 'Where are employee records stored?', answer: 'The project documentation describes pay-history and arrears drafts as browser-local data with backup and restore options. Some optional employee metadata in print/payslip workflows is session-only. Treat records on a shared device as sensitive and remove them when no longer needed.' },
        { question: 'Does the calculator cover every pay-fixation case?', answer: 'No. Some rule-dependent cases, including direct-recruit fixation, promotion fixation, retrospective arrears and cohort-specific regularisation/ACPS, remain unautomated pending complete rule validation. Use the cited sources and seek confirmation from the DDO / Accounts section.' },
        { question: 'Has the pay matrix been independently reviewed?', answer: 'Automated source fixtures cover all 794 populated cells in the 2018 Gazette Part A matrix. The 549 cells also published in State Bank of Sikkim Annexure-I match the lookup; 245 cells from seven Gazette-only Levels were transcribed separately from the Gazette. A second independent reviewer sign-off and employee-applicability review are still pending.' }
      ],
      previewImage: '/images/project-previews/salary-calculator.jpg',
      previewAlt: 'Live Sikkim Government Salary Calculator interface showing the pay-level, basic-pay and DA selection workflow.',
      previewSourceUrl: 'https://leenusdarnal.github.io/sikkim-govt-salary-calculator-/',
      previewSourceLabel: 'live application',
      previewWidth: 1440,
      previewHeight: 900
    }
  },
  {
    number: '00',
    lastCommitAt: '2026-12-15T12:35:10Z',
    lastCommitCheckedAt: '2026-12-26',
    lifecycle: 'live-app',
    lastVerifiedAt: '2026-12-26',
    verificationNote: 'Clean-profile runtime audit #51915537071 (2026-12-26) loaded the live app with HTTP 200 and passed synthetic 64×64 PNG manual removal plus AI removal. Manual mode used four same-origin requests; AI mode produced a decoded 64×64 result with 17 requests, including 10 Hugging Face model/CDN GETs and two jsDelivr ONNX Runtime WASM GETs. All 12 third-party requests were approved model/runtime assets; zero request bodies, unexpected third-party requests, page errors or console errors were observed. No model-host request occurred during initial page load. The separately observed source HEAD was feaa7aa4558457498e1a9e3905a5fba697982dd6; it is context only, not deployment attestation. Storage names (Cache Storage and service-worker scope) were recorded, but their contents and retention were not inspected. This does not benchmark segmentation quality or certify every route/workflow.',
    updates: [{ date: '2026-12-15', summary: 'Fix: clone reactive manual colour before worker handoff (#57)', url: 'https://github.com/leenusdarnal/pixelcutout/commit/feaa7aa4558457498e1a9e3905a5fba697982dd6' }],
    slug: 'pixelcutout',
    categories: ['client-compute', 'svelte'],
    name: 'PixelCutout',
    type: 'IMAGE TOOL · AI & MANUAL MODES',
    description: 'Remove a background from one image at a time with AI-assisted subject detection or manual colour removal, then export a transparent PNG.',
    audience: 'People who need a single-image background cutout, especially portraits or simple, fairly uniform backgrounds.',
    firstAction: 'Choose one PNG, JPEG or WebP image, then select Remove background or Advanced manual colour removal.',
    stack: ['SvelteKit', 'Transformers.js', 'ONNX Runtime'],
    features: ['AI-assisted background removal', 'Advanced manual colour selection', 'Before/after comparison and transparent PNG export'],
    live: 'https://pixelcutout-three.vercel.app/',
    source: 'https://github.com/leenusdarnal/pixelcutout',
    visual: 'cutout',
    caseStudy: {
      category: 'Image tool · AI & manual modes',
      summary: 'A focused browser-based background remover with AI-assisted and manual colour-selection workflows for one image at a time.',
      description: 'PixelCutout works on one image at a time. AI mode uses MODNet for subject matting, while the advanced manual mode samples a background colour for removal. You can compare the result with the original and download a transparent PNG.',
      role: 'Independent project',
      highlights: ['AI subject removal with WebGPU and WASM paths', 'Manual colour removal with sampled-colour tolerance', 'Before/after comparison and transparent PNG export'],
      approach: ['AI model/runtime assets are loaded only after the user explicitly starts background removal; WebGPU is attempted first, with a WASM fallback.', 'Manual colour removal uses a local processing path and does not load the AI runtime or download model files.', 'The selected image is passed to a browser Web Worker for processing. Clean-profile runtime audit #51915537071 (26 December 2026) verified synthetic manual and AI result paths. Manual mode generated four same-origin requests. AI mode generated a decoded 64×64 result; it fetched 10 Hugging Face model/CDN assets and two jsDelivr ONNX Runtime WASM assets only after the user started removal, with no request bodies or unexpected third-party origins observed.'],
      constraints: ['The current release handles one image at a time; batch queues and ZIP export are out of scope.', 'Accepts PNG, JPEG and WebP images up to 20 MB, 16 megapixels and 10,000 pixels on either side.', 'MODNet is primarily designed for people and portraits and may be less reliable on pets, products, fine objects, glass and complex scenes.', 'The first AI run requires an internet connection for model/runtime downloads; manual colour removal works without downloading the AI model.'],
      privacy: 'The source README says image pixels stay in the browser and are passed to a local Web Worker. Clean-profile runtime audit #51915537071 (26 December 2026) verified synthetic manual and AI result paths. Manual mode used four same-origin requests with no request bodies. AI mode produced a decoded 64×64 result and made 17 requests, including 10 GETs for Hugging Face model assets and two GETs for ONNX Runtime WASM assets from jsDelivr after removal was started. No model-host requests occurred during initial page load; no request bodies or unexpected third-party origins were observed in the tested scenarios. Cache Storage and a service-worker scope were present; values and retention were not inspected. The observed source HEAD was feaa7aa4558457498e1a9e3905a5fba697982dd6, but the live deployment was not independently attested to that SHA. This is bounded synthetic-path evidence, not a guarantee of segmentation quality or a complete privacy certification.',
      faqs: [
        { question: 'Can I process a batch of images?', answer: 'No. The current release processes one image at a time. Batch queues and ZIP export are outside the documented product scope.' },
        { question: 'Which images can I use?', answer: 'The app accepts PNG, JPEG and WebP images up to 20 MB, 16 megapixels and 10,000 pixels on either side. Files outside those limits are rejected before full-resolution processing.' },
        { question: 'Does AI removal need an internet connection?', answer: 'The first AI run needs a connection to download the model and runtime assets after you start removal. Advanced manual colour removal does not load the AI model and works without downloading those model files.' },
        { question: 'Are my image pixels uploaded?', answer: 'The source README says image pixels stay in the browser and are passed to a local Web Worker. Clean-profile runtime audit #51915537071 (26 December 2026) verified a synthetic 64×64 manual and AI workflow: manual mode used four same-origin requests; AI mode fetched 10 Hugging Face model/CDN assets and two ONNX Runtime WASM assets from jsDelivr only after removal was started, then decoded a 64×64 result. No request bodies or unexpected third-party origins were observed, and no model-host requests occurred on initial page load. The audit does not retain payload contents, so this remains bounded evidence for the tested path, not a blanket guarantee for every image, route or deployment.' }
      ],
      previewImage: '/images/project-previews/pixelcutout.jpg',
      previewAlt: 'Live PixelCutout interface showing the AI background-removal action, manual colour-removal option and image selection area.',
      previewSourceUrl: 'https://pixelcutout-three.vercel.app/',
      previewSourceLabel: 'live application',
      previewWidth: 1440,
      previewHeight: 900
    }
  },
  {
    number: '00',
    lastCommitAt: '2026-12-11T17:26:11Z',
    lastCommitCheckedAt: '2026-12-26',
    lifecycle: 'live-app',
    lastVerifiedAt: '2026-12-15',
    verificationNote: 'Read-only browser interaction check on 2026-12-15 opened the Fretboard Explorer and verified Find a note mode, note selection, hint/reveal/next controls and fret-position buttons. No profile, progress, microphone or saved data was used.',
    updates: [{ date: '2026-12-11', summary: 'Merge pull request #326 from leenusdarnal/docs/curriculum-v1-0-19-mapping-register', url: 'https://github.com/leenusdarnal/guitarlab/commit/c6d69797133ca49c9dad6ceb30376968e9668c00' }],
    slug: 'guitarlab',
    categories: ['svelte'],
    name: 'GuitarLab',
    type: 'GUITAR LEARNING · PRACTICE APP',
    description: 'Follow a structured guitar curriculum, plan practice and explore interactive music tools in a mobile-friendly, local-first workspace.',
    audience: 'Guitar learners who want a structured learning path and a private practice history on their own device.',
    firstAction: 'Create a local learner profile, choose a lesson from the curriculum and start a guided practice session.',
    stack: ['SvelteKit', 'Svelte 5', 'TypeScript', 'Tailwind CSS 4', 'Cloudflare Workers', 'Drizzle / D1'],
    features: ['152 versioned lesson records', 'Local lesson progress and practice history', 'Fretboard, chord, tuner and ear-training tools'],
    live: 'https://guitarlab.leenusdarnal.workers.dev/',
    source: 'https://github.com/leenusdarnal/guitarlab',
    visual: 'guitar',
    caseStudy: {
      previewImage: '/images/project-previews/guitarlab.jpg',
      previewAlt: 'GuitarLab learning dashboard with daily lesson and practice recommendations.',
      previewWidth: 1440,
      previewHeight: 900,
      category: 'Education · Guitar learning and practice',
      summary: 'A local-first guitar-learning workspace combining a structured curriculum, guided lessons, practice planning and interactive music tools.',
      description: 'GuitarLab brings a structured guitar curriculum and day-to-day practice into one mobile-friendly workspace. Learners can work through lessons, resume checkpoints, record practice sessions, review progress and use a fretboard explorer, chord tools, tuner and ear training. Learner profiles and practice history are designed to stay in browser-local storage rather than being synced to a cloud learner-data store.',
      role: 'Independent project',
      highlights: ['152 lesson records across a two-year core curriculum and optional specialisations', 'Local learner profiles, lesson checkpoints, completion and practice history', 'Practice planner, fretboard explorer, chord tools, tuner and ear training', 'Responsive offline app shell with export, restore and reset workflows'],
      approach: [
        'SvelteKit, Svelte 5, TypeScript and Tailwind CSS 4 provide the application structure; the app is deployed to a Cloudflare Workers runtime.',
        'The versioned curriculum contains 152 lesson records: 52 weeks in Year 1, 52 weeks in Year 2 and four optional 12-week Year 3+ specialisations.',
        'Learner profiles and practice history are stored in browser-local IndexedDB. Lesson completion, practice activity and demonstrated skill evidence are treated as separate signals.',
        'Interactive music tools use the Web Audio API and MediaDevices. Microphone input is designed to start only after explicit user action and to be processed locally by default.',
        'The optional account layer uses a dedicated Cloudflare D1 database for identity and session data only; it does not enable cloud learner-data synchronisation.'
      ],
      constraints: [
        'The existence of a lesson record or successful schema validation does not mean its teaching has completed human musical review.',
        'Account code is present, but production account activation remains gated on database migrations, credentials and identity-provider configuration.',
        'Cloud learner-data synchronisation is not enabled; learner profiles and practice history remain browser-local.',
        'The repository has not selected an open-source licence. Public visibility does not automatically grant reuse permission.'
      ],
      nextSteps: [
        'Continue the documented curriculum audit and remediation process before describing every lesson as fully human-reviewed.',
        'Keep optional account activation and any future cloud learner-data sync behind explicit production, privacy and security acceptance gates.'
      ],
      privacy: 'The repository documents browser-local IndexedDB for learner profiles and practice history, explicit user action before microphone access, and local audio processing by default. The dedicated production D1 databases are described as identity/session stores, not learner-data sync stores; cloud learner-data synchronisation is not enabled. This summary reflects repository documentation and design decisions, not an independent clean-profile network or storage certification.',
      faqs: [
        { question: 'Is learner progress synced to the cloud?', answer: 'No. The documented current design stores learner profiles and practice history in browser-local IndexedDB. Cloud learner-data synchronisation is not enabled.' },
        { question: 'Does GuitarLab listen through my microphone automatically?', answer: 'The project principles require microphone input to start only after explicit user action and to be processed locally by default. Browser microphone permission is therefore tied to a user-started audio feature, not background listening.' },
        { question: 'Have all 152 lessons been musically reviewed?', answer: 'The repository explicitly warns that a lesson record existing or passing schema validation does not by itself mean its teaching has completed human musical review. Curriculum audit and remediation remain tracked work.' },
        { question: 'Can I create an account?', answer: 'Optional email/password and Google/GitHub OAuth code is present, but production account activation remains gated on database migrations, credentials and provider configuration. Accounts do not enable cloud learner-data synchronisation.' }
      ]
    }
  },
  {
    number: '00',
    lastCommitAt: '2026-12-23T09:10:48Z',
    lastCommitCheckedAt: '2026-12-26',
    lifecycle: 'guide',
    lastVerifiedAt: '2026-12-15',
    verificationNote: 'GitHub Pages documentation destination was loaded; repository Markdown remains the canonical source.',
    updates: [{ date: '2026-12-23', summary: 'fix: avoid opacity animation reducing text contrast (#175)', url: 'https://github.com/leenusdarnal/ForgeKit/commit/beeefcb3349506c6de33624fb88b0365042e92c38bf9c0edbfc7a95c51963e89' }, { date: '2026-12-14', summary: 'Merge pull request #84 from leenusdarnal/fix/site-favicon-lighthouse-console', url: 'https://github.com/leenusdarnal/ForgeKit/commit/c002cbd286eb3b8e80afa1fbf2655978d9a58155dfa2f127309f6cb4dbf86d56' }],
    slug: 'forgekit',
    categories: [],
    name: 'ForgeKit',
    type: 'ENGINEERING GUIDE · AI-ASSISTED DEVELOPMENT',
    description: 'A language-agnostic, guide-first project-starting methodology for building software with AI agents: scope work, document decisions, verify changes and maintain projects with evidence.',
    audience: 'Developers and teams who want a repeatable, technology-neutral way to work with AI coding agents.',
    firstAction: 'Start with the Product Charter, then follow the First Project Workflow and adapt the project brief and agent instructions.',
    stack: ['Markdown', 'Agent skills', 'Reusable templates', 'Optional MCP guidance'],
    features: ['End-to-end project lifecycle guidance', 'Five reusable agent skills', 'Quality gates, templates and cross-agent guidance'],
    live: 'https://leenusdarnal.github.io/ForgeKit/',
    source: 'https://github.com/leenusdarnal/ForgeKit',
    visual: 'forgekit',
    caseStudy: {
      category: 'Engineering methodology · AI-assisted development',
      summary: 'A language-agnostic project-starting guide that helps people and AI agents move from an idea to a scoped, documented, tested and maintainable software project.',
      previewImage: '/images/project-previews/forgekit.jpg',
      previewWidth: 1440,
      previewHeight: 900,
      description: 'ForgeKit is intentionally guide-first. It provides a reusable project lifecycle, agent operating instructions, quality standards, skills and copy-ready templates. It is not an application scaffold, framework starter or prescribed technology stack. The canonical guidance lives in the repository; its optional documentation website is a presentation layer.',
      role: 'Independent open-source project',
      highlights: ['Repeatable discovery-to-maintenance workflow', 'Five skills for research, spec-driven development, debugging, production review and threat modelling', 'Copy-ready briefs, agent instructions, specifications, decisions, verification and handover templates', 'Evidence-led quality gates and cross-agent portability guidance'],
      approach: ['Begin with the Product Charter and First Project Workflow; use the full starter guide when deeper lifecycle detail is needed.', 'Trace outcomes through requirements, acceptance criteria, implementation slices, tests and evidence.', 'Choose only the skills and optional integrations relevant to the project; ForgeKit does not require a provider, account or paid service.', 'Treat repository Markdown as the source of truth; the documentation website is a searchable presentation layer.'],
      constraints: ['ForgeKit is a methodology and documentation toolkit, not a runnable application or code generator.', 'It does not promise bug-free software; it provides practices for reducing avoidable mistakes and exposing uncertainty.', 'The documentation website is published to GitHub Pages at https://leenusdarnal.github.io/ForgeKit/ from the ForgeKit repository workflow.'],
      nextSteps: ['Continue validating the workflow across real owner projects and supported AI coding agents.', 'Keep templates, skills and quality gates aligned as the methodology evolves.']
    }
  },
  {
    number: '00',
    lastCommitAt: '2026-12-25T08:52:20Z',
    lastCommitCheckedAt: '2026-12-26',
    lifecycle: 'early-access',
    lastVerifiedAt: '2026-12-15',
    verificationNote: 'Workspace rechecked 2026-12-15: 18-tool landing page, local-file messaging, available/planned labels and empty-state navigation observed; no file selected or transformation run. File-processing fidelity and operation-level network behaviour remain unverified.',
    updates: [{ date: '2026-12-25', summary: 'test(privacy): cover all 16 local PDF smoke workflows', url: 'https://github.com/leenusdarnal/pdf-utils/commit/7e0c3c1e5b8f6a0721d011d1cc612387bb7aa61c' }, { date: '2026-12-12', summary: 'Fix PDF validation size limit handling', url: 'https://github.com/leenusdarnal/pdf-utils/commit/709bcd5886c88b58ce1c140e63a94f18bebd50de' }],
    slug: 'pdf-utils',
    categories: ['client-compute', 'svelte'],
    name: 'PDF Utils',
    type: 'PDF WORKSPACE · EARLY ACCESS',
    description: 'View, organize, convert, compare and protect PDF files in your browser. Workspaces require local files; feature maturity and document fidelity remain under verification.',
    audience: 'People who need a browser-based workspace for reading and common PDF operations.',
    firstAction: 'Open the workspace, choose a local PDF (or images for Images to PDF), then select a tool. Processing controls stay disabled until the required files are selected.',
    stack: ['SvelteKit 3', 'Svelte 5', 'TypeScript', 'PDF.js', 'pdf-lib', 'Tesseract.js', 'qpdf · WebAssembly'],
    features: ['PDF viewing, search and page organization', 'Merge, split, convert and compress', 'Compare, repair, OCR and password tools'],
    live: 'https://leenusdarnal.github.io/pdf-utils/',
    source: 'https://github.com/leenusdarnal/pdf-utils',
    visual: 'pdfutils',
    caseStudy: {
      previewImage: '/images/project-previews/pdf-utils.jpg',
      previewAlt: 'PDF Utils landing page with the local document upload workspace.',
      previewWidth: 1440,
      previewHeight: 900,
      category: 'PDF workspace · Early access',
      summary: 'A browser-based PDF workspace with a viewer and local document workflows for organizing, converting, comparing and protecting files. The viewer is still labelled an MVP in progress, and final release verification remains open.',
      description: 'PDF Utils brings a range of document workflows into a browser workspace. The deployed interface exposes a PDF viewer, page organization, merge and split, image/PDF conversion, compression, text extraction, English searchable OCR, comparison, conservative repair, password protection and authorized unlocking. Tool workspaces begin in an empty state and require the relevant local file or files before processing controls activate.',
      role: 'Independent project',
      highlights: [
        'Continuous PDF viewing, local text search, selectable text and document information',
        'Page organization, merge and page-range splitting',
        'PDF-to-image, image-to-PDF, compression and embedded-image extraction',
        'English searchable OCR and TXT/Markdown text export',
        'Page-by-page text and visual comparison plus conservative structural repair',
        'AES-256 protection and password-based unlocking for files the user is authorized to open',
        'Advanced workspace for crop, resize, supported forms, metadata, bookmarks and batch workflows'
      ],
      approach: [
        'The deployed interface labels the viewer “MVP in progress” and exposes tool-specific empty states. Most workflows require local file selection before their processing controls become active.',
        'The repository documents PDF.js for rendering, pdf-lib for PDF operations and a pinned qpdf WebAssembly path for password protection and authorized unlocking.',
        'The README and source-level audit describe core document workflows as browser-local. The route inspection verified empty states only; operation-level network traces during actual file processing remain pending.'
      ],
      constraints: [
        'The live homepage explicitly labels Annotate as Planned. Annotation is therefore not advertised here as an available user workflow, even though the repository feature documentation describes annotation implementation.',
        'The release checklist still says NOT READY FOR FINAL SIGN-OFF. Real-world fixture coverage, independent-reader fidelity checks and manual platform verification remain open.',
        'Searchable OCR is English-only; handwriting, low-resolution scans and non-English content may be inaccurate or unsupported.',
        'Compression is intentionally lossy. Cropping changes the visible CropBox and does not erase hidden content.',
        'Secure redaction is not implemented. A black rectangle, crop or overlay must not be treated as redaction.',
        'Encrypting or decrypting a PDF can invalidate digital-signature validation on the resulting copy; the selected source file remains unchanged.',
        'Actual Safari, physical Android/iOS, keyboard-only and screen-reader verification remain outstanding.'
      ],
      nextSteps: [
        'Complete operation-level smoke tests with representative, non-sensitive PDF fixtures and verify exported files in independent PDF readers.',
        'Reconcile the public Annotate status with the repository feature documentation before changing its availability label.',
        'Complete manual keyboard, screen-reader, Safari and physical-device verification.'
      ],
      privacy: 'The PDF Utils README states that core document workflows run locally in the browser and that PDF files are not uploaded to an application server. Its source-level audit documents the reviewed runtime boundaries, but the homepage review did not submit files or exercise transformations. A clean-profile network trace during representative import, processing and export workflows is still pending, so this is not an independent runtime privacy certification.',
      disclaimer: 'Early access: the deployed interface labels the viewer as an MVP in progress, and the project release checklist is not signed off. Secure redaction is unavailable. Do not use visual overlays or cropping to conceal sensitive content.'
    }
  },
  {
    number: '00',
    lastCommitAt: '2026-12-23T01:17:12Z',
    lastCommitCheckedAt: '2026-12-26',
    lifecycle: 'research-preview',
    lastVerifiedAt: '2026-12-15',
    verificationNote: 'Public landing, archive and record detail were inspected; archive completeness and operational gates remain open.',
    updates: [{ date: '2026-12-23', summary: 'feat: add safe fingerprinting runtime telemetry (#112)', url: 'https://github.com/leenusdarnal/sikkim-gazette-research-desk/commit/a2bb87f6f8e9bf74acb7d55c4a2db3f3caf0aede' }, { date: '2026-12-12', summary: 'Harden Gazette PDF archive failure classification', url: 'https://github.com/leenusdarnal/sikkim-gazette-research-desk/commit/6b1597afe99aeca6e77d34abb50a071cd3261c1e' }],
    slug: 'gazette-desk',
    categories: ['svelte', 'full-stack'],
    name: 'Gazette Desk',
    type: 'PUBLIC RESEARCH PREVIEW · SIKKIM GAZETTES',
    description: 'Search live official Gazette listings and browse an indexed archive of Gazette metadata, with record pages linking back to original Government PDFs.',
    audience: 'Researchers, journalists, students and residents looking for Sikkim Gazette records and official source documents.',
    firstAction: 'Search the live official portal or open the indexed archive to browse metadata records and follow the original PDF source.',
    stack: ['SvelteKit 3', 'Svelte 5', 'TypeScript', 'Neon PostgreSQL', 'Drizzle ORM'],
    features: ['Live official-portal search', 'Indexed metadata archive and record pages', 'Direct links to original official Gazette PDFs'],
    live: 'https://gazette-desk.vercel.app/',
    source: 'https://github.com/leenusdarnal/sikkim-gazette-research-desk',
    visual: 'gazette',
    caseStudy: {
      previewImage: '/images/project-previews/gazette-desk.jpg',
      previewAlt: 'Gazette Desk search page with Gazette archive and official source options.',
      previewWidth: 1440,
      previewHeight: 900,
      category: 'Public research preview · Government records',
      summary: 'An independent research interface for discovering Sikkim Government Gazette records, browsing indexed metadata and following each record to its original official PDF.',
      description: 'Gazette Desk combines live search against the official Gazette portal with a separately indexed metadata archive. Archive records provide stable detail pages, provenance information and links to the original Government PDF. It is a research aid, not an official government service or a substitute for reading the complete Gazette.',
      role: 'Independent research project · Public preview',
      highlights: ['Live official-portal search', 'Filterable metadata archive and stable detail pages', 'Source attribution and citation controls', 'Direct links to original official Gazette PDFs'],
      approach: [
        'The persistent archive is metadata-only: it stores listing metadata, official PDF URLs, fingerprints, file sizes and provenance relationships, not PDF binaries or extracted document text.',
        'The archive search covers metadata fields. It does not provide archive-wide full-text search or page-level snippets.',
        'The browser PDF reader can inspect an opened source document; bounded OCR is user-initiated and local to the browser.',
        'A read-only browser review verified public access to the search landing page, indexed archive and one record detail with an official-domain PDF link.'
      ],
      constraints: [
        'Gazette Desk is an independent research interface, not an official Government of Sikkim website. The original Gazette PDF is the authoritative source.',
        'The browser-visible archive showed 1,567 indexed records across 79 pages, spanning records listed from 04 Sep 2023 to 27 Nov 2026 during the 15 Dec 2026 inspection. This is an observed index count, not proof of historical completeness.',
        'Historical ingestion reconciliation and PDF fingerprint coverage remain open; do not describe the archive as complete.',
        'Backup/restore rehearsal, independent security review, monitoring ownership, browser/device/accessibility QA and further operational release gates remain outstanding.',
        'Archive and detail pages currently use noindex,nofollow pending the public-access decision and indexing policy review.'
      ],
      nextSteps: [
        'Reconcile indexed metadata and ingestion progress against the official portal; publish coverage dates and known gaps when evidence is available.',
        'Complete and document backup/restore rehearsal, fingerprint coverage, monitoring ownership and independent security review.',
        'Complete browser, physical-device and assistive-technology verification before claiming broad compatibility.'
      ],
      disclaimer: 'Public research preview approved by the project owner. Gazette Desk is not an official Government of Sikkim website and does not certify that its indexed archive is complete. Always open and verify the complete original Gazette PDF on the official Government portal before relying on a record.',
      privacy: 'The repository documents a metadata-only persistent archive; official PDF binaries and extracted PDF text are not stored in the archive database. Browser PDF inspection and bounded OCR are described as user-initiated local operations. This homepage review did not submit search terms, inspect network traffic during PDF viewing or independently certify data handling.'
    }
  },
];

// Snapshot of each repository's latest default-branch commit; refresh during catalogue audits.
export const projects: readonly ProjectRecord[] = [...projectRecords]
  .sort((a, b) => Number(b.slug === 'forgekit') - Number(a.slug === 'forgekit') || Date.parse(b.lastCommitAt) - Date.parse(a.lastCommitAt))
  .map((project, index) => ({ ...project, number: String(index + 1).padStart(2, '0') }));

