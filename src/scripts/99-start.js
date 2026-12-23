/* Start-up: first render, resume download helper, scroll progress bar. */
$('#tb').onclick = () => {
  if (busy || mvOn) return;
  DARK = !DARK;
  applyTheme();
};

try {
  DARK = localStorage.getItem('mg-theme') === 'd';
  AR = false;
} catch (_) {}
applyTheme();
applyLang(false);
if (MODE === 'path' && readRoute() === cur && location.hash) history.replaceState(null, '', U(cur));
render(cur);
document.documentElement.classList.remove('booting');
if (cur === '#/') playIntro();
else {
  // opened on an inner page: no splash later, Home just appears
  window.__pld = 1;
  document.body.classList.remove('pre');
  blurIn($('h1.ptitle', app), { delay: 150 });
}

document.addEventListener('click', async (e) => {
  const a = e.target.closest && e.target.closest('a.dl');
  if (!a) return;
  e.preventDefault();
  const href = a.getAttribute('href');
  let dl = null;
  try {
    dl = window.claude && (await window.claude.use('downloads'));
  } catch (_) {}
  if (!dl) {
    window.open(href, '_blank', 'noopener');
    return;
  }
  try {
    const r = await fetch(href);
    if (!r.ok) throw 0;
    await dl.save({ filename: 'Mohamed_Essam_Elmeligy_Resume.pdf', data: await r.blob() });
  } catch (err) {
    if (!err || err.code !== 'declined') window.open(href, '_blank', 'noopener');
  }
});
addEventListener(
  'scroll',
  () => {
    const b = document.getElementById('spb');
    if (!b) return;
    const m = document.documentElement.scrollHeight - innerHeight;
    b.style.transform = 'scaleX(' + (m > 0 ? Math.min(1, scrollY / m) : 0) + ')';
  },
  { passive: true }
);
