/* Home Fan view: the curved wall of panels, scroll sound and wheel / touch / keyboard control. */
/* ---- home: wheel view, ported from the reference ring + its sound + orbit loader ---- */
document.addEventListener('click', (e) => {
  const bk = e.target.closest && e.target.closest('.cback,[data-back]');
  if (bk) {
    go(window.__prev && !/^#\/work\//.test(window.__prev) ? window.__prev : '#/');
    return;
  }
  const b = e.target.closest && e.target.closest('.vvw button');
  if (!b) return;
  const m = b.dataset.vm;
  if (m === vmode() || window.__swb) return;
  const sel = (c) => c.closest('#fan') || c.closest('#rl'),
    olds = $$('.card', app)
      .filter(sel)
      .map((c) => {
        const r = c.getBoundingClientRect();
        return { x: r.x, y: r.y, w: r.width, h: r.height, o: +getComputedStyle(c).opacity };
      });
  try {
    localStorage.setItem('hv', m);
  } catch (_) {}
  document.body.classList.remove('pre');
  window.__sw = 1;
  window.__hold = performance.now() + 1800;
  window.__swb = 1;
  render(cur);
  window.__sw = 0;
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
    window.__swb = 0;
    return;
  }
  requestAnimationFrame(() => {
    const news = $$('.card', app).filter((c) => c.closest('#rl'));
    news.forEach((c, i) => {
      const o = olds[i];
      if (!o || !o.w) return;
      const r = c.getBoundingClientRect(),
        wh = false;
      if (!r.width) return;
      const sc = Math.max(0.08, o.w / r.width),
        c0x = o.x + o.w / 2,
        c0y = o.y + o.h / 2,
        c1x = r.x + r.width / 2,
        c1y = r.y + r.height / 2;
      let tx, ty;
      if (wh) {
        tx = c0x - r.x - sc * (c1x - r.x);
        ty = c0y - r.y - sc * (c1y - r.y);
      } else {
        tx = c0x - c1x;
        ty = c0y - c1y;
      }
      const fo = +getComputedStyle(c).opacity;
      c.animate(
        [
          { translate: `${tx}px ${ty}px`, scale: String(sc), opacity: o.o },
          { translate: '0px 0px', scale: '1', opacity: fo }
        ],
        { duration: 1000, delay: i * 16, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'backwards' }
      );
    });
    setTimeout(() => {
      window.__swb = 0;
    }, 1400);
  });
});
const SND = {
  ctx: null,
  muted: false,
  on: false,
  idx: 0,
  notes: [523.25, 587.33, 659.25, 783.99, 880, 1046.5]
};
SND.ui = () => {
  const b = document.getElementById('vsd');
  if (!b) return;
  const on = SND.on && !SND.muted;
  b.setAttribute('aria-pressed', on ? 'true' : 'false');
  b.classList.toggle('on', on);
  b.querySelector('span').textContent = on ? 'Sound on' : 'Sound off';
};
SND.unlock = () => {
  const C = window.AudioContext || window.webkitAudioContext;
  if (!C) return;
  try {
    navigator.audioSession && (navigator.audioSession.type = 'playback');
  } catch (_) {}
  try {
    SND.ctx = SND.ctx || new C();
    SND.ctx
      .resume()
      .then(() => {
        SND.on = SND.ctx.state === 'running';
        SND.ui();
      })
      .catch(() => {});
  } catch (_) {}
};
SND.nb = null;
SND.tick = (v = 0.5) => {
  const e = SND.ctx;
  if (!e || e.state !== 'running' || SND.muted) return;
  const t = e.currentTime;
  v = Math.min(1, Math.max(0, v));
  if (!SND.nb) {
    const n = (e.sampleRate * 0.12) | 0,
      b = e.createBuffer(1, n, e.sampleRate),
      d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    SND.nb = b;
  }
  const src = e.createBufferSource();
  src.buffer = SND.nb;
  src.playbackRate.value = 0.9 + Math.random() * 0.3;
  const bp = e.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = 1500 + Math.random() * 900;
  bp.Q.value = 0.9;
  const g = e.createGain();
  g.gain.setValueAtTime(1e-4, t);
  g.gain.exponentialRampToValueAtTime(0.045 + 0.07 * v, t + 0.006);
  g.gain.exponentialRampToValueAtTime(1e-4, t + 0.09);
  src.connect(bp);
  bp.connect(g);
  g.connect(e.destination);
  src.start(t);
  src.stop(t + 0.12);
  const o = e.createOscillator(),
    og = e.createGain();
  o.type = 'sine';
  o.frequency.setValueAtTime(170, t);
  o.frequency.exponentialRampToValueAtTime(92, t + 0.07);
  og.gain.setValueAtTime(1e-4, t);
  og.gain.exponentialRampToValueAtTime(0.02 + 0.03 * v, t + 0.004);
  og.gain.exponentialRampToValueAtTime(1e-4, t + 0.08);
  o.connect(og);
  og.connect(e.destination);
  o.start(t);
  o.stop(t + 0.1);
};
['pointerdown', 'keydown', 'touchend'].forEach((ev) =>
  addEventListener(
    ev,
    (e) => {
      if (
        SND.on ||
        !document.getElementById('vsd') ||
        (e.target.closest && e.target.closest('#vsd'))
      )
        return;
      SND.unlock();
    },
    true
  )
);
document.addEventListener('click', (e) => {
  if (!(e.target.closest && e.target.closest('#vsd'))) return;
  if (SND.on && !SND.muted) SND.muted = true;
  else {
    SND.muted = false;
    SND.unlock();
  }
  SND.ui();
});
function vIntro() {
  const root = $('.vh', app);
  if (!root) return;
  const first = !window.__pld;
  window.__pld = 1;
  if (!first || matchMedia('(prefers-reduced-motion:reduce)').matches) {
    window.__introActive = false;
    document.body.classList.remove('pre');
    requestAnimationFrame(() => root.classList.add('go'));
    return;
  }
  window.__introActive = true;
  document.body.classList.add('pre');
  const G = 5,
    items = PR.slice(0, G);
  const ov = document.createElement('div');
  ov.className = 'vpl';
  ov.setAttribute('aria-hidden', 'true');
  ov.innerHTML = `<div class="vor"><div class="vorb">${items.map((p) => `<div class="vot"><img src="${A(p.s + '-1')}" alt=""></div>`).join('')}</div><div class="voc"><b>000</b><span></span></div></div>`;
  document.body.appendChild(ov);
  const ths = $$('.vot', ov),
    box = $('.vorb', ov),
    num = $('b', ov),
    tt = $('.voc span', ov);
  let u = 0,
    t0 = 0,
    pv = 0,
    lo = -1,
    run = false;
  const bn = (x) => Math.min(1, Math.max(0, x)),
    xn = (e) => (e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2),
    Sn = (e) => 1 - Math.pow(1 - e, 3),
    D = 2600;
  const tk = (now) => {
    if (!t0) t0 = pv = now;
    const dt = (now - pv) / 1e3;
    pv = now;
    const r = Math.min(1, (now - t0) / D),
      v = 1 / G,
      o = Math.min(G - 1, Math.floor(r * G));
    num.textContent = String(Math.round(xn(r) * 100)).padStart(3, '0');
    ths.forEach((el, e) => {
      const n = Sn(bn((r - e * v * 0.8) / (v * 0.7)));
      el.style.opacity = n;
      el.style.transform = `translate(-50%,-50%) rotate(${(e * 360) / G}deg) translateY(-19vmin) rotate(${(-(e * 360) / G - u).toFixed(2)}deg) scale(${(0.6 + 0.4 * n).toFixed(3)})`;
    });
    u += dt * (24 + 90 * xn(r));
    box.style.transform = `rotate(${u.toFixed(2)}deg)`;
    if (o !== lo) {
      lo = o;
      tt.textContent = items[o].n;
    }
    if (r < 1) requestAnimationFrame(tk);
    else {
      num.textContent = '100';
      setTimeout(() => {
        window.__introActive = false;
        document.body.classList.remove('pre');
        ov.classList.add('out');
        root.classList.add('go');
        setTimeout(() => ov.remove(), 1000);
      }, 300);
    }
  };
  const go = () => {
    if (run) return;
    run = true;
    requestAnimationFrame(tk);
  };
  const im0 = new Image();
  im0.onload = im0.onerror = go;
  im0.src = A(items[0].s + '-1');
  setTimeout(go, 700);
}
function mountFan() {
  const fan = $('#fan', app);
  if (!fan) return;
  const N = PR.length,
    rm = matchMedia('(prefers-reduced-motion:reduce)').matches,
    rad = Math.PI / 180,
    root = fan.closest('.vh'),
    cap = $('.vcap', app),
    vt = $('#vtt', app),
    ttl = $('#vpn', app),
    cat = $('#vcat', app),
    no = $('#vno', app),
    tpl = fan.querySelector('.fcard').cloneNode(true);
  let cards = [...fan.querySelectorAll('.fcard')],
    Q = cards.length;
  const mk = () => ({
    h: 0,
    pi: -1,
    on: null,
    tb: null,
    im: false,
    s: 99,
    bl: -1,
    bk: null,
    imE: null,
    inE: null
  });
  const S = { target: 0, pos: 0, tx: 0, ty: 0 },
    st = cards.map(mk),
    L = {},
    TB = [];
  let E = rm ? 1 : 0,
    t0 = rm ? 1 : 0,
    hov = -1,
    li = -1,
    dn = null,
    snap = 0,
    sk = null,
    lt = 0,
    opn = 0;
  const sm = (a, b, x) => {
      x = Math.min(1, Math.max(0, (x - a) / (b - a)));
      return x * x * (3 - 2 * x);
    },
    cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
    md = (x, n) => ((x % n) + n) % n;
  /* each slot is a flat panel on a curved wall: it turns about its own axis as it moves along the arc and bends with the wall (bnd); arc() maps slot offset to distance on the arc */
  const K = 6,
    TH = 74,
    th = (s) => TH * sm(0.1, 3.3, s),
    pitch = (s) => L.cw * Math.cos(th(s) * rad) * 0.99 + L.g,
    bnd = (s) => th(s + 0.5) - th(s - 0.5);
  let BM = 0;
  for (let i = 0; i <= 700; i++) BM = Math.max(BM, bnd(i * 0.01));
  const arc = (s) => {
    if (s <= 0) return s * L.p0;
    const h = 0.04,
      i = s / h,
      k = Math.floor(i),
      M = TB.length - 1;
    if (k >= M) return TB[M] + (s - M * h) * L.ps;
    return TB[k] + (TB[k + 1] - TB[k]) * (i - k);
  };
  const lay = () => {
    const W = fan.clientWidth,
      H = fan.clientHeight;
    if (!W) return false;
    const mob = W < 700,
      tab = W < 1100,
      ph = -8 * rad,
      sn = Math.sin(ph),
      cs = Math.cos(ph);
    let ch = mob ? cl(H * 0.31, 200, 310) : cl(H * 0.31, 230, 350);
    ch = Math.min(ch, W * (mob ? 0.5 : 0.36) * 1.25);
    const cw = ch * 0.8,
      x0 = W * (mob ? 0.36 : tab ? 0.3 : 0.27),
      y0 = Math.max(H * (mob ? 0.345 : 0.31), (mob ? 84 : 100) + ch / 2),
      xe = W * (mob ? 1.12 : 0.96),
      ye = H * (mob ? 0.8 : 1.02),
      a = xe - x0,
      b = ye - y0,
      dn2 = 2 * (b * cs - a * sn);
    const R = dn2 > 0 ? (a * a + b * b) / dn2 : W * 0.6,
      cx = x0 - R * sn,
      cy = y0 + R * cs,
      g = mob ? 5 : cl(cw * 0.03, 6, 10);
    Object.assign(L, { W, H, cw, ch, R, ph, cx, cy, g, mob });
    L.p0 = pitch(0);
    L.ps = pitch(99);
    TB.length = 0;
    let A = 0;
    TB.push(0);
    for (let i = 0; i < 1200; i++) {
      A += pitch((i + 0.5) * 0.04) * 0.04;
      TB.push(A);
    }
    let sE = 48,
      phe = Math.atan2(xe - cx, cy - ye);
    for (let i = 0; i < TB.length; i++) {
      const f = ph + TB[i] / R;
      if (cx + R * Math.sin(f) > W + cw * 0.1 || cy - R * Math.cos(f) > H + ch * 0.45) {
        sE = i * 0.04;
        phe = f;
        break;
      }
    }
    L.sE = sE;
    const nQ = cl(Math.ceil(sE) + 3, 8, 48);
    while (Q < nQ) {
      const n = tpl.cloneNode(true);
      n.querySelector('.in').innerHTML = '';
      n.setAttribute('aria-hidden', 'true');
      n.style.pointerEvents = 'none';
      n.tabIndex = -1;
      fan.append(n);
      cards.push(n);
      st.push(mk());
      Q++;
    }
    while (Q > nQ) {
      const n = cards.pop();
      st.pop();
      n.remove();
      Q--;
    }
    cards.forEach((n) => {
      n.style.width = cw + 'px';
      n.style.height = ch + 'px';
    });
    st.forEach((o, k) => {
      o.bk = o.bk && cards[k].contains(o.bk) ? o.bk : cards[k].querySelector('.bk');
      o.imE = cards[k].querySelector('.im');
      o.inE = cards[k].querySelector('.in');
    });
    fan.style.setProperty('--cw', cw.toFixed(2) + 'px');
    fan.style.setProperty('--ch', ch.toFixed(2) + 'px');
    fan.style.setProperty('--K', K);
    const Bt = BM * rad,
      Rc = cw / Bt,
      dl = Bt / K;
    cards.forEach((n) => {
      const im = n.querySelector('.im');
      let sl = im.querySelectorAll('.sl');
      if (sl.length !== K) {
        sl.forEach((x) => x.remove());
        for (let k = 0; k < K; k++) {
          const e = document.createElement('i');
          e.className = 'sl';
          im.append(e);
        }
        sl = im.querySelectorAll('.sl');
      }
      sl.forEach((e, k) => {
        const bc = (k + 0.5 - K / 2) * dl,
          X = Rc * Math.sin(bc),
          xk = ((k + 0.5) * cw) / K - cw / 2;
        e.style.cssText = `--k:${k};--dx:${(X - xk).toFixed(3)}px;--z:${(Rc * (1 - Math.cos(bc))).toFixed(3)}px;--b:${(-bc / rad).toFixed(3)};--sh:${((k / (K - 1) - 0.5) * 0.035 + 0.015).toFixed(3)}`;
      });
    });
    const hh = (ch * cs + cw * Math.abs(sn)) / 2;
    cap.style.left = Math.round(x0 - cw / 2) + 'px';
    cap.style.top = Math.round(y0 + hh + 16) + 'px';
    return true;
  };
  const upd = (ip) => {
    if (ip === li) return;
    const first = li < 0;
    li = ip;
    const f = () => {
      ttl.textContent = PR[ip].n;
      cat.textContent = PR[ip].tag + ', ' + PR[ip].yr;
      no.textContent = String(ip + 1).padStart(2, '0');
    };
    clearTimeout(upd.t);
    if (first || rm) {
      f();
      return;
    }
    vt.classList.add('sw');
    upd.t = setTimeout(() => {
      f();
      vt.classList.remove('sw');
    }, 170);
  };
  const fill = (n, k, pi) => {
    const p = PR[pi],
      o = st[k];
    o.pi = pi;
    o.im = false;
    n.dataset.s = p.s;
    n.setAttribute('href', U('#/work/' + p.s));
    n.setAttribute('aria-label', p.n + ', ' + p.tag);
    o.imE.style.setProperty('--tone', p.tone);
    o.inE.innerHTML = '';
    n.title = p.n;
    o.imE.style.setProperty('--bg', `url(${AU(p.s + '-1')})`);
  };
  const me = (now, dt) => {
    if (!L.W && !lay()) return;
    S.pos += (S.target - S.pos) * (rm ? 1 : 1 - Math.exp(-dt * 5.5));
    const mv = Math.abs(S.target - S.pos);
    if (!t0 && root && root.classList.contains('go')) t0 = now;
    if (t0 && E < 1) E = cl((now - t0) / 2300);
    const base = Math.floor(S.pos),
      rd = Math.round(S.pos);
    if (sk === null) sk = rd;
    else if (rd !== sk) {
      sk = rd;
      if (SND.on && !SND.muted && now - lt > 60) {
        lt = now;
        SND.tick(cl(mv * 0.9));
      }
    }
    upd(md(rd, N));
    for (let k = 0; k < Q; k++) {
      const n = cards[k],
        o = st[k],
        j = base - 1 + md(k - base + 1, Q),
        s = j - S.pos,
        pi = md(j, N);
      if (o.pi !== pi) fill(n, k, pi);
      const er = cl(E * 1.63 - Math.min(Math.max(0, s), 6) * 0.05),
        e = 1 - Math.pow(1 - er, 3),
        se = s + (1 - e) * 8,
        phi = L.ph + arc(se) / L.R,
        x = L.cx + L.R * Math.sin(phi),
        y = L.cy - L.R * Math.cos(phi),
        deg = phi / rad,
        ty = th(se);
      const inter = s > -0.45 && s < 9 && e > 0.9,
        tb = Math.abs(s) < 0.5 && e > 0.9,
        tg = hov === k && inter ? 1 : 0;
      o.h += (tg - o.h) * (dt ? 1 - Math.exp(-dt * 10) : 1);
      o.s = s;
      const sc = s < 0 ? 1 + s * 0.07 : 1,
        oo =
          (s < 0 ? cl(1 + s * 1.15) : 1) *
          (1 - 0.55 * sm(5, Math.max(6, L.sE), s)) *
          (1 - (L.mob ? sm(L.W * 0.78, L.W * 0.98, x) : sm(L.W, L.W + L.cw * 0.22, x))) *
          cl(e * 3);
      n.style.transform = `translate3d(${(x - L.cw / 2).toFixed(2)}px,${(y - L.ch / 2).toFixed(2)}px,0) rotate(${deg.toFixed(3)}deg) translateY(${(-14 * o.h).toFixed(2)}px) scale(${sc.toFixed(4)})`;
      o.bk.style.transform = `perspective(1500px) rotateY(${(-ty).toFixed(2)}deg)`;
      o.imE.style.setProperty('--dk', (0.3 * sm(0, TH, ty)).toFixed(3));
      const cv = cl(bnd(se) / BM, 0, 1);
      o.imE.style.setProperty('--cv', cv.toFixed(3));
      const fl = cv < 0.04;
      if (o.fl !== fl) {
        o.fl = fl;
        n.classList.toggle('fl', fl);
      }
      if (se < 5.6 && !o.im) {
        o.inE.innerHTML = `<img src="${A(PR[pi].s + '-1')}" alt="" draggable="false" onerror="this.remove()">`;
        o.im = true;
      } else if (se > 7.5 && o.im) {
        o.inE.innerHTML = '';
        o.im = false;
      }
      const bl = Math.round(sm(3.6, Math.max(9, L.sE * 0.92), s) * 7) / 2;
      if (o.bl !== bl) {
        o.bl = bl;
        n.style.filter = bl ? `blur(${bl}px)` : '';
      }
      n.style.opacity = oo.toFixed(3);
      n.style.zIndex = String(Math.max(1, 1000 - Math.round(s * 20)) + (o.h > 0.02 ? 100 : 0));
      n.style.setProperty('--hv', o.h.toFixed(3));
      n.dataset.rot = deg.toFixed(2);
      if (o.on !== inter) {
        o.on = inter;
        n.style.pointerEvents = inter ? 'auto' : 'none';
        inter ? n.removeAttribute('aria-hidden') : n.setAttribute('aria-hidden', 'true');
      }
      if (o.tb !== tb) {
        o.tb = tb;
        n.tabIndex = tb ? 0 : -1;
      }
    }
  };
  const ok = () =>
    fan.isConnected &&
    !mvOn &&
    !busy &&
    !window.__introActive &&
    !$('#cm').classList.contains('open');
  const nudge = (d) => {
    S.target += d;
    clearTimeout(snap);
    snap = setTimeout(() => {
      S.target = Math.round(S.target);
    }, 170);
  };
  const wh = (e) => {
    if (!fan.isConnected) {
      removeEventListener('wheel', wh);
      return;
    }
    if (!ok()) return;
    e.preventDefault();
    let d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (e.deltaMode === 1) d *= 33;
    nudge(cl(d, -160, 160) * 0.0042);
  };
  addEventListener('wheel', wh, { passive: false });
  const kd = (e) => {
    if (!fan.isConnected) {
      removeEventListener('keydown', kd);
      return;
    }
    if (
      !ok() ||
      (/INPUT|TEXTAREA|BUTTON|A/.test(e.target.tagName) &&
        e.key !== 'ArrowDown' &&
        e.key !== 'ArrowUp' &&
        e.key !== 'ArrowRight' &&
        e.key !== 'ArrowLeft')
    )
      return;
    const nx = e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === 'ArrowRight',
      pv = e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'ArrowLeft';
    if (!nx && !pv) return;
    e.preventDefault();
    clearTimeout(snap);
    S.target = Math.round(S.target) + (nx ? 1 : -1);
  };
  addEventListener('keydown', kd);
  fan.addEventListener(
    'touchstart',
    (e) => {
      S.tx = e.touches[0].clientX;
      S.ty = e.touches[0].clientY;
    },
    { passive: true }
  );
  fan.addEventListener(
    'touchmove',
    (e) => {
      const x = e.touches[0].clientX,
        y = e.touches[0].clientY;
      if (ok()) nudge((S.tx - x + (S.ty - y)) * 0.0105);
      S.tx = x;
      S.ty = y;
    },
    { passive: true }
  );
  fan.addEventListener('touchend', () => nudge(0), { passive: true });
  fan.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse') return;
    const c = e.target.closest && e.target.closest('.fcard');
    hov = c ? cards.indexOf(c) : -1;
  });
  fan.addEventListener('pointerleave', () => {
    hov = -1;
  });
  fan.addEventListener('pointerdown', (e) => {
    dn = { x: e.clientX, y: e.clientY };
  });
  /* a click on the front panel opens it; a click on any other panel slides it to the front first, then opens it */
  fan.addEventListener(
    'click',
    (e) => {
      if (dn && Math.hypot(e.clientX - dn.x, e.clientY - dn.y) > 12) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const c = e.target.closest && e.target.closest('.fcard');
      if (!c || !ok()) return;
      const k = cards.indexOf(c);
      if (k < 0 || Math.abs(st[k].s) < 0.3) return;
      e.preventDefault();
      e.stopPropagation();
      clearTimeout(snap);
      S.target = Math.round(S.pos + st[k].s);
      clearTimeout(opn);
      opn = setTimeout(
        () => {
          if (fan.isConnected && !busy && !mvOn) openCase(c);
        },
        rm ? 60 : 640
      );
    },
    true
  );
  if (window.__pld && root) requestAnimationFrame(() => root.classList.add('go'));
  let vis = true,
    last = performance.now();
  const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting));
  io.observe(fan);
  const ro = new ResizeObserver(() => {
    if (!fan.isConnected) {
      ro.disconnect();
      return;
    }
    lay();
  });
  ro.observe(fan);
  SND.ui();
  (function loop(now) {
    if (!fan.isConnected) {
      io.disconnect();
      ro.disconnect();
      return;
    }
    const dt = Math.min(0.05, (now - last) / 1e3);
    last = now;
    if (vis && !document.hidden) me(now, dt);
    requestAnimationFrame(loop);
  })(last);
}
