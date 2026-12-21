/* SEO: title, description and "hide from Google" flag for every page.
   The build uses this to write each page's head; the browser uses it to update the tab title while you move around. */
/* Cut a description to whole sentences that fit; if even the first sentence is too long, cut at a word. */
const clip = (s, n = 158) => {
  if (s.length <= n) return s;
  const parts = s.match(/[^.!?]+[.!?]+(\s|$)/g) || [];
  let out = '';
  for (const x of parts) {
    if ((out + x).trim().length > n) break;
    out += x;
  }
  if (out.trim()) return out.trim();
  return s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:.]$/, '') + '…';
};
const seoFor = (h) => {
  const [, a, b] = h.replace(/^#/, '').split('/');
  const p = a === 'work' && find(b);
  const tail = ' | ' + SITE.name;
  if (p)
    return {
      title: `${p.n}: ${p.tag} case study${tail}`,
      desc: clip(p.txt),
      type: 'article',
      noindex: !!p.draft
    };
  if (a === 'archive')
    return {
      title: 'Case studies' + tail,
      desc: clip(`Product design case studies by ${SITE.name}: ${PR.map((x) => x.n).join(', ')}.`)
    };
  if (a === 'resume')
    return { title: `Resume | ${SITE.name}, Product Designer`, desc: clip(SITE.resume) };
  if (a === 'playground')
    return {
      title: 'Playground, side projects' + tail,
      desc: clip(`Side projects and experiments by ${SITE.name}: ${PGI.map((x) => x[0]).join(', ')}.`)
    };
  if (a === 'about')
    return { title: `About | ${SITE.name}, Product Designer in Cairo`, desc: clip(SITE.about) };
  if (a === 'contact') return { title: 'Contact' + tail, desc: clip(SITE.contact) };
  return { title: `${SITE.name} | ${SITE.role} in Cairo`, desc: clip(SITE.home) };
};
