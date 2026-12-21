// Preview server: node tools/serve.mjs <dir> <port> [/base/]
// Without /base/ it uses the folder from site.config.mjs, so the preview behaves like GitHub Pages.
import config from '../site.config.mjs';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const [dir, port, baseArg] = process.argv.slice(2); const base = baseArg || new URL(config.url).pathname.replace(/\/*$/, '/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain' };
http.createServer((req, res) => {
  let u = decodeURIComponent(req.url.split('?')[0]);
  if (!u.startsWith(base)) { res.writeHead(404); return res.end('outside base'); }
  let rel = u.slice(base.length);
  let f = path.join(dir, rel);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) {
    if (!u.endsWith('/')) { res.writeHead(301, { Location: u + '/' }); return res.end(); }
    f = path.join(f, 'index.html');
  }
  if (!fs.existsSync(f)) { res.writeHead(404, { 'Content-Type': 'text/html' }); return res.end(fs.readFileSync(path.join(dir, '404.html'))); }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(+port, () => console.log('serving', dir, 'on', port, base));
