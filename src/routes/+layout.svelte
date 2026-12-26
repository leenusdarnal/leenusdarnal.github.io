<script>
  import '../app.css';
  import interRegularUrl from '@fontsource/inter/files/inter-latin-400-normal.woff2?url';
  import interSemiboldUrl from '@fontsource/inter/files/inter-latin-600-normal.woff2?url';
  import interBoldUrl from '@fontsource/inter/files/inter-latin-700-normal.woff2?url';
  import firaCodeRegularUrl from '@fontsource/fira-code/files/fira-code-latin-400-normal.woff2?url';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="preload" href={interRegularUrl} as="font" type="font/woff2" crossorigin="anonymous" />
  <link rel="preload" href={interSemiboldUrl} as="font" type="font/woff2" crossorigin="anonymous" />
  <link rel="preload" href={interBoldUrl} as="font" type="font/woff2" crossorigin="anonymous" />
  <link rel="preload" href={firaCodeRegularUrl} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

{@render children()}
