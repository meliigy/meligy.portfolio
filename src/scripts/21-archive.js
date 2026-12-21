/* Archive page: horizontal panning with the mouse wheel. */
function mountArch() {
  const a = $('.arch', app);
  if (!a || innerWidth <= 800) return;
  let x = 0,
    tx = 0,
    raf = 0;
  const max = () => Math.max(0, a.scrollWidth - innerWidth + 16);
  const tick = () => {
    x += (tx - x) * 0.14;
    if (Math.abs(tx - x) < 0.4) x = tx;
    a.style.transform = `translate3d(${-x.toFixed(1)}px,0,0)`;
    raf = x !== tx ? requestAnimationFrame(tick) : 0;
  };
  const wh = (e) => {
    if (!a.isConnected) {
      removeEventListener('wheel', wh);
      return;
    }
    if (mvOn || busy || $('#cm').classList.contains('open')) return;
    e.preventDefault();
    let d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (e.deltaMode === 1) d *= 33;
    tx = Math.max(0, Math.min(max(), tx + d * 1.15));
    if (!raf) raf = requestAnimationFrame(tick);
  };
  addEventListener('wheel', wh, { passive: false });
}
