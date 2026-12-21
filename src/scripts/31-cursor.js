/* The round "View" cursor over Rail cards. */
const fol = document.createElement('div');
fol.id = 'fol';
fol.innerHTML = t('view');
document.body.append(fol);
let fx = 0,
  fy = 0,
  mx = 0,
  my = 0;
addEventListener('pointermove', (e) => {
  mx = e.clientX;
  my = e.clientY;
});
(function fl() {
  fx += (mx - fx) * 0.16;
  fy += (my - fy) * 0.16;
  fol.style.transform = fol.classList.contains('on')
    ? `translate(${fx}px,${fy}px) scale(1)`
    : `translate(${fx}px,${fy}px) scale(0)`;
  requestAnimationFrame(fl);
})();
fol.style.transition = 'none';
fol.style.transform = 'scale(0)';
document.addEventListener('pointerover', (e) => {
  const c = e.target.closest && e.target.closest('.rail .card');
  fol.classList.toggle('on', !!c && !busy && !mvOn);
});
document.addEventListener('pointerleave', () => fol.classList.remove('on'));
