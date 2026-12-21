/* Tiny helpers used everywhere. */
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const u = (n) => (n / 19.1).toFixed(3) + 'vw';
/* FILE('x.pdf') -> real URL of a file in /assets. A('name') -> the optimised image for that name. */
const FILE = (f) => BASE + 'assets/' + f;
const A = (n) => FILE(n + '.webp');
/* Full address of an image, for CSS variables (those resolve relative to the stylesheet, not the page). */
const AU = (n) => new URL(A(n), document.baseURI).href;
/* U('#/work/nas2nas') -> the real link for a page: /work/nas2nas/ (path mode) or #/work/nas2nas (hash mode). */
const U = (h) => (MODE === 'path' ? BASE + h.replace(/^#\//, '') + (h === '#/' ? '' : '/') : h);
