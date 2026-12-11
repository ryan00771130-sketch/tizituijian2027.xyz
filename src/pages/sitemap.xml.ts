import type { APIRoute } from 'astro';
import { AIRPORTS_DATA, CLASH_PAIRS } from '../registry/airports-data';
import { KNOWLEDGE_ARTICLES } from '../registry/knowledge-articles';

const SITE = 'https://tizituijian2027.xyz';

export const GET: APIRoute = () => {
  const staticPaths = [
    '/',
    '/recommend/',
    '/ranking/',
    '/value/',
    '/reviews/',
    '/coupons/',
    '/alerts/',
    '/ai-network/',
    '/clients/',
    '/tutorials/',
    '/troubleshooting/',
    '/wiki/',
    '/tools/',
    '/vs/',
    '/methodology/',
  ];

  const reviewPaths = AIRPORTS_DATA.map((a) => `/reviews/${a.slug}/`);
  const vsPaths = CLASH_PAIRS.map((p) => `/vs/${p.slug}/`);
  const articlePaths = KNOWLEDGE_ARTICLES.map(
    (art) => `/article/${art.category}/${art.slug}/`
  );

  const allPaths = [...staticPaths, ...reviewPaths, ...vsPaths, ...articlePaths];
  const lastmod = '2027-01-15';

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPaths
  .map(
    (path) => `  <url>
    <loc>${SITE}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${path === '/' ? 'daily' : 'weekly'}</changefreq>
    <priority>${path === '/' ? '1.0' : path.startsWith('/reviews/') ? '0.9' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
