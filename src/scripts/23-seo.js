/* Keeps the browser tab title, description and "hide from Google" flag in step with the current page. */
function applySeo(h) {
  const s = seoFor(h);
  document.title = s.title;
  const set = (sel, attr, v) => {
    const el = $(sel);
    if (el) el.setAttribute(attr, v);
  };
  set('meta[name="description"]', 'content', s.desc);
  set('meta[property="og:title"]', 'content', s.title);
  set('meta[property="og:description"]', 'content', s.desc);
  set('meta[name="twitter:title"]', 'content', s.title);
  set('meta[name="twitter:description"]', 'content', s.desc);
  if (MODE === 'path') {
    const url = location.origin + U(h);
    set('link[rel="canonical"]', 'href', url);
    set('meta[property="og:url"]', 'content', url);
  }
  const rb = $('meta[name="robots"]');
  if (rb && !rb.hasAttribute('data-lock')) rb.setAttribute('content', s.noindex ? 'noindex, follow' : 'index, follow');
}
