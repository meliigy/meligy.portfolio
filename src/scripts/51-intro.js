/* Home entrance animation. */
/* intro */
function playIntro(soft) {
  if ($('#fan', app)) return vIntro();
  const cs = $$('.card', app);
  if (!cs.length) return;
  document.body.classList.add('pre');
  cs.forEach((c, i) => {
    c.querySelector('.im').style.transitionDelay = 0.15 + i * 0.09 + 's';
    c.querySelector('.cap .roll').style.transitionDelay = 0.9 + i * 0.09 + 's';
  });
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      document.body.classList.remove('pre');
      setTimeout(
        () =>
          cs.forEach((c) => {
            c.querySelector('.im').style.transitionDelay = '';
            c.querySelector('.cap .roll').style.transitionDelay = '';
          }),
        4000
      );
    })
  );
}
