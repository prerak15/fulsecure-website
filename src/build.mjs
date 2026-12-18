// Builds the static site into ./site — run with `npm run build`.
import { mkdir, writeFile, rm, cp } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from './site.mjs';
import { page, crumbs } from './layout.mjs';
import * as P from './pages.mjs';
import { pospAbout, pospRegister } from './posp.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'site');

const pages = []; // [path, html, priority]
const add = (path, html, priority) => pages.push([path, html, priority]);

add('/', P.home(), '1.0');
add('/about-us/', P.about(), '0.8');
add('/contact-us/', P.contact(), '0.8');
add('/career/', P.career(), '0.6');
add('/claim-advocacy/', P.claims(), '0.8');
add('/posp/', pospAbout(), '0.9');
add('/posp/register/', pospRegister(), '0.9');
add('/private-clients/', P.hub('private-clients'), '0.9');
add('/commercial/', P.hub('commercial'), '0.9');
for (const p of P.PRIVATE_PRODUCTS) add(`/private-clients/${p.slug}/`, P.product('private-clients', p), '0.7');
for (const p of P.COMMERCIAL_PRODUCTS) add(`/commercial/${p.slug}/`, P.product('commercial', p), '0.7');
add('/privacy-policy/', P.privacy(), '0.3');
add('/disclaimer/', P.disclaimer(), '0.3');
add('/grievance-redressal-policy/', P.grievance(), '0.3');

await rm(out, { recursive: true, force: true });
await cp(join(root, 'assets'), join(out, 'assets'), { recursive: true });

for (const [path, html] of pages) {
  const file = join(out, path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

const notFound = page({
  path: '/404', title: 'Page not found', description: 'This page does not exist.',
  body: `<section class="page-hero"><div class="wrap">${crumbs([['Home', '/'], ['Page not found']])}<h1>This page isn't here.</h1><p class="lead">The link may be old or mistyped. Try the <a href="/">home page</a>, <a href="/private-clients/">Private Clients</a>, <a href="/commercial/">Commercial</a> or <a href="/contact-us/">contact us</a>.</p></div></section>`,
});
await writeFile(join(out, '404.html'), notFound);

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([path, , pr]) => `  <url><loc>${SITE.url}${path}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`;
await writeFile(join(out, 'sitemap.xml'), sitemap);
await writeFile(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

console.log(`Built ${pages.length} pages into site/ for ${SITE.url}`);
if (SITE.url.includes('example.com')) console.log('Note: set SITE_URL to the live domain so canonical links and the sitemap are correct.');
