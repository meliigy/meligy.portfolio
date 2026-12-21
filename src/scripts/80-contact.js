/* Contact dialog: tabs (Client / Talent / Email), form and mailto. */
/* contact */
const cm = $('#cm');
const grp = (t, l) =>
  `<span>${t}</span><div style="display:grid;gap:3px">${l.map((x) => `<label><input type="checkbox">${x}</label>`).join('')}</div>`;
const GE = {
  client: {
    h: "let's build<br>together",
    s: "Tell me about your project<br>and I'll get back to you",
    l: "Tell me about your project<br>and I'll get back to you",
    g: [
      [
        '01. Scope',
        [
          'Product strategy',
          'Digital experiences',
          'UX audit',
          'Design systems',
          'UX writing',
          'Accessibility',
          'Bilingual / RTL',
          'Not sure yet'
        ]
      ],
      ['02. Format', ['Project', 'Freelance', 'Retainer']],
      ['03. Platform', ['Web', 'Mobile app', 'Dashboard', 'Not sure yet']]
    ]
  },
  talent: {
    h: 'join my<br>network',
    s: 'Tell me about yourself<br>and your work',
    l: 'Tell me about yourself<br>and your work',
    g: [
      [
        '01. Discipline',
        [
          'Product design',
          'UX research',
          'UX writing',
          'Design systems',
          'Accessibility',
          'Development'
        ]
      ]
    ]
  }
};
const GA = {
  client: {
    h: 'خلّينا نبني<br>معًا',
    s: 'حدّثني عن مشروعك<br>وسأعود إليك',
    l: 'حدّثني عن مشروعك<br>وسأعود إليك',
    g: [
      [
        '01. النطاق',
        [
          'استراتيجية المنتج',
          'تجارب رقمية',
          'تدقيق UX',
          'أنظمة التصميم',
          'كتابة UX',
          'إتاحة الوصول',
          'عربي / RTL',
          'لست متأكدًا بعد'
        ]
      ],
      ['02. الصيغة', ['مشروع', 'عمل حر', 'تعاقد شهري']],
      ['03. المنصة', ['ويب', 'تطبيق جوال', 'لوحة تحكم', 'لست متأكدًا بعد']]
    ]
  },
  talent: {
    h: 'انضم إلى<br>شبكتي',
    s: 'حدّثني عنك<br>وعن عملك',
    l: 'حدّثني عنك<br>وعن عملك',
    g: [
      [
        '01. التخصص',
        ['تصميم المنتجات', 'أبحاث المستخدم', 'كتابة UX', 'أنظمة التصميم', 'إتاحة الوصول', 'تطوير']
      ]
    ]
  }
};
const getG = () => (AR ? GA : GE);
function tab(k) {
  curTab = k;
  const tt = getG()[k];
  cm.classList.toggle('t', k === 'talent');
  const h = $('#cth span');
  h.style.transform = 'translateY(100%)';
  setTimeout(() => {
    h.innerHTML = tt.h;
    h.style.transform = 'none';
  }, 350);
  $('#csub').innerHTML = tt.s;
  $('#clead').innerHTML = tt.l;
  ['cg1', 'cg2', 'cg3'].forEach((id, i) => {
    const e = $('#' + id);
    e.style.display = tt.g[i] ? 'grid' : 'none';
    e.innerHTML = tt.g[i] ? grp(...tt.g[i]) : '';
  });
  $$('#cm .tabs button').forEach((b) => b.classList.toggle('a', b.dataset.t === k));
}
$$('#cm .tabs button[data-t]').forEach(
  (b) =>
    (b.onclick = () => {
      const k = b.dataset.t;
      if (k === 'email') {
        try {
          navigator.clipboard.writeText('Mohamed.elmeliiggy@gmail.com');
        } catch (_) {}
        b.dataset.copied = 1;
        b.textContent = t('copied');
        setTimeout(() => {
          delete b.dataset.copied;
          b.textContent = t('tabEmail');
        }, 1800);
      } else tab(k);
    })
);
tab('client');
function openC() {
  if (busy || mvOn) return;
  cm.classList.add('open');
  lenis && lenis.stop();
  hdr.classList.add('white');
}
function closeC() {
  cm.classList.remove('open');
  lenis && lenis.start();
  hdr.classList.remove('white');
}
$('#cb').onclick = () => (cm.classList.contains('open') ? closeC() : openC());
$('#ccl').onclick = closeC;
$('#cbk').onclick = closeC;
$('#cf').onsubmit = (e) => {
  e.preventDefault();
  const v = $$('#cf input')
    .filter((i) => i.type !== 'checkbox')
    .map((i) => i.value)
    .join(' / ');
  location.href =
    'mailto:Mohamed.elmeliiggy@gmail.com?subject=' +
    encodeURIComponent('Portfolio inquiry') +
    '&body=' +
    encodeURIComponent(v);
  return false;
};
