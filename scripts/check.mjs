// Yayın denetimi: önce üretilen dosyalar, sonra tarayıcı. Önizleme sunucusu açık olmalı (npm run serve).
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { site, routes, projects, media, subjects } from '../src/site.mjs';

const root = join(import.meta.dirname, '..');
const base = process.env.BASE ?? 'http://localhost:4173';
let bad = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.error(`HATA  ${m}`); } };

// --- Dosyalar ---
const hidden = readFileSync(join(root, '_config.yml'), 'utf8').split('\n').filter((x) => x.startsWith('  - ')).map((x) => x.slice(4).trim());
const files = execSync('git ls-files -co --exclude-standard', { cwd: root, encoding: 'utf8' }).trim().split('\n')
  .filter((f) => existsSync(join(root, f)) && !hidden.some((h) => (h.endsWith('/') ? f.startsWith(h) : f === h)));
const banned = /gayrimenkul|emlak|real estate|realtor|mimar|architect|aknil|\bann\b|0?541\s?622|wa\.me|whatsapp|ibrahiyiyim|vizaexpress\.com|binance|gözlü|sunglass|\/users\/|\/home\//i;
for (const f of files.filter((x) => /\.(html|css|js|svg|xml|txt|json|webmanifest)$/.test(x) && !x.includes('OFL'))) {
  const s = readFileSync(join(root, f), 'utf8');
  // Eski #gayrimenkul bağlantısını karşılayan tek satır bilerek duruyor.
  const text = f === 'assets/site.js' ? s.replace("'#gayrimenkul'", '') : s;
  const m = banned.exec(text.toLocaleLowerCase('tr')) ?? banned.exec(text);
  ok(!m, `${f}: yasaklı ifade "${m?.[0]}"`);
}
ok(files.filter((f) => /\.(mp4|mov)$/.test(f)).join() === (media.film.enabled ? media.film.src.slice(1) : ''), 'depodaki film dosyası');
ok(files.filter((f) => /portre|portrait/i.test(f)).every((f) => f.startsWith('assets/img/portrait/')), 'başka portre var');

const titles = new Set(), descs = new Set();
const keys = Object.keys(routes);
for (const k of keys) for (const l of ['tr', 'en']) {
  const url = routes[k][l], h = readFileSync(join(root, url, 'index.html'), 'utf8');
  const get = (re) => re.exec(h)?.[1] ?? '';
  ok((h.match(/<h1[ >]/g) ?? []).length === 1, `${url}: tek h1 yok`);
  ok(h.includes(`<html lang="${l}">`), `${url}: dil`);
  const t = get(/<title>(.*?)<\/title>/), d = get(/name="description" content="(.*?)"/);
  ok(t && !titles.has(t), `${url}: başlık tekrar`); titles.add(t);
  ok(d.length > 50 && d.length < 200 && !descs.has(d), `${url}: açıklama (${d.length})`); descs.add(d);
  ok(get(/rel="canonical" href="(.*?)"/) === site.origin + url, `${url}: canonical`);
  for (const x of ['tr', 'en']) ok(h.includes(`hreflang="${x}" href="${site.origin}${routes[k][x]}"`), `${url}: hreflang ${x}`);
  ok(h.includes(`href="${routes[k][l === 'tr' ? 'en' : 'tr']}" hreflang`), `${url}: dil düğmesi`);
  ok(existsSync(join(root, get(/og:image" content="https:\/\/ibrahimsutcu\.com(.*?)"/))), `${url}: og görseli`);
  JSON.parse(get(/ld\+json">(.*?)<\/script>/));
  ok((h.match(/assets\/img\/portrait/g) ?? []).length > 0 === (k === 'journey' && media.portrait.enabled), `${url}: portre yeri`);
  for (const m of h.matchAll(/(?:href|src)="(\/[^"#?]*)[^"]*"/g)) {
    const p = m[1];
    if (p === media.film.src) continue;
    ok(existsSync(join(root, p.endsWith('/') ? `${p}index.html` : p)), `${url}: kırık bağlantı ${p}`);
  }
  for (const m of h.matchAll(/href="#([^"]+)"/g)) ok(h.includes(`id="${m[1]}"`), `${url}: #${m[1]} yok`);
  const sale = /class="badge forSale"|class="sale"/.test(h);
  const p = projects.find((x) => x.id === k);
  if (p) ok(sale === (p.status === 'forSale'), `${url}: satış işareti`);
}
const forSale = projects.filter((p) => p.status === 'forSale').map((p) => p.id).join();
ok(forSale === 'vizaexpress' || forSale === '', `satıştaki proje: ${forSale}`);

// --- Tarayıcı ---
const pw = createRequire(import.meta.url)('playwright');
for (const name of (process.env.BROWSERS ?? 'chromium').split(',')) {
  const browser = await pw[name].launch();
  const open = async (path, opt = {}) => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...opt });
    const page = await ctx.newPage();
    page.log = []; page.mp4 = 0; page.ext = [];
    page.on('console', (m) => m.type() === 'error' && page.log.push(m.text()));
    page.on('pageerror', (e) => page.log.push(String(e)));
    page.on('request', (r) => { if (r.url().includes('.mp4')) page.mp4++; if (/^http/.test(r.url()) && !r.url().startsWith(base)) page.ext.push(r.url()); });
    await page.goto(base + path);
    return page;
  };
  const done = (p) => p.context().close();
  const all = keys.flatMap((k) => [routes[k].tr, routes[k].en]);

  for (const [w, h] of [[320, 640], [390, 844], [768, 1024], [844, 390], [1024, 768], [1366, 640], [1440, 900], [1920, 1080]]) {
    const p = await open('/', { viewport: { width: w, height: h } });
    for (const u of [...all, '/404.html']) {
      await p.goto(base + u);
      const r = await p.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth, cut: [...document.querySelectorAll('h1,h2,h3,a,button,p')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && !e.closest('.skip,.sr,dialog,.tabs,.yard,.cities') && !e.classList.contains('skip') && (b.right > innerWidth + 1 || b.left < -1); }).length }));
      ok(r.over <= 0 && r.cut === 0, `${name} ${w}px ${u}: taşma ${r.over}, kesik ${r.cut}`);
    }
    ok(!p.log.length, `konsol ${w}: ${p.log.join(' | ')}`); ok(!p.ext.length, `dış istek: ${p.ext}`); ok(p.mp4 === 0, `erken mp4 isteği ${p.mp4}`);
    await done(p);
  }

  let p = await open('/', { viewport: { width: 390, height: 844 } });
  ok(await p.locator('h1').evaluate((e) => e.textContent.replace('\u00a0', ' ').includes('Amazon FBA') && e.getBoundingClientRect().bottom < innerHeight), 'mobil h1');
  ok(await p.locator('.hero .btn.main').evaluate((e) => e.getBoundingClientRect().bottom < innerHeight), 'mobil ana düğme ilk ekranda');
  await p.locator('.burger').click(); ok(await p.locator('#menu').isVisible(), 'menü açılmadı');
  await p.keyboard.press('Escape'); ok(!(await p.locator('#menu').isVisible()), 'Escape');
  ok(await p.evaluate(() => document.activeElement.className.includes('burger')), 'odak geri dönmedi');
  await p.locator('.burger').click(); await p.locator('#menu .close').click(); ok(!(await p.locator('#menu').isVisible()), 'Kapat');
  await p.locator('.burger').click(); await p.locator('#menu a', { hasText: 'Amazon FBA' }).click(); await p.waitForURL('**/amazon-fba/');
  await p.goBack(); ok(new URL(p.url()).pathname === '/', 'geri düğmesi');
  await done(p);

  // Proje sekmeleri: tıklanan proje açılır ve işaretlenir, her projenin kendi görseli vardır
  p = await open('/');
  ok(await p.locator('.tabs a').count() === projects.length && await p.locator('.pan').count() === projects.length, 'sekme ve proje sayısı');
  for (const i of [4, 1]) {
    await p.locator('.tabs a').nth(i).click(); await p.waitForTimeout(1500);
    ok(await p.locator('.tabs a[aria-current]').textContent() === projects[i].name, `sekme işareti ${projects[i].name}`);
    ok(await p.locator('.pan h3').nth(i).evaluate((e) => { const b = e.getBoundingClientRect(); return e.contains(document.elementFromPoint(b.left + 9, b.top + b.height / 2)); }), `sekme ${projects[i].name} görünür`);
  }
  await p.locator('.pan .btn').nth(3).focus(); await p.keyboard.press('Shift+Tab'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => { const a = document.activeElement, b = a.getBoundingClientRect(); return a.contains(document.elementFromPoint(b.left + 9, b.top + b.height / 2)); }), 'klavye odağı örtülü');
  ok(await p.evaluate(() => { const s = [...document.querySelectorAll('.pan')].map((x) => x.querySelector('img').getAttribute('src')); return new Set(s).size === s.length; }), 'proje görselleri tekrar');
  await done(p);

  // Eleme sahnesi ve kaydırınca açılan bölümler
  p = await open('/');
  for (const n of [0, 1, 2]) {
    await p.locator('.sift li').nth(n).evaluate((e) => scrollBy(0, e.getBoundingClientRect().top - innerHeight * 0.4)); await p.waitForTimeout(250);
    ok(await p.locator('.sift').getAttribute('data-state') === String(n), `eleme adımı ${n}`);
  }
  for (const u of all) {
    await p.goto(base + u);
    await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.6) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } });
    await p.waitForTimeout(60);
    ok(await p.locator('.wait,.hold').count() === 0, `${u}: açılmayan bölüm`);
  }
  await done(p);
  p = await open('/', { reducedMotion: 'reduce' }); await p.waitForTimeout(200);
  ok(await p.locator('.wait,.hold').count() === 0 && await p.evaluate(() => document.getAnimations().length) === 0, 'hareket azaltma'); await done(p);

  // VizaExpress görüntüleri sayfanın dilinde
  for (const l of ['tr', 'en']) for (const u of [routes.home[l], routes.projects[l], routes.vizaexpress[l]]) {
    const h = readFileSync(join(root, u, 'index.html'), 'utf8');
    ok(h.includes(`/vizaexpress/${l}-next`) && !h.includes(`/vizaexpress/${l === 'tr' ? 'en' : 'tr'}-`), `${u}: görüntü dili`);
  }

  p = await open('/#hikayem'); await p.waitForURL('**/yolculugum/'); await done(p);
  p = await open('/#gayrimenkul'); ok(p.url() === `${base}/`, 'eski #gayrimenkul'); await done(p);
  p = await open('/#projeler'); ok(await p.locator('#projeler').evaluate((e) => Math.abs(e.getBoundingClientRect().top) < 60), 'eski #projeler'); await done(p);

  p = await open('/yolculugum/');
  await p.locator('#bugun').evaluate((e) => e.scrollIntoView()); await p.waitForTimeout(300);
  ok(await p.locator('.guide a[aria-current]').getAttribute('href') === '#bugun', 'bölüm işareti'); await done(p);

  if (name === 'chromium') {
    p = await open('/iletisim/', { permissions: ['clipboard-read', 'clipboard-write'] });
    await p.locator('[data-copy]').click(); await p.waitForTimeout(100);
    ok(await p.evaluate(() => navigator.clipboard.readText()) === site.email && (await p.locator('.copied').textContent()) !== '', 'kopyalama'); await done(p);
  }
  p = await open('/iletisim/'); await p.evaluate(() => { navigator.clipboard.writeText = () => Promise.reject(new Error('x')); });
  await p.locator('[data-copy]').click(); await p.waitForTimeout(100); ok(await p.evaluate(() => String(getSelection()).includes('@')), 'kopyalama yedeği'); await done(p);
  for (const l of ['tr', 'en']) {
    p = await open(routes.vizaexpress[l]);
    ok(await p.locator('.buy .btn.light').getAttribute('href') === `mailto:${site.email}?subject=${encodeURIComponent(subjects.acquisition[l])}`, `konu ${l}`); await done(p);
  }

  // Betiksiz: bütün metin, projeler ve menü görünür
  p = await open('/', { javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  for (let i = 0; i < projects.length; i++) ok(await p.locator('.pan h3').nth(i).isVisible(), `betiksiz proje ${i}`);
  ok(await p.locator('.top nav a').first().isVisible(), 'betiksiz menü'); await done(p);

  // Film
  if (media.film.enabled && existsSync(join(root, media.film.src)) && name === 'chromium') {
    const film = await open('/projeler/vizaexpress/');
    ok(film.mp4 === 0, 'oynatmadan mp4 istendi');
    await film.locator('.play').click();
    await film.waitForTimeout(1500);
    const v = film.locator('video');
    const st = () => v.evaluate((e) => ({ t: e.currentTime, d: e.duration, p: e.paused, c: e.controls, w: e.videoWidth, h: e.videoHeight, loop: e.loop, err: e.error?.message }));
    const a = await st();
    if (a.err || !a.w) console.warn(`NOT   bu tarayıcı H.264 oynatamıyor, film burada doğrulanmadı (${a.err ?? 'görüntü yok'})`);
    else {
      ok(a.t > 0 && !a.p && a.c && !a.loop && Math.abs(a.d - 60) < 0.2 && a.w === 1920 && a.h === 1080, `film ${JSON.stringify(a)}`);
      await v.evaluate((e) => new Promise((r) => { e.onseeked = r; e.currentTime = 45; })); await film.waitForTimeout(500);
      const b = await st(); ok(b.t > 45 && b.t < 48, `sarma ${b.t}`);
      await v.focus(); await film.keyboard.press('Space'); await film.waitForTimeout(200); ok((await st()).p, 'boşluk tuşu durdurmadı');
      console.log(`film: ${a.w}x${a.h}, ${a.d} sn, sarma ve klavye tamam`);
    }
    await done(film);
  }
  if (!media.film.enabled) {
    const x = await open('/projeler/vizaexpress/');
    ok(await x.locator('video,.play,[data-play],.transcript').count() === 0 && await x.locator('.vx-still').isVisible() && await x.locator('.buy').isVisible(), 'filmsiz sayfa');
    await done(x); await browser.close(); console.log(`${name}: bitti (film kapalı)`); continue;
  }
  const ctx = await browser.newContext(); const e = await ctx.newPage();
  await e.route('**/*.mp4', (r) => r.fulfill({ status: 404, body: '' }));
  await e.goto(`${base}/projeler/vizaexpress/`); await e.locator('.play').click(); await e.waitForTimeout(800);
  ok(await e.locator('.film-err').isVisible() && !(await e.locator('.play').isVisible()) && await e.locator('.buy').isVisible(), 'film yokken sayfa'); await ctx.close();
  await browser.close();
  console.log(`${name}: bitti`);
}
const range = await fetch(base + media.film.src, { headers: { range: 'bytes=0-99' } });
if (range.status !== 404) ok(range.status === 206 && (await range.arrayBuffer()).byteLength === 100, 'bayt aralığı');
ok((await fetch(`${base}/olmayan/`)).status === 404, '404');
console.log(`${n} denetim, ${bad} hata`);
process.exit(bad ? 1 : 0);
