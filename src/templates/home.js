/* HOME page markup: hero (photo, statement, buttons, social icons), Fan view and Rail view. */
/* Which home view to show (Fan or Rail) and the small Fan / Rail switch. */
const vmode = () => {
  let m = null;
  try {
    m = localStorage.getItem('hv');
  } catch (_) {}
  return m === 'rail' || m === 'wheel' ? m : innerWidth > 800 ? 'wheel' : 'rail';
};
const vsw = (m) =>
  `<div class="vvw" role="group" aria-label="Home view"><button type="button" data-vm="wheel" aria-pressed="${m === 'wheel'}">Fan</button><button type="button" data-vm="rail" aria-pressed="${m === 'rail'}">Rail</button></div>`;
const homeH = (f) => {
  const wa = 'https://wa.me/' + PHONE.replace(/\D/g, '');
  const SOC = [
    [
      'Behance',
      'https://www.behance.net/meliiigy',
      'M4.654 3c.461 0 .887.035 1.278.14.39.07.711.216.996.391s.497.426.641.747c.14.32.216.711.216 1.137 0 .496-.106.922-.356 1.242-.215.32-.566.606-.997.817.606.176 1.067.496 1.348.922s.461.957.461 1.563c0 .496-.105.922-.285 1.278a2.3 2.3 0 0 1-.782.887c-.32.215-.711.39-1.137.496a5.3 5.3 0 0 1-1.278.176L0 12.803V3zm-.285 3.978c.39 0 .71-.105.957-.285.246-.18.355-.497.355-.887 0-.216-.035-.426-.105-.567a1 1 0 0 0-.32-.355 1.8 1.8 0 0 0-.461-.176c-.176-.035-.356-.035-.567-.035H2.17v2.31c0-.005 2.2-.005 2.2-.005zm.105 4.193c.215 0 .426-.035.606-.07.176-.035.356-.106.496-.216s.25-.215.356-.39c.07-.176.14-.391.14-.641 0-.496-.14-.852-.426-1.102-.285-.215-.676-.32-1.137-.32H2.17v2.734h2.305zm6.858-.035q.428.427 1.278.426c.39 0 .746-.106 1.032-.286q.426-.32.53-.64h1.74c-.286.851-.712 1.457-1.278 1.848-.566.355-1.243.566-2.06.566a4.1 4.1 0 0 1-1.527-.285 2.8 2.8 0 0 1-1.137-.782 2.85 2.85 0 0 1-.712-1.172c-.175-.461-.25-.957-.25-1.528 0-.531.07-1.032.25-1.493.18-.46.426-.852.747-1.207.32-.32.711-.606 1.137-.782a4 4 0 0 1 1.493-.285c.606 0 1.137.105 1.598.355.46.25.817.532 1.102.958.285.39.496.851.641 1.348.07.496.105.996.07 1.563h-5.15c0 .58.21 1.11.496 1.396m2.24-3.732c-.25-.25-.642-.391-1.103-.391-.32 0-.566.07-.781.176s-.356.25-.496.39a.96.96 0 0 0-.25.497c-.036.175-.07.32-.07.46h3.196c-.07-.526-.25-.882-.497-1.132zm-3.127-3.728h3.978v.957h-3.978z'
    ],
    [
      'LinkedIn',
      'https://www.linkedin.com/in/meliiigy/',
      'M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z'
    ],
    [
      'GitHub',
      'https://github.com/meliigy',
      'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8'
    ],
    [
      'WhatsApp',
      wa,
      'M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232'
    ]
  ];
  const soc = SOC.map(
    ([n, h, d]) =>
      `<a class="iso" href="${h}" target="_blank" rel="noopener" aria-label="${n}" title="${n}"><svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg></a>`
  ).join('');
  const L = (e, a) => (AR ? a : e);
  const intro = `<div class="intro"><div class="ihd"><figure class="iport"><img src="${A('portrait')}" width="520" height="520" fetchpriority="high" alt="${L('Portrait of Mohamed Elmeligy', 'صورة محمد المليجي')}" decoding="async" onerror="this.parentNode.remove()"></figure><h1 class="ihi">${L('I’m Mohamed Elmeligy', 'أنا محمد المليجي')}</h1><span class="iotw"><i></i>${L('Open to work', 'متاح للعمل')}</span><p class="ibio">${L('Product designer with <b>around 4 years</b> across fintech, real estate, edtech and healthcare.<span class="more"> I work on <b>design systems</b>, <b>accessibility</b> and <b>Arabic and English</b> interfaces.</span>', 'مصمم منتجات بخبرة <b>حوالي 4 سنوات</b> في الفينتك والعقارات والتعليم الرقمي والرعاية الصحية.<span class="more"> أعمل على <b>أنظمة التصميم</b> و<b>إمكانية الوصول</b> وواجهات <b>عربية وإنجليزية</b>.</span>')}</p><div class="iact"><div class="icta"><a class="ib p" data-go="#/contact" href="${U('#/contact')}">${L('Get in touch', 'تواصل معي')}</a><a class="ib" data-go="#/resume" href="${U('#/resume')}">${L('Resume', 'السيرة الذاتية')}</a></div><span class="isoc" role="group" aria-label="${L('Social links', 'روابط التواصل')}">${soc}</span></div></div></div>`;
  if (!f && vmode() === 'wheel') {
    const sp =
      '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6h2.2L8 3.3v9.4L4.7 10H2.5z" fill="currentColor"/><path class="x" d="M10.5 6l3 4M13.5 6l-3 4"/><g class="w"><path d="M10.3 6.2a2.5 2.5 0 0 1 0 3.6"/><path d="M12 4.6a4.8 4.8 0 0 1 0 6.8"/></g></svg>';
    let li = 0;
    const lead =
      'Product designer in Cairo. I design clear, accessible interfaces for fintech, real estate, edtech and healthcare, from research to final UI.'
        .split(' ')
        .map(
          (w) =>
            `<span class="w">${[...w].map((c) => `<span class="l" style="--i:${li++}">${c}</span>`).join('')}</span>`
        )
        .join(' ');
    return `<section class="home vh"><div class="fan" id="fan" role="list" aria-label="Projects">${Array.from(
      { length: 14 },
      () => PR[0]
    )
      .map(
        (p) =>
          `<a class="card fcard" role="listitem" href="${U('#/work/' + p.s)}" data-s="${p.s}" draggable="false" aria-label="${p.n}, ${p.tag}"><div class="cap"></div><div class="bk"><div class="im" style="--tone:${p.tone}"><div class="in"></div></div></div></a>`
      )
      .join(
        ''
      )}</div><div class="vintro">${intro}</div><div class="vcap" aria-hidden="true"><div class="vt" id="vtt"><span class="vn"><span id="vno">01</span>/${String(PR.length).padStart(2, '0')}</span><b id="vpn">${PR[0].n}</b><i id="vcat">${PR[0].tag}, ${PR[0].yr}</i></div></div><div class="vbot"><span class="vhint">[ Scroll ]</span><span class="vcr">Designed and built by Meligy</span><span class="vyr">\u00a9 2026</span></div><div class="vctl"><button class="vsd" id="vsd" type="button" aria-pressed="false">${sp}<span>Sound off</span></button>${vsw('wheel')}</div></section>`;
  }
  return f
    ? `<div class="hdual"><section class="home hr">${intro}<div class="rail">${PR.map(card).join('')}</div></section><section class="home gridv" data-lenis-prevent><div class="ptitle">${t('cases')}</div><div class="rail">${PR.map(card).join('')}</div></section></div>`
    : `<section class="home">${vsw('rail')}${intro}<div class="rail" id="rl">${[0, 1, 2]
        .flatMap(() => PR)
        .map(card)
        .join('')}</div></section>`;
};
