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
for (const l of ['tr', 'en']) {
  for (const p of pages(l)) {
    await page.evaluate(({ p, name }) => {
      const wide = p.ogArt === 'ship';
      const id = p.key === 'projects' ? 'widgeboo' : p.key;
      document.body.className = '';
      document.body.innerHTML = `<style>*{animation:none!important;transition:none!important}body{overflow:hidden}.og{position:relative;width:1200px;height:630px;display:grid;grid-template-columns:520px 680px;overflow:hidden}.og>div{position:relative;padding:54px 0 54px 60px;display:flex;flex-direction:column;justify-content:space-between;z-index:1}.og h1{font-size:${wide ? 76 : 70}px;line-height:1;letter-spacing:-.045em;font-weight:800;width:${wide ? 640 : 470}px}.og p{margin:0;font-size:28px;font-weight:600}.og>figure{position:relative;height:630px}.og>img{position:absolute;inset:0;width:1200px;height:630px;object-fit:cover;object-position:100% 45%}</style>
      <div class="og pan w-${wide ? 'ship' : id}" style="${wide ? 'background:#000d17;color:#fff' : ''}"><div><p>${name}</p><h1>${p.ogTitle}</h1><p>ibrahimsutcu.com</p></div>${wide ? '<img src="/assets/img/ship/wide-1672.webp" alt="">' : `<figure>${p.ogArt}</figure>`}</div>`;
      document.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; });
    }, { p, name: site.name });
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
