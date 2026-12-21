/* Case page side navigation (section spy). */
function mountCaseNav() {
  const nv = $('.cnav', app);
  if (window.__cspy) {
    removeEventListener('scroll', window.__cspy);
    window.__cspy = null;
  }
  if (!nv) return;
  const secs = [...$$('.scn[data-sc]', app)],
    bs = [...nv.querySelectorAll('[data-sec]')];
  let cu = '';
  const fade = () => {
    const m = nv.scrollWidth - nv.clientWidth,
      l = Math.abs(nv.scrollLeft);
    nv.style.setProperty('--mr', m - l > 2 ? '28px' : '0px');
  };
  nv.addEventListener('scroll', fade, { passive: true });
  fade();
  setTimeout(() => nv.classList.add('in'), 700);
  nv.addEventListener('click', (e) => {
    const b = e.target.closest('[data-sec]');
    if (!b) return;
    const el = document.getElementById('s-' + b.dataset.sec);
    if (!el) return;
    const y = el.getBoundingClientRect().top + scrollY;
    lenis ? lenis.scrollTo(y, { duration: 1.3 }) : scrollTo({ top: y, behavior: 'smooth' });
  });
  const spy = () => {
    if (!document.body.contains(nv)) {
      removeEventListener('scroll', spy);
      return;
    }
    let a = secs[0];
    const y = innerHeight * 0.4;
    secs.forEach((s) => {
      if (s.getBoundingClientRect().top <= y) a = s;
    });
    const id = a.dataset.sc;
    if (id === cu) return;
    cu = id;
    bs.forEach((b) => {
      const on = b.dataset.sec === id;
      if (on) {
        b.setAttribute('aria-current', 'true');
        b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
      } else b.removeAttribute('aria-current');
    });
    fade();
  };
  window.__cspy = spy;
  addEventListener('scroll', spy, { passive: true });
  spy();
}
