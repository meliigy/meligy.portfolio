/* Theme (light / dark) and language (EN / AR) switches. */
function applyStatic() {
  $$('[data-i]').forEach((e) => {
    if (e.dataset.copied) return;
    e.innerHTML = t(e.dataset.i);
  });
  $$('[data-p]').forEach((e) => (e.placeholder = t(e.dataset.p)));
  fol.innerHTML = t('view');
}
function applyTheme() {
  const tb = document.getElementById('tb');
  tb && tb.setAttribute('aria-checked', DARK ? 'true' : 'false');
  document.documentElement.dataset.theme = DARK ? 'dark' : 'light';
  try {
    localStorage.setItem('mg-theme', DARK ? 'd' : 'l');
  } catch (_) {}
  applyStatic();
}
function applyLang(re) {
  document.documentElement.lang = AR ? 'ar' : 'en';
  document.documentElement.dir = AR ? 'rtl' : 'ltr';
  try {
    localStorage.setItem('mg-lang', AR ? 'ar' : 'en');
  } catch (_) {}
  applyStatic();
  tab(curTab);
  if (re) render(cur);
}
