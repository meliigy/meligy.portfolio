/* Build: turns /src into a ready-to-publish site.
     node build/build.mjs              -> dist/           real pages for every link (GitHub Pages / your domain)
     node build/build.mjs --target=artifact -> dist-artifact/  one page that uses #/ links (Claude artifact preview)
   Nothing here needs editing for normal content changes. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import esbuild from 'esbuild';
import sharp from 'sharp';
import config from '../site.config.mjs';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'src');
const target = (process.argv.find((a) => a.startsWith('--target=')) || '--target=pages').split('=')[1];
const MODE = target === 'artifact' ? 'hash' : 'path';
const OUT = path.join(ROOT, MODE === 'hash' ? 'dist-artifact' : 'dist');
const siteUrl = config.url.replace(/\/+$/, '');
const BASE = MODE === 'hash' ? '' : new URL(siteUrl).pathname.replace(/\/*$/, '/');
const origin = new URL(siteUrl).origin;
const manifest = JSON.parse(fs.readFileSync(path.join(SRC, 'manifest.json'), 'utf8'));
const read = (f) => fs.readFileSync(path.join(SRC, f), 'utf8');
const mod = (p) => path.join(ROOT, 'node_modules', p);
const t0 = Date.now();
const log = (...a) => console.log('[build]', ...a);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'assets', 'fonts'), { recursive: true });

/* ---------------- fonts (self-hosted, latin / arabic only) ---------------- */
const FONTS = [
  ['@carrot-kpi/switzer-font', ['latin-400', 'latin-500', 'latin-600']],
  ['@fontsource/inter-tight', ['latin-400', 'latin-500', 'latin-600']],
  ['@fontsource/jetbrains-mono', ['latin-400', 'latin-500']],
  ['@fontsource/ibm-plex-sans-arabic', ['arabic-300', 'arabic-400', 'arabic-500']],
  ['@fontsource/mrs-saint-delafield', ['latin-400']],
  ['@fontsource/instrument-serif', ['latin-400-italic']]
];
let fontCss = '';
const fontFiles = {};
for (const [pkg, variants] of FONTS) {
  for (const v of variants) {
    const cssFile = mod(`${pkg}/${v}.css`);
    if (!fs.existsSync(cssFile)) throw new Error('missing font css ' + cssFile);
    let css = fs.readFileSync(cssFile, 'utf8');
    css = css.replace(/\/\*[\s\S]*?\*\//g, '');
    css = css.replace(/url\(['"]?\.\/files\/([^'")]+\.woff2)['"]?\)\s*format\(['"]woff2['"]\)\s*,\s*url\([^)]*\.woff['"]?\)\s*format\(['"]woff['"]\)/g, (m, f) => {
      fontFiles[f] = path.join(path.dirname(cssFile), 'files', f);
      return `url(fonts/${f}) format("woff2")`;
    });
    css = css.replace(/url\(['"]?\.\/files\/([^'")]+\.woff2)['"]?\)\s*format\(['"]woff2['"]\)/g, (m, f) => {
      fontFiles[f] = path.join(path.dirname(cssFile), 'files', f);
      return `url(fonts/${f}) format("woff2")`;
    });
    if (/\.\/files\//.test(css)) throw new Error('unrewritten font url in ' + cssFile);
    if (!/font-display/.test(css)) css = css.replace(/font-style/, 'font-display:swap;font-style');
    fontCss += css + '\n';
  }
}
for (const [f, p] of Object.entries(fontFiles)) fs.copyFileSync(p, path.join(OUT, 'assets', 'fonts', f));
log('fonts', Object.keys(fontFiles).length);

/* ---------------- css ---------------- */
const cssSrc = fontCss + manifest.styles.map(read).join('\n');
const css = esbuild.transformSync(cssSrc, { loader: 'css', minify: true, legalComments: 'none' }).code;
const cssName = 'app.' + crypto.createHash('sha1').update(css).digest('hex').slice(0, 8) + '.css';
fs.writeFileSync(path.join(OUT, 'assets', cssName), css);

/* ---------------- js (smooth-scroll library + site code, one file) ---------------- */
const prelude = `const BASE=${JSON.stringify(BASE)},MODE=${JSON.stringify(MODE)};\n`;
const lenis = fs.readFileSync(mod('lenis/dist/lenis.min.js'), 'utf8').replace(/\/\/# sourceMappingURL=.*$/m, '');
const jsSrc = prelude + manifest.scripts.map(read).join('\n');
const jsMin = esbuild.transformSync(jsSrc, { loader: 'js', minify: true, target: 'es2020', legalComments: 'none' }).code;
const js = lenis + '\n' + jsMin;
const jsName = 'app.' + crypto.createHash('sha1').update(js).digest('hex').slice(0, 8) + '.js';
fs.writeFileSync(path.join(OUT, 'assets', jsName), js);
log('css', (css.length / 1024).toFixed(0) + 'KB', 'js', (js.length / 1024).toFixed(0) + 'KB');

/* ---------------- images -> webp (cached) ---------------- */
const CACHE = path.join(ROOT, '.cache');
fs.mkdirSync(CACHE, { recursive: true });
const assetsDir = path.join(SRC, 'assets');
let converted = 0;
for (const f of fs.readdirSync(assetsDir)) {
  const src = path.join(assetsDir, f);
  if (f === 'og.jpg' || /\.(pdf|svg)$/.test(f)) {
    fs.copyFileSync(src, path.join(OUT, 'assets', f));
    continue;
  }
  if (!/\.jpg$/.test(f)) continue;
  const st = fs.statSync(src);
  const key = `${f}-${st.size}-${Math.round(st.mtimeMs)}-q76w1600.webp`;
  const cached = path.join(CACHE, key);
  if (!fs.existsSync(cached)) {
    await sharp(src).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 76, effort: 5 }).toFile(cached);
    converted++;
  }
  fs.copyFileSync(cached, path.join(OUT, 'assets', f.replace(/\.jpg$/, '.webp')));
}
log('images', 'converted now:', converted);

/* ---------------- prerender: run the page templates in Node ---------------- */
const ctx = vm.createContext({
  console,
  localStorage: { getItem: () => 'rail', setItem() {} },
  innerWidth: 1440,
  innerHeight: 900,
  document: {},
  window: {},
  location: { hash: '', pathname: '/' }
});
vm.runInContext(
  `const BASE=${JSON.stringify(BASE)},MODE=${JSON.stringify(MODE)};\n` +
    manifest.templates.map(read).join('\n') +
    '\n;globalThis.__api={pageFor,seoFor,PR,SITE,U,FILE,PGI};',
  ctx,
  { filename: 'templates' }
);
const api = ctx.__api;
const routes = [
  '#/',
  '#/archive',
  '#/resume',
  '#/playground',
  '#/about',
  '#/contact',
  ...api.PR.map((p) => '#/work/' + p.s)
];
const dedupeRail = (html) =>
  html.replace(/(<div class="rail" id="rl">)([\s\S]*?)(<\/div><\/section>)/, (m, a, inner, c) => {
    const seen = new Set();
    const cards = inner.split(/(?<=<\/a>)/).filter(Boolean).filter((x) => {
      const s = /data-s="([^"]+)"/.exec(x);
      if (!s) return true;
      return seen.has(s[1]) ? false : seen.add(s[1]);
    });
    return a + cards.join('') + c;
  });

/* ---------------- page <head> ---------------- */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const abs = (rel) => origin + BASE + rel.replace(/^\//, '');
const ogImage = fs.existsSync(path.join(assetsDir, 'og.jpg'));
const preload = ['switzer-latin-500-normal', 'switzer-latin-600-normal', 'inter-tight-latin-400-normal', 'jetbrains-mono-latin-400-normal']
  .filter((n) => fontFiles[n + '.woff2'])
  .map((n) => `<link rel="preload" href="${BASE}assets/fonts/${n}.woff2" as="font" type="font/woff2" crossorigin>`)
  .join('\n');
function jsonLd(route, seo) {
  const person = {
    '@type': 'Person',
    '@id': siteUrl + '/#person',
    name: api.SITE.name,
    jobTitle: api.SITE.role,
    url: siteUrl + '/',
    image: abs('assets/portrait.webp'),
    address: { '@type': 'PostalAddress', addressLocality: 'Cairo', addressCountry: 'EG' },
    sameAs: api.SITE.profiles,
    knowsAbout: api.SITE.skills
  };
  const graph = [];
  if (route === '#/') {
    graph.push(person, { '@type': 'WebSite', '@id': siteUrl + '/#site', url: siteUrl + '/', name: api.SITE.name + ' portfolio', inLanguage: 'en', publisher: { '@id': siteUrl + '/#person' } });
  } else if (route.startsWith('#/work/')) {
    const p = api.PR.find((x) => '#/work/' + x.s === route);
    graph.push(
      { '@type': 'CreativeWork', name: p.n, description: seo.desc, genre: p.tag, dateCreated: p.yr, url: siteUrl + '/' + api.U(route).slice(BASE.length), author: { '@id': siteUrl + '/#person' }, image: abs(`assets/${p.s}-1.webp`) },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl + '/' }, { '@type': 'ListItem', position: 2, name: 'Case studies', item: siteUrl + '/archive/' }, { '@type': 'ListItem', position: 3, name: p.n, item: siteUrl + '/' + api.U(route).slice(BASE.length) }] },
      { ...person, '@id': siteUrl + '/#person' }
    );
  } else {
    graph.push({ '@type': 'WebPage', name: seo.title, description: seo.desc, url: siteUrl + '/' + api.U(route).slice(BASE.length), isPartOf: { '@id': siteUrl + '/#site' }, about: { '@id': siteUrl + '/#person' } });
  }
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
}
function headFor(route, { notFound = false } = {}) {
  const seo = api.seoFor(route);
  const noindex = MODE === 'hash' || notFound || seo.noindex;
  const url = origin + api.U(route);
  const lines = [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width,initial-scale=1">',
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.desc)}">`,
    `<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow'}"${MODE === 'hash' || notFound ? ' data-lock' : ''}>`
  ];
  if (MODE === 'path' && !notFound) lines.push(`<link rel="canonical" href="${url}">`);
  lines.push(
    `<meta property="og:site_name" content="${esc(api.SITE.name)}">`,
    `<meta property="og:type" content="${seo.type === 'article' ? 'article' : 'website'}">`,
    `<meta property="og:title" content="${esc(seo.title)}">`,
    `<meta property="og:description" content="${esc(seo.desc)}">`,
    `<meta property="og:locale" content="en_US">`
  );
  if (MODE === 'path' && !notFound) lines.push(`<meta property="og:url" content="${url}">`);
  if (ogImage && MODE === 'path')
    lines.push(
      `<meta property="og:image" content="${abs('assets/og.jpg')}">`,
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      `<meta property="og:image:alt" content="${esc(api.SITE.name + ', ' + api.SITE.role)}">`,
      '<meta name="twitter:card" content="summary_large_image">',
      `<meta name="twitter:image" content="${abs('assets/og.jpg')}">`
    );
  /* the page is already readable HTML for Google; hide it for the split second before the script draws the animated version, so nothing flashes */
  if (MODE === 'path')
    lines.push(
      '<script>document.documentElement.className="booting"</script>',
      '<style>html.booting #app{visibility:hidden;animation:bf 0s 4s forwards}@keyframes bf{to{visibility:visible}}</style>'
    );
  lines.push(
    `<meta name="twitter:title" content="${esc(seo.title)}">`,
    `<meta name="twitter:description" content="${esc(seo.desc)}">`,
    `<meta name="theme-color" media="(prefers-color-scheme: light)" content="${config.themeColor.light}">`,
    `<meta name="theme-color" media="(prefers-color-scheme: dark)" content="${config.themeColor.dark}">`,
    `<link rel="icon" href="${BASE}assets/favicon.svg" type="image/svg+xml">`,
    preload,
    `<link rel="stylesheet" href="${BASE}assets/${cssName}">`,
    `<script defer src="${BASE}assets/${jsName}"></script>`
  );
  if (MODE === 'path' && !noindex) lines.push(jsonLd(route, seo));
  return lines.join('\n');
}

/* ---------------- write the pages ---------------- */
const shell = read('shell.html');
const U = (h) => api.U(h);
function page(route, opts = {}) {
  const app = MODE === 'path' ? dedupeRail(api.pageFor(route)) : '';
  return shell
    .replace(/\{\{u:(#\/[a-z]*)\}\}/g, (m, h) => U(h))
    .replace('{{head}}', headFor(route, opts))
    .replace('{{app}}', app)
    .replace('{{scripts}}', '');
}
const write = (rel, data) => {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, data);
};
if (MODE === 'hash') {
  write('index.html', page('#/'));
} else {
  for (const r of routes) write(r === '#/' ? 'index.html' : r.replace(/^#\//, '') + '/index.html', page(r));
  write('404.html', page('#/', { notFound: true }));
  const today = new Date().toISOString().slice(0, 10);
  const indexable = routes.filter((r) => !api.seoFor(r).noindex);
  write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      indexable.map((r) => `  <url><loc>${origin + U(r)}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
      `\n</urlset>\n`
  );
  write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
  write('.nojekyll', '');
  log('pages', routes.length, 'indexable', indexable.length);
}
log('done in', ((Date.now() - t0) / 1000).toFixed(1) + 's ->', path.relative(ROOT, OUT));
