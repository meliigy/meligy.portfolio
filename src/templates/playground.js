/* PLAYGROUND page: side projects (data) and markup. */
const PGI = [
  [
    'Thredd Hand',
    'A Windows desktop shell that mimics macOS, controlled by hand gestures and bilingual voice commands.',
    'Python, PyQt6, MediaPipe',
    '#d9d2c6'
  ],
  [
    'Gesturo',
    'A Chrome extension that controls the browser with webcam hand gestures: play, pause, volume and tab switching.',
    'Chrome extension, MediaPipe',
    '#cfd3cc'
  ],
  [
    'Qatfaa',
    'A coffee store and a scroll-driven history of coffee.',
    'React, Vite',
    '#d8cdc8',
    'https://github.com/meliigy/Qatfaa'
  ],
  [
    'Air Drums',
    'A web drum game played with your hands in front of the camera. Pick a kit and play along.',
    'Web, hand tracking',
    '#ccd1d6'
  ],
  [
    'Suberman',
    'A Spider-Verse AR game in the browser, with face and hand tracking.',
    'HTML, MediaPipe',
    '#ddd1d6',
    'https://github.com/meliigy/Suberman'
  ],
  [
    'Islamic Ornament',
    'An Arabic scroll-driven site about the Islamic star pattern.',
    'In progress',
    '#d3d6c9'
  ]
];
const playH = (f) =>
  `<section class="page long"><h1 class="ptitle">${t('playground')}</h1><div class="pg">${PGI.map(([n, d, s, c, l]) => `<${l ? `a href="${l}" target="_blank" rel="noopener"` : 'div'} class="pgc"><div class="im" style="--tone:${c}"></div><div class="meta up"><span>${n}</span><span class="mut">2026</span></div><p>${d}</p><p class="mut">${s}</p></${l ? 'a' : 'div'}>`).join('')}</div></section>`;
