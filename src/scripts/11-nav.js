/* Top navigation: scroll reveal, active link indicator, hide on scroll. */
function reveal() {
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('on');
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.1 }
  );
  $$('.rv,.ln', app).forEach((el) => io.observe(el));
}
function navInd(el) {
  const i = $('#nvi', hdr);
  if (!i) return;
  if (!el) {
    i.style.opacity = 0;
    return;
  }
  i.style.opacity = 1;
  i.style.width = el.offsetWidth + 'px';
  i.style.transform = `translateX(${el.offsetLeft}px)`;
}
function navActive() {
  const h = ['#/archive', '#/about', '#/resume', '#/playground'].includes(cur) ? cur : '#/';
  const links = $$('#nvl a', hdr);
  links.forEach((a) => {
    const on = a.dataset.go === h;
    a.classList.toggle('a', on);
    on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  });
  const a = links.find((x) => x.dataset.go === h);
  navInd(a);
  hdr._act = a;
}

$$('#nvl a', hdr).forEach((a) => {
  a.addEventListener('pointerenter', () => navInd(a));
  a.addEventListener('pointerleave', () => navInd(hdr._act));
});
try {
  lenis.on('scroll', (e) => {
    const n = $('.nav', hdr);
    if (!n || mvOn) return;
    if (e.scroll > 140 && e.direction === 1) n.classList.add('hide');
    else if (e.direction === -1 || e.scroll < 80) n.classList.remove('hide');
  });
} catch (_) {}
