/* ARCHIVE page markup. */
const archH = (f) =>
  `<section class="page"><h1 class="ptitle">${t('archive')}</h1><div class="arch">${PR.map((p) => `<a class="card" href="${U('#/work/' + p.s)}" data-s="${p.s}"><div class="im" style="--tone:${p.tone}"><div class="in">${im(p, 1, PR.indexOf(p) < 3)}</div></div><div class="meta up"><span>${p.n}</span><span class="mut">${p.yr}</span></div></a>`).join('')}</div></section>`;
