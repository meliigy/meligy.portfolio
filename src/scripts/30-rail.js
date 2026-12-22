/* Home Rail view: horizontal card strip and its drag. */
function mountRail() {
  const rl = $('#rl', app);
  if (!rl) return;
  let x = 0,
    tx = 0,
    sw = 0,
    drag = false,
    sx = 0,
    st = 0,
    mv_ = 0;
  // x = drawn position, mx = softened target, tx = where the hand wants to be.
  // Following twice gives a slow start and a long, soft stop.
  let mx = 0,
    last = 0,
    moving = false;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const m = () => {
    const at = sw ? x / sw : -1;
    sw = rl.scrollWidth / 3;
    x = mx = tx = at * sw;
  };
  m();
  addEventListener('resize', m);
  const wh = (e) => {
    if (!rl.isConnected || mvOn || busy || $('#cm').classList.contains('open')) return;
    tx -= (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 0.95;
    e.preventDefault();
  };
  addEventListener('wheel', wh, { passive: false });
  rl.addEventListener('pointerdown', (e) => {
    lx = e.clientX;
    if (e.pointerType === 'touch' && e.target.closest) drag = true;
    drag = true;
    sx = e.clientX;
    st = tx;
    mv_ = 0;
  });
  let lx = 0,
    vel = 0;
  addEventListener('pointerup', () => {
    if (drag) {
      tx += vel * 20;
    }
    drag = false;
    vel = 0;
  });
  addEventListener('pointermove', (e) => {
    if (drag) {
      mv_ = Math.abs(e.clientX - sx);
      vel = e.clientX - lx;
      lx = e.clientX;
      tx = st + (e.clientX - sx);
    } else lx = e.clientX;
  });
  rl.addEventListener(
    'click',
    (e) => {
      if (mv_ > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true
  );
  (function loop(now) {
    if (!rl.isConnected) {
      removeEventListener('wheel', wh);
      removeEventListener('resize', m);
      return;
    }
    const dt = Math.min(0.05, now && last ? (now - last) / 1000 : 0.016);
    last = now || 0;
    // time based, so the speed is the same on 60Hz and 144Hz screens
    const f = (rate) => (calm ? 1 : 1 - Math.exp(-dt * rate));
    mx += (tx - mx) * f(drag ? 18 : 6);
    x += (mx - x) * f(drag ? 14 : 3.2);
    const dv = tx - x;
    rl.style.setProperty('--pv', Math.max(-26, Math.min(26, dv * 0.04)).toFixed(2));
    const mvn = Math.abs(dv) > 6;
    if (mvn !== moving) rl.classList.toggle('mv', (moving = mvn));
    const wrap = x < -2 * sw ? sw : x > 0 ? -sw : 0;
    x += wrap;
    mx += wrap;
    tx += wrap;
    st += wrap;
    railX = x / sw;
    rl.style.transform = `translate3d(${x}px,0,0)`;
    requestAnimationFrame(loop);
  })();
}
