// @ts-check
import { site, routes } from './site.mjs';
/** @typedef {import('./site.mjs').Lang} Lang */

const nav = /** @type {const} */ ([['fba', 'Amazon FBA', 'Amazon FBA'], ['projects', 'Projeler', 'Projects'], ['journey', 'Yolculuğum', 'My journey'], ['contact', 'İletişim', 'Contact']]);

/** @param {string} s */
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

/** @param {string} key @param {Lang} l */
export const ogPath = (key, l) => `/assets/og/${l}-${key}.jpg`;

/** @param {import('./pages.mjs').Page} p @param {Lang} l @param {{css:string,js:string}} v */
export function layout(p, l, v) {
  const tr = l === 'tr';
  const other = tr ? 'en' : 'tr';
  const lost = p.key === '404';
  const url = lost ? '' : site.origin + routes[p.key][l];
  const isProject = !lost && routes[p.key].tr.startsWith('/projeler/') && p.key !== 'projects';
  const links = nav.map(([k, a, b]) => {
    const cur = p.key === k ? ' aria-current="page"' : isProject && k === 'projects' ? ' aria-current="true"' : '';
    return `<a href="${routes[k][l]}"${cur}>${tr ? a : b}</a>`;
  });
  const person = `${site.origin}/#person`;
  const graph = [
    { '@type': 'WebSite', '@id': `${site.origin}/#website`, url: `${site.origin}/`, name: site.name, inLanguage: ['tr', 'en'], publisher: { '@id': person } },
    { '@type': 'Person', '@id': person, name: site.name, alternateName: 'Ibrahim Sutcu', url: `${site.origin}/`, email: site.email, sameAs: [site.linkedin], homeLocation: { '@type': 'City', name: 'Bursa' }, knowsAbout: ['Amazon FBA', tr ? 'Online Arbitrage ile ürün tedariği' : 'Online arbitrage sourcing', tr ? 'Yazılım geliştirme' : 'Software development'] },
    { '@type': 'WebPage', '@id': `${url}#page`, url, name: p.title, description: p.description, inLanguage: l, isPartOf: { '@id': `${site.origin}/#website` }, about: { '@id': person } },
  ];
  const seo = lost ? '<meta name="robots" content="noindex">' : `<meta name="description" content="${attr(p.description)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="tr" href="${site.origin}${routes[p.key].tr}">
<link rel="alternate" hreflang="en" href="${site.origin}${routes[p.key].en}">
<link rel="alternate" hreflang="x-default" href="${site.origin}${routes[p.key].tr}">
<meta property="og:type" content="website"><meta property="og:site_name" content="${site.name}"><meta property="og:locale" content="${tr ? 'tr_TR' : 'en_US'}">
<meta property="og:title" content="${attr(p.title)}"><meta property="og:description" content="${attr(p.description)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${site.origin}${ogPath(p.key, l)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${attr(p.ogTitle)}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;
  return `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
${p.key === 'home' && tr ? `<meta name="yandex-verification" content="${site.yandex}">\n` : ''}${seo}
<meta name="theme-color" content="${p.cls === 'home' || p.cls === 'fba' ? '#000D17' : '#F1F4F4'}">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/schibsted-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/schibsted-grotesk-latin-ext-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<script>document.documentElement.className='js'</script>
<link rel="stylesheet" href="/assets/site.css?v=${v.css}">
<script src="/assets/site.js?v=${v.js}" defer></script>
</head>
<body class="${p.cls ?? ''}">
<a class="skip" href="#main">${tr ? 'İçeriğe geç' : 'Skip to content'}</a>
<header class="wrap top">
  <a class="brand" href="${routes.home[l]}"${p.key === 'home' ? ' aria-current="page"' : ''}>${site.name}</a>
  <nav aria-label="${tr ? 'Ana menü' : 'Main'}">${links.join('')}</nav>
  <div class="lang">${['tr', 'en'].map((x) => {
    const name = `${x.toUpperCase()}<span class="sr"> ${x === 'tr' ? 'Türkçe' : 'English'}</span>`;
    return x === l ? `<span class="cur">${name}</span>` : `<a href="${lost ? routes.home[other] : routes[p.key][other]}" hreflang="${x}" lang="${x}">${name}</a>`;
  }).join('')}</div>
  <button type="button" class="btn small burger" aria-haspopup="dialog" aria-controls="menu" aria-expanded="false">${tr ? 'Menü' : 'Menu'}</button>
</header>
<dialog id="menu" aria-label="${tr ? 'Menü' : 'Menu'}"><div class="bar"><span>${site.name}</span><button type="button" class="btn small close">${tr ? 'Kapat' : 'Close'}</button></div><ul>${links.map((x) => `<li>${x}</li>`).join('')}</ul></dialog>
<main id="main" tabindex="-1">${p.body}</main>
<footer class="foot"><div class="wrap"><p>${site.name}, ${site.city[l]}</p><a href="mailto:${site.email}">${site.email}</a><a href="${site.linkedin}" rel="me noopener">LinkedIn</a></div></footer>
</body>
</html>
`;
}
