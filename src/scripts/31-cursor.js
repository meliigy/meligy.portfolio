/* The "View project" pill that follows the pointer over Rail cards. */
const fol = document.createElement('div');
fol.id = 'fol';
fol.setAttribute('aria-hidden', 'true');
const folText = () => {
  fol.innerHTML = `<span class="fp"><span>${t('view')}</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10.5l7-7M4.75 3.5h5.75v5.75"/></svg></span>`;
};
folText();
document.body.append(fol);
let fx = 0,
  fy = 0,
  mx = 0,
  my = 0,
  fLast = 0;
const fCalm = matchMedia('(prefers-reduced-motion:reduce)').matches;
addEventListener('pointermove', (e) => {
  mx = e.clientX;
  my = e.clientY;
});
(function fl(now) {
  const dt = Math.min(0.05, now && fLast ? (now - fLast) / 1000 : 0.016),
    k = fCalm ? 1 : 1 - Math.exp(-dt * 11);
  fLast = now || 0;
  fx += (mx - fx) * k;
  fy += (my - fy) * k;
  fol.style.transform = `translate3d(${fx.toFixed(1)}px,${fy.toFixed(1)}px,0)`;
  requestAnimationFrame(fl);
})();
document.addEventListener('pointerover', (e) => {
  const c = e.target.closest && e.target.closest('.rail .card'),
    on = !!c && !busy && !mvOn;
  // appear under the pointer instead of flying in from the last spot
  if (on && !fol.classList.contains('on')) {
    fx = mx = e.clientX;
    fy = my = e.clientY;
  }
  fol.classList.toggle('on', on);
});
addEventListener('pointerdown', () => fol.classList.add('dn'));
['pointerup', 'pointercancel'].forEach((v) =>
  addEventListener(v, () => fol.classList.remove('dn'))
);
document.documentElement.addEventListener('pointerleave', () => fol.classList.remove('on'));
