/* render(): puts a page into #app and starts everything that page needs. */
function render(h) {
  app.innerHTML = pageFor(h);
  scrollTo(0, 0);
  lenis && lenis.scrollTo(0, { immediate: true });
  mountRail();
  mountArch();
  mountFan();
  mountCaseNav();
  mountMotion();
  $$('.it button', app).forEach(
    (b) => (b.onclick = () => b.parentElement.classList.toggle('open'))
  );
  navActive();
  applySeo(h);
  $('.nav', hdr).classList.remove('hide');
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      reveal();
      $$('.chero .ln', app).forEach((l, i) =>
        setTimeout(() => l.classList.add('on'), 150 + i * 90)
      );
    })
  );
}
