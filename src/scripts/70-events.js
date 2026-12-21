/* Global clicks, Escape key and browser back / forward. */
/* events */
document.addEventListener('click', (e) => {
  const a = e.target.closest('a');
  const c = e.target.closest('.card');
  if (c && app.contains(c)) {
    e.preventDefault();
    if (e.defaultPrevented && c.closest('.arch')) {
      go('#/work/' + c.dataset.s);
    } else openCase(c);
    return;
  }
  const g = e.target.closest('[data-go]');
  if (g) {
    e.preventDefault();
    if (mvOn) {
      const i = tiles.findIndex((t) => t.dataset.h === norm(g.dataset.go));
      if (i >= 0) selectTile(i);
      return;
    }
    go(g.dataset.go);
  }
});
$('#mb').onclick = () => (mvOn ? selectTile(0) : openMenu());
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if ($('#cm').classList.contains('open')) closeC();
    else if (mvOn && !pendingSelect) selectTile(0);
  }
});
addEventListener(MODE === 'path' ? 'popstate' : 'hashchange', () => {
  if (MODE === 'hash' && ign === location.hash) {
    ign = null;
    return;
  }
  const h = readRoute();
  if (h !== cur) go(h);
});
