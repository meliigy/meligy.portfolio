/* Router: reads the current page from the address bar, and changes the address bar.
   Page ids stay as '#/archive', '#/work/slug' everywhere in the code; only these functions touch the URL. */
function readRoute() {
  if (MODE === 'path') {
    let p = location.pathname;
    if (p.indexOf(BASE) === 0) p = p.slice(BASE.length);
    p = p.replace(/index\.html$/, '').replace(/^\/+|\/+$/g, '');
    /* an old shared link like /#/archive still opens the right page */
    if (!p && /^#\//.test(location.hash)) return norm(location.hash);
    return norm('#/' + p);
  }
  return norm(location.hash);
}
function setRoute(h) {
  if (MODE === 'path') {
    if (readRoute() !== h) history.pushState(null, '', U(h));
  } else {
    ign = h;
    location.hash = h;
  }
}
