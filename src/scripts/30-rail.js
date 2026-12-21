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
  const m = () => {
    sw = rl.scrollWidth / 3;
    x = tx = -sw;
  };
  m();
  addEventListener('resize', m);
  const wh = (e) => {
    if (!rl.isConnected || mvOn || busy || $('#cm').classList.contains('open')) return;
    tx -= (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 1.1;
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
      tx += vel * 14;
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
  (function loop() {
    if (!rl.isConnected) {
      removeEventListener('wheel', wh);
      return;
    }
    const dv = tx - x;
    x += dv * 0.075;
    rl.style.setProperty('--pv', Math.max(-26, Math.min(26, dv * 0.06)).toFixed(2));
    if (x < -2 * sw) {
      x += sw;
      tx += sw;
    }
    if (x > 0) {
      x -= sw;
      tx -= sw;
    }
    railX = x / sw;
    rl.style.transform = `translate3d(${x}px,0,0)`;
    requestAnimationFrame(loop);
  })();
}
