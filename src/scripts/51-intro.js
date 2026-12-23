/* Home entrance: the splash (who this is), then the cards appear. */
function playIntro() {
  const fan = $('.vh', app);
  const reveal = () => {
    window.__introActive = false;
    if (fan) {
      document.body.classList.remove('pre');
      fan.classList.add('go');
      return;
    }
    const cs = $$('.card', app);
    const delay = (on) =>
      cs.forEach((c, i) => {
        c.querySelector('.im').style.transitionDelay = on ? 0.3 + (i % PR.length) * 0.12 + 's' : '';
        c.querySelector('.cap .roll').style.transitionDelay = on
          ? 1.1 + (i % PR.length) * 0.12 + 's'
          : '';
      });
    delay(true);
    document.body.classList.remove('pre');
    setTimeout(() => delay(false), 4000);
  };
  if (window.__pld || matchMedia('(prefers-reduced-motion:reduce)').matches) {
    window.__pld = 1;
    requestAnimationFrame(reveal);
    return;
  }
  window.__pld = 1;
  window.__introActive = true;
  document.body.classList.add('pre');
  splash(reveal);
}

/* Text entrance, same feel as meligy.site: each letter (or word) comes up out of a blur.
   Arabic letters join, so Arabic always goes word by word. The markup is restored at the end. */
function blurIn(el, { delay = 0, step = 45, dur = 550, y = 10, blur = 10, words = false } = {}) {
  if (!el || matchMedia('(prefers-reduced-motion:reduce)').matches) return 0;
  const html = el.innerHTML,
    tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT),
    nodes = [],
    bits = [];
  while (tw.nextNode()) nodes.push(tw.currentNode);
  const bit = (txt) => {
    const b = document.createElement('span');
    b.style.display = 'inline-block';
    b.textContent = txt;
    bits.push(b);
    return b;
  };
  nodes.forEach((n) => {
    const f = document.createDocumentFragment();
    n.nodeValue.split(/(\s+)/).forEach((w) => {
      if (!w) return;
      if (/^\s+$/.test(w)) return f.append(' ');
      if (words || AR) return f.append(bit(w));
      const g = document.createElement('span');
      g.style.cssText = 'display:inline-block;white-space:nowrap';
      [...w].forEach((c) => g.append(bit(c)));
      f.append(g);
    });
    n.replaceWith(f);
  });
  bits.forEach((b, i) =>
    b.animate(
      [
        { opacity: 0, transform: `translateY(${y}px)`, filter: `blur(${blur}px)` },
        { opacity: 1, transform: 'none', filter: 'blur(0px)' }
      ],
      { duration: dur, delay: delay + i * step, easing: 'cubic-bezier(.25,.6,.3,1)', fill: 'backwards' }
    )
  );
  const total = delay + bits.length * step + dur;
  setTimeout(() => {
    el.innerHTML = html;
  }, total + 60);
  return total;
}
/* Blocks (photo, buttons, badge) rise and grow a little, like the photo on meligy.site. */
const riseIn = (el, delay, y = 40, dur = 900) =>
  el &&
  el.animate(
    [
      { opacity: 0, transform: `translateY(${y}px) scale(.9)` },
      { opacity: 1, transform: 'none' }
    ],
    { duration: dur, delay, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }
  );

/* Splash: photo in its corner marks, then the name and the role letter by letter.
   Photo and name then travel to their places in the hero. */
function splash(reveal) {
  const h1 = $('.ihi', app),
    port = $('.iport', app),
    ov = document.createElement('div');
  ov.className = 'spl';
  ov.setAttribute('aria-hidden', 'true');
  const mark = (c) =>
    `<svg class="spm ${c}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 15V4h11M9.5 .8L13 4 9.5 7.2"/></svg>`;
  ov.innerHTML = `<div class="spw"><div class="spp"><div class="spc"><img src="${A('portrait')}" alt=""></div>${['a', 'b', 'c', 'd'].map(mark).join('')}</div><div class="spn">${h1.innerHTML}</div><div class="spr">${t('role')}</div></div>`;
  document.body.appendChild(ov);
  h1.style.visibility = 'hidden';
  if (port) port.style.visibility = 'hidden';
  const name = $('.spn', ov),
    pic = $('.spc', ov);

  // real loading: fonts, the portrait and the first project pictures (4s at most)
  let ready = false,
    skipped = false,
    done = false,
    min = 0;
  const imgs = [$('img', pic), ...$$('.card img', app).slice(0, 3)].map((i) =>
    i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r))
  );
  Promise.race([
    Promise.all([document.fonts ? document.fonts.ready : 0, ...imgs]),
    new Promise((r) => setTimeout(r, 4000))
  ]).then(() => (ready = true));

  const start = () => {
    ov.classList.add('on');
    riseIn($('.spp', ov), 0, 100, 1000);
    $$('.spm', ov).forEach((m, i) => riseIn(m, 450 + i * 70, 0, 500));
    blurIn(name, { delay: 450, step: 48 });
    min = performance.now() + blurIn($('.spr', ov), { delay: 1050, step: 32 }) + 450;
    wait();
  };
  const wait = () => {
    if (skipped || (ready && performance.now() > min)) leave();
    else requestAnimationFrame(wait);
  };
  const leave = () => {
    if (done) return;
    done = true;
    removeEventListener('pointerdown', skip);
    removeEventListener('keydown', skip);
    const end = () => {
      h1.style.visibility = '';
      if (port) port.style.visibility = '';
      ov.remove();
    };
    if (!h1.isConnected) {
      reveal();
      return end();
    }
    h1.style.animation = 'none';
    if (port) port.style.animation = 'none';
    const opt = { duration: 1300, easing: 'cubic-bezier(.7,0,.15,1)', fill: 'forwards' };
    const a = name.getBoundingClientRect(),
      b = h1.getBoundingClientRect(),
      k = parseFloat(getComputedStyle(h1).fontSize) / parseFloat(getComputedStyle(name).fontSize);
    // both boxes hold one line of text, so line their middles up
    name.animate(
      {
        transform: [
          'none',
          `translate(${b.left - a.left}px,${b.top + b.height / 2 - a.top - (a.height * k) / 2}px) scale(${k})`
        ]
      },
      opt
    ).onfinish = end;
    if (port) {
      const p = pic.getBoundingClientRect(),
        q = port.getBoundingClientRect();
      pic.animate(
        {
          transform: [
            'none',
            `translate(${q.left - p.left}px,${q.top - p.top}px) scale(${q.width / p.width})`
          ]
        },
        opt
      );
    }
    ov.classList.add('out');
    setTimeout(() => {
      reveal();
      blurIn($('.ibio', app), { delay: 450, step: 28, y: 8, blur: 8, words: true });
      riseIn($('.iotw', app), 650, 16);
      [...$$('.icta > *', app), ...$$('.iso', app)].forEach((e, i) => riseIn(e, 850 + i * 70, 24));
    }, 350);
    setTimeout(end, 1900);
  };
  // impatient visitors can click or press a key to go straight in
  const skip = () => (skipped = true);
  addEventListener('pointerdown', skip);
  addEventListener('keydown', skip);
  // the letters need their real font before they appear
  Promise.race([
    document.fonts ? document.fonts.load('700 60px Switzer').catch(() => 0) : 0,
    new Promise((r) => setTimeout(r, 900))
  ]).then(start);
}
