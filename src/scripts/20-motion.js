/* Scroll-driven motion for case pages: split words, scrubbed hero, headings, bands, ribbon. */
/* motion v3 */
function splitWords(el) {
  let k = 0;
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT),
    ns = [];
  while (w.nextNode()) ns.push(w.currentNode);
  ns.forEach((n) => {
    const f = document.createDocumentFragment();
    n.nodeValue.split(/(\s+)/).forEach((t) => {
      if (!t) return;
      if (/^\s+$/.test(t)) {
        f.append(' ');
        return;
      }
      const m = document.createElement('span');
      m.className = 'mw';
      const i = document.createElement('span');
      i.className = 'mi';
      i.style.setProperty('--i', k++);
      i.textContent = t;
      m.append(i);
      f.append(m);
    });
    n.replaceWith(f);
  });
  el.classList.add('ws');
}
/* v4: one damped loop drives the hero stage and every scrubbed line of text */
function lwords(el) {
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT),
    ns = [],
    out = [];
  while (w.nextNode()) ns.push(w.currentNode);
  ns.forEach((n) => {
    const f = document.createDocumentFragment();
    n.nodeValue.split(/(\s+)/).forEach((t) => {
      if (!t) return;
      if (/^\s+$/.test(t)) {
        f.append(' ');
        return;
      }
      const s = document.createElement('span');
      s.className = 'lw';
      s.style.opacity = '0';
      s.style.filter = 'blur(10px)';
      s.textContent = t;
      out.push(s);
      f.append(s);
    });
    n.replaceWith(f);
  });
  return out;
}
function mountScrub(cs, cf, off, wide) {
  const cl = (v, a, b) => Math.min(b, Math.max(a, v)),
    rp = (v, a, b) => cl((v - a) / (b - a), 0, 1),
    ez = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const hero = $('.chero', cs),
    stage = wide ? $('.chs', hero) : null,
    pic0 = stage && $('.cimg', stage),
    pic = pic0 && pic0.querySelector('img'),
    h1 = stage && $('h1', stage),
    meta = stage && $('.cmeta', stage),
    lns = h1 ? [...$$('.ln', h1)] : [];
  const T = [];
  let st = null;
  const add = (el, isHero) => {
    const w = lwords(el);
    if (!w.length) return null;
    el.classList.remove('rv');
    const it = { el, w, n: 0, v: [], o: [], L: [], vis: !isHero, hero: isHero };
    T.push(it);
    return it;
  };
  $$('.sbig,.sp,.sub,.shn h4,.cnl h2', cf).forEach((el) => add(el, false));
  const sm = $('.stmt', cf);
  if (sm) {
    if (stage) {
      sm.classList.add('cst');
      stage.append(sm);
      st = add(sm, true);
    } else add(sm, false);
  }
  const meas = (it) => {
    const r0 = it.el.getBoundingClientRect().top;
    let li = -1,
      ly = -1e9;
    it.L = [];
    it.o = [];
    it.w.forEach((s) => {
      const y = s.getBoundingClientRect().top - r0;
      if (y - ly > Math.max(4, s.offsetHeight * 0.5)) {
        li++;
        ly = y;
        it.L.push([]);
        it.o.push(y);
      }
      s._l = li;
      it.L[li].push(s);
    });
    it.n = li + 1;
    while (it.v.length < it.n) it.v.push(0);
    it.v.length = it.n;
  };
  let tx = 0,
    ty = 0;
  const geo = () => {
    if (!pic0) return;
    tx = innerWidth / 2 - (pic0.offsetLeft + pic0.offsetWidth / 2);
    ty = innerHeight / 2 - (pic0.offsetTop + pic0.offsetHeight / 2);
  };
  const paint = (ws, v) => {
    const b = (1 - v) * (1 - v) * 10,
      f = v > 0.995 ? 'none' : 'blur(' + b.toFixed(2) + 'px)';
    for (let i = 0; i < ws.length; i++) {
      ws[i].style.opacity = v > 0.995 ? '1' : v.toFixed(3);
      ws[i].style.filter = f;
    }
  };
  const setL = (el, a, b) => {
    el.style.opacity = a > 0.995 ? '1' : a.toFixed(3);
    el.style.filter = b > 0.15 ? 'blur(' + b.toFixed(2) + 'px)' : 'none';
  };
  let raf = 0,
    last = 0,
    idle = 0,
    hp = -1,
    sy = -1,
    lp = -9;
  function hero_(P) {
    if (Math.abs(P - lp) < 0.0002) return;
    lp = P;
    const e = ez(rp(P, 0.02, 0.44)),
      s = 1 - 0.97 * e;
    pic0.style.translate = (tx * e).toFixed(1) + 'px ' + (ty * e).toFixed(1) + 'px';
    pic0.style.scale = s.toFixed(4);
    pic0.style.borderRadius = (e * 260).toFixed(1) + 'px';
    pic0.style.opacity = (1 - rp(P, 0.37, 0.44)).toFixed(3);
    if (pic) pic.style.scale = Math.pow(s, -0.42).toFixed(4);
    const n = lns.length;
    lns.forEach((l, i) => {
      const d = (n - 1 - i) * 0.03,
        o = ez(rp(P, d + 0.02, d + 0.18));
      setL(l, 1 - o, o * 14);
    });
    if (meta) {
      const o = ez(rp(P, 0.02, 0.16));
      setL(meta, 1 - o, o * 10);
    }
    if (st && st.n) {
      const n = st.n;
      for (let i = 0; i < n; i++) {
        const a = 0.36 + i * 0.05,
          d = 0.82 + (n - 1 - i) * 0.02,
          v = ez(rp(P, a, a + 0.14)) * (1 - ez(rp(P, d, d + 0.1)));
        if (Math.abs(v - st.v[i]) > 0.002 || v === 0 || v === 1) {
          st.v[i] = v;
          paint(st.L[i], v);
        }
      }
    }
  }
  function frame(now) {
    raf = 0;
    const dt = Math.min(80, last ? now - last : 16);
    last = now;
    const vh = innerHeight;
    let moving = false;
    if (stage) {
      const tr = Math.max(1, hero.offsetHeight - vh),
        pt = cl(-hero.getBoundingClientRect().top / tr, 0, 3);
      if (hp < 0) hp = pt;
      else {
        hp += (pt - hp) * (1 - Math.exp(-dt / 170));
        if (Math.abs(pt - hp) < 0.0005) hp = pt;
        else moving = true;
      }
      hero_(hp);
    }
    const a = 1 - Math.exp(-dt / 105);
    for (let k = 0; k < T.length; k++) {
      const it = T[k];
      if (it.hero || !it.vis || !it.n) continue;
      const top = it.el.getBoundingClientRect().top;
      for (let i = 0; i < it.n; i++) {
        const y = top + it.o[i],
          tg = cl((vh * 0.94 - y - i * 10) / (vh * 0.17), 0, 1);
        let v = it.v[i];
        if (v === tg) continue;
        v += (tg - v) * a;
        if (Math.abs(tg - v) < 0.004) v = tg;
        else moving = true;
        it.v[i] = v;
        paint(it.L[i], v);
      }
    }
    const y = scrollY;
    if (y !== sy) {
      sy = y;
      moving = true;
    }
    idle = moving ? 0 : idle + 1;
    if (idle < 3) raf = requestAnimationFrame(frame);
  }
  const wake = () => {
    idle = 0;
    if (!raf) {
      last = 0;
      raf = requestAnimationFrame(frame);
    }
  };
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        const it = e.target._it;
        if (it) {
          it.vis = e.isIntersecting;
          if (it.vis) wake();
        }
      }),
    { rootMargin: '35% 0px 35% 0px' }
  );
  T.forEach((it) => {
    if (!it.hero) {
      it.el._it = it;
      io.observe(it.el);
    }
  });
  const remeasure = () => {
    T.forEach(meas);
    geo();
    lp = -9;
    wake();
  };
  let rt = 0;
  const onrs = () => {
    clearTimeout(rt);
    rt = setTimeout(remeasure, 160);
  };
  const safe = () => {
    T.forEach((it) =>
      it.w.forEach((w) => {
        w.style.opacity = '1';
        w.style.filter = 'none';
      })
    );
    if (pic0) {
      pic0.style.cssText = '';
      if (pic) pic.style.scale = '';
    }
  };
  try {
    remeasure();
    document.fonts &&
      document.fonts.ready &&
      document.fonts.ready.then(() => {
        try {
          remeasure();
        } catch (_) {
          safe();
        }
      });
    addEventListener('scroll', wake, { passive: true });
    addEventListener('resize', onrs);
  } catch (e) {
    safe();
  }
  off.push(() => {
    cancelAnimationFrame(raf);
    clearTimeout(rt);
    io.disconnect();
    removeEventListener('scroll', wake);
    removeEventListener('resize', onrs);
  });
  if (meta)
    setTimeout(() => {
      meta.style.transition = 'none';
    }, 2400);
}
function mountMotion() {
  (window.__moOff || []).forEach((f) => {
    try {
      f();
    } catch (_) {}
  });
  window.__moOff = [];
  const off = window.__moOff;
  const fc = window.__fromCard;
  window.__fromCard = false;
  const cs = $('.case', app),
    cf = cs && $('.cflow.v2', cs);
  if (!cs || !cf) return;
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  cs.classList.add('mo');
  if (fc) cs.classList.add('skiph');
  /* hero title: lines enter from opposite sides, a single word enters letter by letter from both sides */
  const h1 = $('.chero h1', cs);
  if (h1) {
    const inner = h1.querySelector('.ln>span');
    const parts = inner ? inner.innerHTML.split(/<br\s*\/?>/i) : [];
    if (parts.length) {
      const letters = parts.length === 1 && !AR && !/[\s&<]/.test(parts[0]);
      h1.innerHTML = parts
        .map(
          (t, li) =>
            `<span class="ln${letters ? ' lt' : ''}" style="--sd:${li % 2 ? 1 : -1}"><span>${letters ? [...t].map((c, i) => `<span class="hl" style="--i:${i};--sd:${i % 2 ? 1 : -1}">${c}</span>`).join('') : t}</span></span>`
        )
        .join('');
    }
  }
  requestAnimationFrame(() => requestAnimationFrame(() => cs.classList.add('hi')));
  /* headings */
  try {
    mountScrub(cs, cf, off, innerWidth > 800);
  } catch (err) {
    console.warn('scrub', err);
  }
  /* groups: the container is watched (a clipped child never reports as visible), children wipe up in turn, stats count up */
  const groups = [...$$('.pg,.gl,.tl,.st,.sts,.dts,.swt,.cq,.cchk', cf)];
  groups.forEach((g) => {
    if (g.matches('.swt')) g.classList.remove('rv');
    [...g.children].forEach((c, i) => {
      c.style.setProperty('--i', i);
      c.classList.remove('rv');
      c.classList.add('gi');
    });
  });
  $$('.sts b', cf).forEach((b) => {
    const m = b.textContent.trim().match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
    if (!m || (m[2].length > 1 && m[2][0] === '0')) return;
    b.dataset.pre = m[1];
    b.dataset.to = m[2];
    b.dataset.post = m[3];
    b.textContent = m[1] + '0' + m[3];
  });
  const count = (b) => {
    const to = +b.dataset.to,
      dec = (b.dataset.to.split('.')[1] || '').length,
      t0 = performance.now() + 300;
    (function f(n) {
      const p = Math.min(1, Math.max(0, (n - t0) / 1700));
      b.textContent = b.dataset.pre + (to * (1 - Math.pow(1 - p, 4))).toFixed(dec) + b.dataset.post;
      if (p < 1) requestAnimationFrame(f);
    })(performance.now());
  };
  const gio = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        gio.unobserve(e.target);
        [...e.target.children].forEach((c) => {
          c.classList.add('on');
          const b = c.querySelector('b[data-to]');
          if (b) count(b);
        });
      }),
    { threshold: 0.2, rootMargin: '0px 0px -6% 0px' }
  );
  groups.forEach((g) => gio.observe(g));
  off.push(() => gio.disconnect());
  /* scroll-linked: bands grow to full bleed, screens flatten, ribbon sweeps along a 3D arc */
  const bands = [...$$('.scn.k-ink,.scn.k-tone', cf)],
    tilts = [...$$('.sx .shf', cf)],
    rib = $('.rib', cf),
    rcs = rib ? [...rib.querySelectorAll('.rc')] : [];
  const cl = (v, a, b) => Math.min(b, Math.max(a, v));
  let tk = false;
  const set = (el, k, v) => {
    if (el['_' + k] !== v) {
      el['_' + k] = v;
      el.style.setProperty(k, v);
    }
  };
  const upd = () => {
    tk = false;
    const vh = innerHeight,
      vw = innerWidth;
    bands.forEach((b) =>
      set(b, '--g', cl((vh * 0.96 - b.getBoundingClientRect().top) / (vh * 0.5), 0, 1).toFixed(3))
    );
    tilts.forEach((t) =>
      set(t, '--t', cl((vh - t.getBoundingClientRect().top) / (vh * 0.7), 0, 1).toFixed(3))
    );
    if (rib && rcs.length) {
      const r = rib.getBoundingClientRect();
      if (r.bottom > -50 && r.top < vh + 50) {
        const p = cl(-r.top / Math.max(1, r.height - vh), 0, 1),
          cw = rcs[0].offsetWidth,
          gap = cw * 0.14,
          rowW = rcs.length * cw + (rcs.length - 1) * gap,
          x0 = vw * 0.92 + (vw * 0.08 - rowW - vw * 0.92) * p;
        rcs.forEach((c, i) => {
          const left = x0 + i * (cw + gap),
            u = cl((left + cw / 2 - vw / 2) / (vw / 2), -1.7, 1.7),
            y = u * u * 64,
            z = -Math.min(u * u, 2.6) * 170;
          c.style.transform = `translate3d(${left.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateY(${(-u * 24).toFixed(2)}deg) rotateZ(${(u * 3.2).toFixed(2)}deg)`;
        });
      }
    }
  };
  const req = () => {
    if (!tk) {
      tk = true;
      requestAnimationFrame(upd);
    }
  };
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  off.push(() => {
    removeEventListener('scroll', req);
    removeEventListener('resize', req);
  });
  upd();
  /* asterisk cursor over images */
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    let el = $('#ast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ast';
      el.innerHTML = '<i></i><i></i><i></i>';
      document.body.append(el);
    }
    let x = -99,
      y = -99,
      tx = -99,
      ty = -99,
      rot = 0,
      raf = 0;
    const mv = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      el.classList.toggle(
        'on',
        !!(e.target.closest && e.target.closest('.case.mo .cimg:not(.cnt),.case.mo .rib'))
      );
    };
    addEventListener('pointermove', mv, { passive: true });
    (function loop() {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      rot += 1.1 + (Math.abs(tx - x) + Math.abs(ty - y)) * 0.12;
      el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${rot.toFixed(1)}deg)`;
      raf = requestAnimationFrame(loop);
    })();
    off.push(() => {
      removeEventListener('pointermove', mv);
      cancelAnimationFrame(raf);
      el.classList.remove('on');
    });
  }
}
