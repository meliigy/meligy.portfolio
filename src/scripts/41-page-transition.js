/* Page-to-page transition (the sliding tiles) and the Menu overlay. */
/* tiles / menu view */
const W = () => innerWidth,
  H = () => innerHeight;
const full = () => ({ l: 0, t: 0, w: W(), h: H(), s: 1 });
const MB = () => W() < 800;
const G = () =>
  MB()
    ? { a: 0.19, st: 0.68, w: 0.62, s: 0.62, hh: 0.62 }
    : { a: 0.12, st: 0.3225, w: 0.2806, s: 0.75, hh: 0.75 };
const slot = (i) => {
  const g = G(),
    l = W() * g.a + i * W() * g.st,
    w = W() * g.w,
    h = H() * g.hh;
  return { l: AR ? W() - l - w : l, t: (H() - h) / 2, w, h, s: g.s };
};
function pos(t, r) {
  t.style.left = r.l + 'px';
  t.style.top = r.t + 'px';
  t.style.width = r.w + 'px';
  t.style.height = r.h + 'px';
  t.firstChild.style.transform = `scale(${r.s})`;
}
function faceHTML(h) {
  const hh = hdr.innerHTML.replace(/ id="/g, ' data-id="');
  const y = h === cur ? scrollY : 0;
  return `<div class="hdr static" style="opacity:1">${hh}</div><div style="transform:translateY(${-y}px)">${pageFor(h, true)}</div>`;
}
function mkTile(h, r) {
  const t = document.createElement('div');
  t.className = 'tile';
  t.dataset.h = h;
  const f = document.createElement('div');
  f.className = 'face';
  f.inert = true; // a preview: the whole tile is one button, links inside it do nothing
  f.innerHTML = faceHTML(h);
  t.appendChild(f);
  pos(t, r);
  return t;
}
/* Menu tiles: add new page hashes here (e.g. '#/contact') and extend pageFor/norm */
const MENU_PAGES = ['#/', '#/archive', '#/resume', '#/playground', '#/about'];
let tiles = [],
  mnx = 0,
  mnc = 0,
  mraf = 0,
  mvDrag = false;
const mxMax = () => {
  const g = G();
  return Math.max(0, W() * g.a + (tiles.length - 1) * W() * g.st + W() * g.w + W() * g.a - W());
};
const mvBar = () => {
  const b = mv.querySelector('.mvbar');
  if (!b) return;
  const m = mxMax(),
    tw = b.clientWidth,
    th = m > 0 ? Math.max(44, (tw * W()) / (W() + m)) : tw,
    i = b.firstChild;
  i.style.width = th + 'px';
  i.style.transform = `translateX(${m > 0 ? (mnc / m) * (tw - th) : 0}px)`;
};
const mvApply = () => {
  tiles.forEach((t) => (t.style.translate = `${AR ? mnc : -mnc}px 0`));
};
const mvTick = () => {
  mnc += (mnx - mnc) * 0.1;
  if (Math.abs(mnx - mnc) < 0.3) mnc = mnx;
  mvApply();
  mraf = mnc !== mnx && mvOn ? requestAnimationFrame(mvTick) : 0;
};
const mvScroll = (d) => {
  mnx = Math.min(mxMax(), Math.max(0, mnx + d));
  if (!mraf) mraf = requestAnimationFrame(mvTick);
};
async function showTiles(hs, fullIdx, from, gm, startIdx, o) {
  o = o || {};
  mv.innerHTML = '';
  mnx = mnc = 0;
  tiles = hs.map((h, i) => {
    const t = mkTile(h, i === fullIdx ? full() : slot(i));
    if (i !== fullIdx) {
      const fr = typeof from === 'function' ? from(i) : from;
      t.style.transform = `translateX(${(AR ? -fr : fr) * 110}vw)`;
    }
    return t;
  });
  const s0 = startIdx == null ? 0 : Math.min(mxMax(), startIdx * W() * 0.3225);
  if (s0) {
    mnx = mnc = s0;
    tiles.forEach((t, i) => {
      if (i !== fullIdx) t.style.translate = `${AR ? s0 : -s0}px 0`;
    });
  }
  tiles.forEach((t, i) => {
    if (gm && i !== fullIdx && t.dataset.h === '#/') t.classList.add('gm');
  });
  mv.append(...tiles);
  {
    const soc = document.createElement('div');
    soc.className = 'mvsoc';
    const ph = PHONE.replace(/[^\d+]/g, ''),
      wa = ph.replace(/\D/g, '');
    const I = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
    soc.innerHTML = `<small>${t('contact')}</small><div><a href="https://www.behance.net/meliiigy" target="_blank" rel="noopener" aria-label="Behance">B\u0113</a><a href="https://www.linkedin.com/in/meliiigy/" target="_blank" rel="noopener" aria-label="LinkedIn">in</a><a ${wa ? `href="https://wa.me/${wa}" target="_blank" rel="noopener"` : 'class="off" aria-disabled="true"'} aria-label="WhatsApp">${I('<path d="M3.6 20.4l1.2-4.1A8.4 8.4 0 1 1 8 19.3z"/><path d="M9 8.6c.2 2.6 2.8 5.6 5.9 6.4l1.4-1.3-1.9-1-.9.7c-.9-.4-1.9-1.4-2.3-2.3l.7-.9-1-1.9z"/>')}</a><a href="mailto:${EMAIL}" aria-label="Email">${I('<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.8 7l8.2 6.2L20.2 7"/>')}</a><a ${ph ? `href="tel:${ph}"` : 'class="off" aria-disabled="true"'} aria-label="Phone">${I('<path d="M6.6 3.5h2.5l1.4 3.8-1.7 1.2a10.7 10.7 0 0 0 5.2 5.2l1.2-1.7 3.8 1.4v2.5a2 2 0 0 1-2.2 2A14.6 14.6 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/>')}</a></div>`;
    soc
      .querySelectorAll('a.off')
      .forEach((x) => x.addEventListener('click', (e) => e.preventDefault()));
    mv.append(soc);
    requestAnimationFrame(() => soc.classList.add('in'));
  }
  mvOn = true;
  mv.classList.add('on');
  mv.style.visibility = 'visible';
  hdr.classList.add('mopen');
  lenis && lenis.stop();
  document.body.classList.add('lock');
  app.style.visibility = 'hidden';
  tiles.forEach((t, i) =>
    t.addEventListener('click', () => {
      if (mvDrag) return;
      if (!busy || pendingSelect) selectTile(i);
    })
  );
  await sleep(30);
  tiles.forEach((t, i) => {
    t.style.transitionDelay = (i === fullIdx ? 0 : (o.stag || 0.08) * Math.abs(i - fullIdx)) + 's';
    if (i === fullIdx && s0) {
      t.style.transition =
        'left .95s var(--ex),top .95s var(--ex),width .95s var(--ex),height .95s var(--ex),transform .95s var(--ex),translate .95s var(--ex)';
      t.style.translate = `${AR ? s0 : -s0}px 0`;
    }
    pos(t, slot(i));
    t.style.transform = 'none';
  });
  await sleep(o.wait || 1050);
  if (s0) {
    const ft = tiles[fullIdx];
    setTimeout(
      () => {
        ft.style.transition = '';
      },
      Math.max(0, 980 - (o.wait || 1050))
    );
  }
  if (gm)
    tiles.forEach((t) => {
      if (t.dataset.h === '#/') t.classList.add('gm');
    });
}
let pendingSelect = false;
mv.addEventListener(
  'wheel',
  (e) => {
    if (!mvOn || pendingSelect) return;
    const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (!dx) return;
    e.preventDefault();
    mvScroll(dx * 1.2);
  },
  { passive: false }
);
(() => {
  let sx = 0,
    d = false,
    m = 0;
  mv.addEventListener('pointerdown', (e) => {
    if (!mvOn || pendingSelect) return;
    d = true;
    sx = e.clientX;
    m = 0;
  });
  addEventListener('pointermove', (e) => {
    if (!d) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 6) mvDrag = true;
    if (mvDrag) {
      mvScroll(-(dx - m));
      m = dx;
    }
  });
  addEventListener('pointerup', () => {
    d = false;
    setTimeout(() => (mvDrag = false), 0);
  });
})();
async function selectTile(i) {
  if (pendingSelect) return;
  pendingSelect = true;
  const t = tiles[i],
    h = t.dataset.h;
  t.classList.add('sel');
  if (h === '#/' && vmode() === 'wheel') t.classList.add('tofan');
  t.classList.remove('gm');
  {
    const bb = mv.querySelector('.mvsoc');
    if (bb) bb.classList.remove('in');
  }
  tiles.forEach((x, j) => {
    x.style.transitionDelay = '0s';
    if (j !== i) {
      x.style.transition =
        'left .6s var(--ex),top .6s var(--ex),width .6s var(--ex),height .6s var(--ex),transform .6s var(--ex),translate .6s var(--ex),opacity .45s ease';
      x.style.opacity = '0';
    }
  });
  t.style.zIndex = 5;
  pos(t, full());
  await sleep(1000);
  if (h !== cur) {
    cur = h;
    setRoute(h);
    render(h);
  }
  mv.classList.add('nobg');
  app.style.visibility = 'visible';
  hdr.classList.remove('mopen');
  document.body.classList.remove('lock');
  lenis && lenis.start();
  mvOn = false;
  mv.classList.remove('on');
  tiles.forEach((x) => x.classList.add('hide'));
  await sleep(500);
  mv.innerHTML = '';
  mv.style.visibility = 'hidden';
  mv.classList.remove('nobg');
  mv.classList.remove('fl');
  pendingSelect = false;
  busy = false;
  if (h === '#/') playIntro(true);
}
async function openMenu() {
  if (busy || mvOn) return;
  busy = true;
  const ci = MENU_PAGES.indexOf(cur);
  if (ci < 0) {
    const o = MENU_PAGES.filter((x) => x !== cur);
    await showTiles([cur, ...o], 0, 1, true);
  } else
    await showTiles(MENU_PAGES, ci, (i) => (i > ci ? 1 : -1), true, ci, { wait: 900, stag: 0.05 });
  busy = false;
}
async function go(h) {
  h = norm(h);
  if (busy || mvOn || h === cur) return;
  if (!/^#\/work\//.test(cur)) window.__prev = cur;
  busy = true;
  const old = cur,
    ci = MENU_PAGES.indexOf(old),
    ti = MENU_PAGES.indexOf(h);
  if (readRoute() !== h) setRoute(h);
  if (ci < 0 || ti < 0) {
    await showTiles([h, old], 1, -1);
    await sleep(350);
    await selectTile(0);
    return;
  }
  mv.classList.add('fl');
  await showTiles(MENU_PAGES, ci, (i) => (i > ci ? 1 : -1), false, ci, { wait: 360, stag: 0.035 });
  const tx = Math.min(mxMax(), ti * W() * G().st),
    m0 = mnc,
    dist = Math.abs(tx - m0),
    dur = Math.min(1500, Math.max(700, 500 + dist * 0.55)),
    ez = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  await new Promise((r) => {
    const t0 = performance.now();
    (function f(n) {
      const p = Math.min(1, (n - t0) / dur);
      mnc = mnx = m0 + (tx - m0) * ez(p);
      mvApply();
      p < 1 ? requestAnimationFrame(f) : r();
    })(t0);
  });
  await selectTile(ti);
}
