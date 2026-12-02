// Mapa del sitio para Google: las páginas públicas. /logos y /marca son internas y quedan fuera.
import { yaguiUrco, cacao, boletos, cities } from '../data/site';

const site = 'https://automatiza.ec';
const pages = [
  { path: '/', priority: '1.0' },
  { path: '/casos', priority: '0.8' },
  ...cities.map((c) => ({ path: `/${c.slug}`, priority: '0.8' })),
  { path: yaguiUrco.href, priority: '0.7' },
  { path: cacao.href, priority: '0.7' },
  { path: boletos.href, priority: '0.7' },
  { path: '/privacidad', priority: '0.2' },
];

export function GET() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${site}${p.path}</loc><lastmod>${lastmod}</lastmod><priority>${p.priority}</priority></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
