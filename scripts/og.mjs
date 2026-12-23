// Paylaşım görselleri (1200x630) ve PNG simgeler. Playwright gerekir; önizleme sunucusu açık olmalı.
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { site } from '../src/site.mjs';
import { pages } from '../src/pages.mjs';
import { ogPath } from '../src/layout.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(import.meta.dirname, '..');
const base = process.env.BASE ?? 'http://localhost:4173';
mkdirSync(join(root, 'assets/og'), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(`${base}/`);
const grounds = { home: '#124943', contact: '#124943', fba: '#124943', journey: '#124943', vizaexpress: '#0C1A36', projects: '#F2C5AE', widgeboo: '#F2C5AE', 'sleeptales-ai': '#23264A', 'app-factory': '#D9DED2', sentinel: '#4C5C46', sutcy: '#E5D9BC' };
for (const l of ['tr', 'en']) {
  for (const p of pages(l)) {
    await page.evaluate(({ p, name, ground }) => {
      document.body.innerHTML = `<style>body{overflow:hidden}.og{width:1200px;height:630px;display:grid;grid-template-columns:600px 600px;background:#F6F4EE}.og>div{padding:56px 40px 56px 60px;display:flex;flex-direction:column;justify-content:space-between}.og h1{font-size:66px;line-height:1.05}.og p{margin:0;font-size:30px;font-weight:600}.og>figure{background:${ground};display:grid;place-items:center;padding:32px;height:630px;overflow:hidden}.og figure>*{width:100%;max-height:566px;object-fit:contain}.route{animation:none!important}</style>
      <div class="og"><div><p>${name}</p><h1>${p.ogTitle}</h1><p>ibrahimsutcu.com</p></div><figure>${p.ogArt}</figure></div>`;
    }, { p, name: site.name, ground: grounds[p.key] });
    await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
    await page.screenshot({ path: join(root, ogPath(p.key, l)), type: 'jpeg', quality: 84 });
  }
}
for (const [f, s] of [['favicon-32', 32], ['apple-touch-icon', 180], ['icon-192', 192], ['icon-512', 512]]) {
  await page.setViewportSize({ width: s, height: s });
  await page.setContent(`<style>body{margin:0}img{display:block}</style><img src="${base}/assets/favicon.svg" width="${s}" height="${s}">`);
  await page.waitForFunction(() => document.images[0].complete);
  await page.screenshot({ path: join(root, `assets/${f}.png`), omitBackground: true });
}
await browser.close();
console.log('Paylaşım görselleri ve simgeler hazır.');
