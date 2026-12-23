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

/* The name is the loading bar: it fills with ink while the site loads,
   then travels to its place in the hero. */
function splash(reveal) {
  const h1 = $('.ihi', app),
    ov = document.createElement('div');
  ov.className = 'spl';
  ov.setAttribute('aria-hidden', 'true');
  ov.innerHTML = `<div class="spw"><div class="spn">${h1.innerHTML}</div><div class="spr"><span>${t('role')}</span></div></div>`;
  document.body.appendChild(ov);
  h1.style.visibility = 'hidden';
  const name = $('.spn', ov);

  // real loading: fonts, the portrait and the first project pictures (4s at most)
  let ready = false;
  const pics = $$('.iport img, .card img', app)
    .slice(0, 4)
    .map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r))));
  Promise.race([
    Promise.all([document.fonts ? document.fonts.ready : 0, ...pics]),
    new Promise((r) => setTimeout(r, 4000))
  ]).then(() => (ready = true));

  let p = 0,
    last = 0,
    t0 = 0,
    done = false;
  const D = 2.1,
    ease = (e) => (e < 0.5 ? 2 * e * e : 1 - Math.pow(-2 * e + 2, 2) / 2);
  const tick = (now) => {
    if (!t0) t0 = last = now;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (now - t0 > 350) p = Math.min(ready ? 1 : 0.88, p + dt / D);
    name.style.setProperty('--f', (ease(p) * 112).toFixed(2) + '%');
    if (p < 1) requestAnimationFrame(tick);
    else setTimeout(leave, 380);
  };
  const leave = () => {
    if (done) return;
    done = true;
    const end = () => {
      h1.style.visibility = '';
      ov.remove();
    };
    if (!h1.isConnected) {
      reveal();
      return end();
    }
    name.style.setProperty('--f', '112%');
    h1.style.animation = 'none';
    const a = name.getBoundingClientRect(),
      b = h1.getBoundingClientRect(),
      k = parseFloat(getComputedStyle(h1).fontSize) / parseFloat(getComputedStyle(name).fontSize);
    ov.classList.add('out');
    setTimeout(reveal, 350);
    // both boxes hold one line of text, so line their middles up
    name.animate(
      [
        { transform: 'none' },
        {
          transform: `translate(${b.left - a.left}px,${b.top + b.height / 2 - a.top - (a.height * k) / 2}px) scale(${k})`
        }
      ],
      { duration: 1300, easing: 'cubic-bezier(.7,0,.15,1)', fill: 'forwards' }
    ).onfinish = end;
    setTimeout(end, 1900);
  };
  // impatient visitors can click or press a key to go straight in
  const skip = () => {
    p = 1;
    removeEventListener('pointerdown', skip);
    removeEventListener('keydown', skip);
  };
  addEventListener('pointerdown', skip);
  addEventListener('keydown', skip);
  requestAnimationFrame(tick);
}
