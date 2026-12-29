import { personalSpaceConfig } from '../../lib/personal-space.config';
import { projects } from '../../lib/projects';

export const prerender = true;

/** @param {string} value */
function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function GET() {
  const origin = new URL(personalSpaceConfig.site.url).origin;
  const locations = [
    origin + '/',
    ...projects.map(({ slug }) => origin + '/projects/' + encodeURIComponent(slug) + '/')
  ];
  const entries = locations
    .map((location) => '  <url>\n    <loc>' + escapeXml(location) + '</loc>\n  </url>')
    .join('\n');
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries + '\n' +
    '</urlset>\n';

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8'
    }
  });
}
