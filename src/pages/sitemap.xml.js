// Sitemap for Google/Bing, rebuilt on every deploy from the car list.
import { SITE, carPages } from '../lib/site.js';

export function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [['/', '1.0', 'weekly'], ['/pricelist.html', '0.6', 'monthly'],
    ...carPages.map(c => '/' + c.slug + '.html').sort().map(u => [u, '0.8', 'weekly'])];
  const body = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map(([u, p, c]) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod><changefreq>${c}</changefreq><priority>${p}</priority></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
