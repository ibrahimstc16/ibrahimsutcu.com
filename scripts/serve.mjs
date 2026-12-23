// @ts-check
// Yerel üretim önizlemesi: GitHub Pages gibi davranır (klasör index'i, 404.html, bayt aralığı, gzip).
import { createServer } from 'node:http';
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { gzipSync } from 'node:zlib';

const root = join(import.meta.dirname, '..');
const port = Number(process.env.PORT ?? 4173);
/** _config.yml ile yayından çıkarılanlar burada da sunulmaz. */
const hidden = readFileSync(join(root, '_config.yml'), 'utf8').split('\n').filter((x) => x.startsWith('  - ')).map((x) => x.slice(4).trim().replace(/\/$/, ''));
/** @type {Record<string,string>} */
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.webmanifest': 'application/manifest+json' };

createServer((req, res) => {
  let path = '/404.html', status = 404;
  try {
    const p = normalize(decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname));
    const top = p.split('/')[1];
    const f = join(root, p);
    if (!hidden.includes(top) && !top.startsWith('.') && existsSync(f)) {
      if (!statSync(f).isDirectory()) { path = p; status = 200; }
      else if (!p.endsWith('/')) { res.writeHead(301, { location: `${p}/` }).end(); return; }
      else if (existsSync(join(f, 'index.html'))) { path = `${p}index.html`; status = 200; }
    }
  } catch { /* bozuk adres: 404 */ }
  const file = join(root, path), size = statSync(file).size;
  const type = types[extname(file)] ?? 'application/octet-stream';
  const head = { 'content-type': type, 'cache-control': 'max-age=600' };
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '');
  if (m && status === 200) {
    const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2])), end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
    if (start > end) { res.writeHead(416, { 'content-range': `bytes */${size}` }).end(); return; }
    res.writeHead(206, { ...head, 'accept-ranges': 'bytes', 'content-range': `bytes ${start}-${end}/${size}`, 'content-length': end - start + 1 });
    createReadStream(file, { start, end }).pipe(res);
  } else if (/text|xml|json|svg/.test(type) && /gzip/.test(String(req.headers['accept-encoding']))) {
    res.writeHead(status, { ...head, 'content-encoding': 'gzip', vary: 'accept-encoding' }).end(gzipSync(readFileSync(file)));
  } else {
    res.writeHead(status, { ...head, 'accept-ranges': 'bytes', 'content-length': size });
    createReadStream(file).pipe(res);
  }
}).listen(port, () => console.log(`http://localhost:${port}`));
