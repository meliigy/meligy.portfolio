/* ABOUT page markup. */
const ABV = [
  [
    '01',
    'Clarity',
    'I cut what does not help people finish their task. Fewer steps, plain words, one clear next action.',
    A('portrait'),
    '#84826b'
  ],
  [
    '02',
    'Access',
    'Interfaces that work for everyone: WCAG 2.1 AA, Arabic and English, right to left and left to right.',
    A('sabeely-14'),
    '#3d4a46'
  ],
  [
    '03',
    'Craft',
    'Design systems, tokens and details that stay consistent as products grow and teams change.',
    A('nas2nas-14'),
    '#a4624a'
  ]
];
const ABVAR = [
  [
    '٠١',
    'الوضوح',
    'أحذف كل ما لا يساعد الناس على إنهاء مهمتهم. خطوات أقل، وكلمات بسيطة، وخطوة تالية واضحة.',
    A('portrait'),
    '#84826b'
  ],
  [
    '٠٢',
    'الإتاحة',
    'واجهات تعمل للجميع: معايير WCAG 2.1 AA، بالعربية والإنجليزية، من اليمين لليسار وبالعكس.',
    A('sabeely-14'),
    '#3d4a46'
  ],
  [
    '٠٣',
    'الإتقان',
    'أنظمة تصميم ورموز وتفاصيل تبقى متسقة مع نمو المنتجات وتغيّر الفرق.',
    A('nas2nas-14'),
    '#a4624a'
  ]
];
const ABWORK = [
  'Product strategy',
  'Digital experiences and dashboards',
  'UX audits and benchmarking',
  'Design systems and tokens',
  'Accessibility, WCAG 2.1 AA',
  'Arabic and English, RTL and LTR',
  'UX writing'
];
const ICS = {
  ds: '<path d="M3 3h6v6H3zM11 3h6v6h-6zM3 11h6v6H3zM11 11h6v6h-6z"/>',
  ac: '<circle cx="10" cy="4.5" r="1.6"/><path d="M4 7.5l6 1.2 6-1.2M10 8.7V12M7 17l3-5 3 5"/>',
  rtl: '<path d="M3 5h8M3 10h5M3 15h8"/><path d="M17 7l-3 3 3 3"/>',
  ux: '<path d="M4 16l1-4 8-8 3 3-8 8zM11.5 5.5l3 3"/>'
};
const aboutH = (f) =>
  `<section class="page ab2"><div class="a2l"><div class="a2c a2a"><div class="a2h"><span class="a2n">02</span><h1>${AR ? 'نبذة' : 'About me'}</h1><p class="a2p">${t('aboutP')}</p><div class="a2s">${(AR
    ? [
        ['4', 'مجالات'],
        ['6', 'دراسات حالة'],
        ['2', 'لغات']
      ]
    : [
        ['4', 'Industries'],
        ['6', 'Case studies'],
        ['2', 'Languages']
      ]
  )
    .map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`)
    .join(
      ''
    )}</div><div class="a2k"><img src="${A('nas2nas-1')}" alt="" onerror="this.remove()"><nav><a href="https://www.behance.net/meliiigy">Behance</a><a href="https://www.linkedin.com/in/meliiigy/">LinkedIn</a></nav></div></div><div class="a2i"><img src="${A('portrait')}" alt="" onerror="this.remove()"></div></div><div class="a2c a2f"><div class="a2h"><span class="a2n">03</span><h2>${AR ? 'التخصص' : 'Focus'}</h2></div><ul class="a2u">${[
    ['ds', AR ? 'أنظمة التصميم والتوكنز' : 'Design systems and tokens', '#2196ff'],
    ['ac', AR ? 'إمكانية الوصول WCAG 2.1 AA' : 'Accessibility, WCAG 2.1 AA', '#00c853'],
    ['rtl', AR ? 'عربي وإنجليزي، RTL وLTR' : 'Arabic and English, RTL and LTR', '#ffb300'],
    ['ux', AR ? 'كتابة المحتوى وتجربة الاستخدام' : 'UX writing and audits', '#ff3b30']
  ]
    .map(
      ([k, x, c]) =>
        `<li><i style="background:${c}"><svg viewBox="0 0 20 20" width="22" height="22" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICS[k]}</svg></i><span>${x}</span></li>`
    )
    .join(
      ''
    )}</ul></div></div><div class="abvh">${AR ? 'منهجي يقوده ثلاث قيم' : 'My approach is guided by three values'}</div><div class="abvs">${(AR ? ABVAR : ABV).map(([n, t_, d, img, c]) => `<div class="abv" tabindex="0" style="--vc:${c}"><img src="${img}" alt="" onerror="this.remove()"><div class="vt"><span>${n}</span><b>${t_}</b></div><div class="vp"><p>${d}</p></div></div>`).join('')}</div></section>`;
