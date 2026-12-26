<script>
  let { project } = $props();
  let copied = $state(false);
  let copyStatus = $state('');
  /** @type {Map<string, string[]>} */
  const architecture = new Map([
    ['pixelforge-studio', ['Browser-based image editing with a canvas-oriented workflow.', 'Published features include layers, masks, selection tools, editable text and local .pfs project files.', 'Offline-first behaviour and local autosaves are described in the project notes. Runtime details such as WebGPU, ONNX or worker isolation are not asserted here.']],
    ['meshspace', ['SvelteKit, Svelte 5, TypeScript, Tailwind CSS 4 and Three.js viewer.', 'The live homepage check verified public sample switching, preset opening, orbit/zoom, camera views and model inspection.', 'The repository documents local model processing and IndexedDB storage; runtime network/storage certification has not been completed.']],
    ['sikkim-government-salary-calculator', ['Standalone browser reference calculator built with JavaScript, HTML and CSS.', 'Estimates gross pay, common deductions and in-hand salary.', 'It is an independent estimate tool, not an official Government of Sikkim calculator.']],
    ['pixelcutout', ['SvelteKit application using Transformers.js and ONNX Runtime.', 'Published features include AI and no-AI removal modes, local erase/restore tools and PNG, JPEG and WebP export.', 'The homepage describes local image handling; exact model/provider selection is not specified here.']],
    ['pdf-utils', ['SvelteKit + Svelte 5 PDF workspace using PDF.js, pdf-lib and a qpdf WebAssembly path.', 'The deployed interface exposes local-file empty states for viewing, organizing, merge/split, conversion, compression, OCR, comparison, repair and password tools.', 'The viewer is labelled an MVP in progress; Annotate is marked Planned, and the release checklist remains unsigned.']],
    ['gazette-desk', ['Independent SvelteKit research interface for Sikkim Government Gazette records.', 'Combines live official-portal search with a metadata-only indexed archive; archive search is not full-text PDF search.', 'Public preview approved by the owner. Archive completeness, fingerprint coverage, backups and independent security review remain open.']]
  ]);
  async function copyClone() {
    const command = 'git clone ' + project.source + '.git';
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(command);
      else {
        const field = document.createElement('textarea');
        field.value = command;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.append(field);
        field.select();
        const ok = document.execCommand('copy');
        field.remove();
        if (!ok) throw new Error('Clipboard unavailable');
      }
      copied = true;
      copyStatus = 'Clone command copied to clipboard.';
      setTimeout(() => {
        copied = false;
        copyStatus = '';
      }, 1800);
    } catch {
      copied = false;
      copyStatus = 'Could not copy the clone command. Open Source Code to copy the repository URL manually.';
    }
  }
</script>

<div class="project-actions mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm">
  {#if project.live}<a href={project.live} target="_blank" rel="noopener noreferrer" class="project-action-link project-action-primary inline-flex min-h-11 items-center font-semibold text-[var(--accent)] hover:underline">{project.slug === 'forgekit' ? 'Read Guide ↗' : project.slug === 'meshspace' ? 'Open Viewer ↗' : project.slug === 'pdf-utils' ? 'Open Workspace ↗' : project.slug === 'gazette-desk' ? 'Search Gazettes ↗' : 'Launch App ↗'}</a>{/if}
  {#if project.slug === 'forgekit'}
    <a href="https://github.com/leenusdarnal/ForgeKit/blob/main/AGENTS.md" target="_blank" rel="noopener noreferrer" class="project-action-link project-action-secondary inline-flex min-h-11 items-center font-semibold text-[var(--muted)] hover:text-[var(--ink)]" aria-label="Read ForgeKit AGENTS.md agent instructions">AGENTS.md ↗</a>
  {/if}
  <a href={project.source} target="_blank" rel="noopener noreferrer" class="project-action-link project-action-secondary inline-flex min-h-11 items-center font-semibold text-[var(--muted)] hover:text-[var(--ink)]">Source Code ↗</a>
  <a href={"/projects/" + project.slug + "/"} class="project-action-link project-action-secondary inline-flex min-h-11 items-center font-semibold text-[var(--muted)] hover:text-[var(--ink)]">Project Notes ↗</a>
  <button type="button" class="clone-button project-action-secondary min-h-11" onclick={copyClone} aria-label="Copy git clone command" title="Copy git clone command">
    {#if copied}
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true"><path d="m4.5 10.2 3.4 3.3 7.6-7.4" /></svg>
      <span>Copied!</span>
    {:else}
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true"><rect x="7.25" y="3.25" width="9.5" height="11.5" rx="1.5" /><path d="M4.25 6.25v9.5a1.5 1.5 0 0 0 1.5 1.5h8" /></svg>
      <span>Clone</span>
    {/if}
  </button>
  <span class="sr-only" aria-live="polite" aria-atomic="true">{copyStatus}</span>
</div>
<details class="architecture-drawer mt-4">
  <summary aria-label={"Inspect Architecture for " + project.name}>Inspect Architecture <span class="architecture-toggle" aria-hidden="true">＋</span></summary>
  <ul>
    {#each architecture.get(project.slug) ?? ['Project implementation details have not yet been documented.'] as item}
      <li>{item}</li>
    {/each}
  </ul>
</details>
