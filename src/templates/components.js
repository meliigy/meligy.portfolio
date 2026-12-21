/* Small HTML pieces reused by several pages (project card, image, text wrapper). */
const find = (s) => PR.find((p) => p.s === s);
/* eager = the picture is on screen at first paint, so load it right away instead of lazily */
const im = (p, i, eager) =>
  `<img src="${A(p.s + '-' + i)}" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" onerror="this.remove()">`;
const card = (p, i, sfx) =>
  `<a class="card" href="${U('#/work/' + p.s)}" data-s="${p.s}" draggable="false"><div class="cap up"><span class="roll"><span><i>${p.n}</i><i>${F(p, 'tag')}, ${p.yr}</i></span></span></div><div class="im" style="--tone:${p.tone}"><div class="in">${im(p, 1, i % PR.length < 3)}</div><div class="hv"><div class="mq"><span>${Array(
    16
  )
    .fill(F(p, 'tag').toUpperCase() + ' &nbsp;/&nbsp; ')
    .join(
      ''
    )}</span></div><b>${p.n}</b><em>${F(p, 'txt').split('. ')[0].replace(/\.$/, '')}.</em><i class="ar">↗</i></div></div></a>`;
const wrap = (t) => `<span class="ln"><span>${t}</span></span>`;
