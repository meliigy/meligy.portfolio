/* Router state, smooth scrolling (Lenis) and the main DOM references. */
let cur = readRoute(),
  lenis,
  busy = false,
  ign = null,
  railX = 0,
  mvOn = false;
try {
  lenis = new Lenis({ lerp: 0.075, wheelMultiplier: 0.9 });
  (function r(t) {
    lenis.raf(t);
    requestAnimationFrame(r);
  })(0);
} catch (e) {}
const app = $('#app'),
  hdr = $('#hdr'),
  mv = $('#mv');
