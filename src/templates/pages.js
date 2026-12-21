/* Maps a route (#/archive, #/work/slug...) to the right page markup, and cleans route strings. */
const pageFor = (h, f) => {
  const [, a, b] = h.replace(/^#/, '').split('/');
  let p;
  if (a === 'about') return aboutH(f);
  if (a === 'resume') return resumeH(f);
  if (a === 'playground') return playH(f);
  if (a === 'contact') return contactH(f);
  if (a === 'archive') return archH(f);
  if (a === 'work' && (p = find(b))) {
    const h = caseH(p, f);
    return f
      ? h
          .replace(/<div class="cflow[^"]*"[\s\S]*<\/section>$/, '</section>')
          .replace(/(<section class="case" style="height:)[^;"]*/, '$1100vh')
      : h;
  }
  return homeH(f);
};
const norm = (h) => {
  const x = (h || '').replace(/^#/, '');
  const [, a, b] = x.split('/');
  if (['about', 'archive', 'resume', 'playground', 'contact'].includes(a)) return '#/' + a;
  if (a === 'work' && find(b)) return '#/work/' + b;
  return '#/';
};
