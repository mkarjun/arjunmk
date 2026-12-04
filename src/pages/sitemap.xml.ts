import type { APIRoute } from 'astro';
import { SITE, ROUTES } from '../data/profile';
import { getArticles, lastContentDate } from '../lib/articles';

// Pages that list articles change when a new post comes in from the feed.
const FEED_PAGES = new Set(['/', '/writing/']);

export const GET: APIRoute = async () => {
  const fresh = lastContentDate(await getArticles());
  const urls = ROUTES.map(
    (r) =>
      `  <url>\n    <loc>${SITE.url}${r.path}</loc>\n    <lastmod>${FEED_PAGES.has(r.path) ? fresh : SITE.lastUpdated}</lastmod>\n  </url>`,
  ).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
