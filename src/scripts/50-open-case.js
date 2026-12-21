/* Card to case page: the image grows into the case hero. */
/* card -> case */
/* where the hero image lands on a case page; mirrors the .chero CSS (title strip on top, image edge to edge below it) */
function heroRect(p) {
  const w = document.documentElement.clientWidth,
    h = innerHeight;
  if (w <= 800) {
    const pd = 16,
      iw = w - pd * 2;
    return { l: pd, t: 76, w: iw, h: iw * 1.25 };
  }
  const fs = Math.min(0.115 * innerWidth, (0.9 * innerWidth) / (p.n.length * 0.52)),
    t = 60 + fs * 0.9 + 22;
  return { l: 0, t: t, w: w, h: h - t - 48 };
}
async function openCase(c) {
  if (busy) return;
  busy = true;
  const p = find(c.dataset.s),
    el = c.querySelector('.im');
  let r = el.getBoundingClientRect();
  const rot = c.classList.contains('fcard') ? +c.dataset.rot || 0 : 0;
  if (rot) {
    const w = c.offsetWidth,
      h = c.offsetHeight,
      mx = r.left + r.width / 2,
      my = r.top + r.height / 2;
    r = { left: mx - w / 2, top: my - h / 2, width: w, height: h };
  }
  $$('.card', app).forEach((x) => {
    if (x !== c) x.classList.add('out');
  });
  c.querySelector('.cap').style.opacity = 0;
  const z = document.createElement('div');
  z.style.cssText = `position:fixed;z-index:70;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;background:${p.tone};overflow:hidden;transition:none${rot ? `;transform:rotate(${rot}deg)` : ''}`;
  z.innerHTML = el.querySelector('.in').innerHTML;
  z.querySelectorAll('img').forEach(
    (i) => (i.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover')
  );
  document.body.append(z);
  el.style.visibility = 'hidden';
  await sleep(650);
  z.style.transition =
    'left 1.15s var(--ex),top 1.15s var(--ex),width 1.15s var(--ex),height 1.15s var(--ex),transform 1.15s var(--ex)';
  if (rot) z.style.transform = 'rotate(0deg)';
  const hr = heroRect(p);
  z.style.left = hr.l + 'px';
  z.style.top = hr.t + 'px';
  z.style.width = hr.w + 'px';
  z.style.height = hr.h + 'px';
  await sleep(1200);
  if (!/^#\/work\//.test(cur)) window.__prev = cur;
  cur = norm('#/work/' + p.s);
  setRoute(cur);
  window.__fromCard = true;
  render(cur);
  await sleep(60);
  z.remove();
  busy = false;
}
