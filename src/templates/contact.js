/* CONTACT page markup. */
const contactH = (f) =>
  `<section class="page long"><h1 class="ptitle">${t('pcontact')}</h1><div class="ct"><a class="em" href="mailto:${EMAIL}">${EMAIL}</a><div class="lks">${[
    ['Behance', 'https://www.behance.net/meliiigy'],
    ['LinkedIn', 'https://www.linkedin.com/in/meliiigy/'],
    ['GitHub', 'https://github.com/meliigy']
  ]
    .map(
      ([n, u]) =>
        `<a href="${u}" target="_blank" rel="noopener"><span>${n}</span><span aria-hidden="true">↗</span></a>`
    )
    .join('')}</div></div></section>`;
