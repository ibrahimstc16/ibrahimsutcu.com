// @ts-check
// src/ -> depo kökü. GitHub Pages ana dalın kökünü yayınladığı için çıktı köke yazılır.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { site, routes, media } from '../src/site.mjs';
import { pages } from '../src/pages.mjs';
import { layout } from '../src/layout.mjs';

const root = join(import.meta.dirname, '..');
/** @param {string} p @param {string} s */
const write = (p, s) => { const f = join(root, p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, s); };
/** @param {string} s */
const hash = (s) => createHash('sha256').update(s).digest('hex').slice(0, 8);

for (const d of ['amazon-fba', 'projeler', 'yolculugum', 'iletisim', 'en']) rmSync(join(root, d), { recursive: true, force: true });

const css = readFileSync(join(root, 'src/styles.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n+/g, '\n').trim();
const js = readFileSync(join(root, 'src/main.js'), 'utf8');
write('assets/site.css', css);
write('assets/site.js', js);
const v = { css: hash(css), js: hash(js) };

let n = 0;
for (const l of /** @type {const} */ (['tr', 'en'])) {
  for (const p of pages(l)) { write(`${routes[p.key][l]}index.html`, layout(p, l, v)); n++; }
}
write('404.html', layout({
  key: '404', title: `Sayfa bulunamadı | ${site.name}`, description: '', ogTitle: '', ogArt: '',
  body: `<section class="wrap lost"><h1>Bu sayfa burada değil</h1><p class="big">Adres değişmiş ya da yanlış yazılmış olabilir. <a href="/">Ana sayfaya dönebilir</a> ya da <a href="${routes.projects.tr}">projelere bakabilirsiniz</a>.</p><p lang="en">This page isn’t here. <a href="/en/">Go to the English home page</a>.</p></section>`,
}, 'tr', v));

const urls = Object.values(routes).flatMap((r) => [r.tr, r.en].map((u) => `<url><loc>${site.origin}${u}</loc><lastmod>${site.updated}</lastmod><xhtml:link rel="alternate" hreflang="tr" href="${site.origin}${r.tr}"/><xhtml:link rel="alternate" hreflang="en" href="${site.origin}${r.en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${site.origin}${r.tr}"/></url>`));
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.origin}/sitemap.xml\n`);
write('site.webmanifest', `${JSON.stringify({ name: site.name, short_name: site.name, start_url: '/', display: 'browser', background_color: '#F1F4F4', theme_color: '#F1F4F4', icons: [192, 512].map((s) => ({ src: `/assets/icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png' })) }, null, 2)}\n`);
console.log(`${n} sayfa ve 404 yazıldı.`);
if (media.film.enabled && !existsSync(join(root, media.film.src))) console.warn(`UYARI: ${media.film.src} yok. Yayından önce npm run media çalıştırın.`);
