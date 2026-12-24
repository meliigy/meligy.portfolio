/* CASE STUDY page markup (hero, story scenes, screens, next project). */
const caseH = (p, f) => {
  const S = STORY[p.s] || STORY.sabeely;
  const nx = PR[(PR.indexOf(p) + 1) % PR.length];
  const NAS = p.s === 'nas2nas';
  const L = (e, a) => (AR ? a : e);
  const AS = {
    2: '16/9',
    3: '4/3',
    4: '16/9',
    5: '16/9',
    6: '4/3',
    7: '16/9',
    8: '16/9',
    9: '16/9',
    10: '4/3',
    11: '16/9',
    12: '4/3',
    13: '4/3',
    14: '16/9'
  };
  const T = (i, cap, c) =>
    `<figure class="cf rv ${c || ''}"><div class="cimg" style="--tone:${p.tone};aspect-ratio:${AS[i]}">${im(p, i)}</div><figcaption class="fc">${cap}</figcaption></figure>`;
  const NI = (k, ar, cap, alt, c) =>
    `<figure class="cf rv ${c || ''}"><div class="cimg" style="--tone:${p.tone};aspect-ratio:${ar}"><img src="${A('nas2nas-r' + k)}" alt="${alt}" loading="lazy" decoding="async"></div><figcaption class="fc">${cap}</figcaption></figure>`;
  let n = 0;
  const ids = [['overview', L('Overview', 'نظرة عامة')]];
  const SC = (id, lb, title, kick, k, body) => {
    n++;
    ids.push([id, lb]);
    return `<section class="scn ${k}" id="s-${id}" data-sc="${id}"><div class="sh"><span class="cn">${String(n).padStart(2, '0')}</span><h3 aria-level="2">${title}</h3><span class="ck">${kick}</span></div>${body}</section>`;
  };
  const lead = (b, t) =>
    `<div class="sl"><p class="sbig rv">${b}</p>${t ? `<p class="sp rv">${t}</p>` : ''}</div>`;
  const sub = (x) => `<p class="sub rv">${x}</p>`;
  const pg = (a) =>
    `<ul class="pg">${a.map(([t, d], i) => `<li class="rv"><span>${String(i + 1).padStart(2, '0')}</span><b>${t}</b>${d ? `<p>${d}</p>` : ''}</li>`).join('')}</ul>`;
  const gl = (a) =>
    `<ol class="gl">${a.map((g, i) => `<li class="rv"><span>${i + 1}</span><p>${g}</p></li>`).join('')}</ol>`;
  const WK = {
    2: L('2 weeks', 'أسبوعان'),
    1.5: L('1.5 weeks', 'أسبوع ونصف'),
    3: L('3 weeks', '3 أسابيع')
  };
  const tl = (a) =>
    `<ol class="tl" style="grid-template-columns:${a.map((x) => x[1] + 'fr').join(' ')}">${a.map(([t, w, d, c], i) => `<li class="rv ${c || ''}" style="--w:${w}"><i></i><span class="tw">${String(i + 1).padStart(2, '0')} · ${WK[w] || w}</span><b>${t}</b><p>${d}</p></li>`).join('')}</ol>`;
  const st = (a) => `<ol class="st">${a.map((x) => `<li class="rv">${x}</li>`).join('')}</ol>`;
  const sx = (r, tag, h, pr, dc, img) =>
    `<div class="sx ${r ? 'rev' : ''}"><div class="shn rv"><span class="tg">${tag}</span><h4 aria-level="3">${h}</h4><dl><div><dt>${L('The problem', 'المشكلة')}</dt><dd>${pr}</dd></div><div><dt>${L('The decision', 'القرار')}</dt><dd>${dc}</dd></div></dl></div>${img}</div>`;
  const RIB = NAS
    ? `<div class="rib" aria-hidden="true"><div class="rbs">${[6, 5, 4, 7, 9].map((k, i) => `<span class="rc" style="--i:${i}"><img src="${A('nas2nas-r' + k)}" alt="" loading="lazy" decoding="async"></span>`).join('')}<span class="rbl">${L('Five screens, one flow', 'خمس شاشات، مسار واحد')}</span></div></div>`
    : '';
  const sts = (a) =>
    `<div class="sts">${a.map(([x, l]) => `<div class="rv"><b dir="ltr">${x}</b><span>${l}</span></div>`).join('')}</div>`;
  const chk = [
    'Color contrast of 4.5:1 for text',
    'Visible keyboard focus on every control',
    'Logical focus order',
    'Touch targets of at least 44 px',
    'A label for every input',
    'Mirrored layout in right-to-left',
    'Reduced motion respected'
  ];
  const intro = `<section class="scn sov" id="s-overview" data-sc="overview"><div class="cintro"><p class="stmt rv">${F(p, 'txt')}</p>${NAS ? `<dl class="cdl rv"><div><dt>Role</dt><dd>${F(p, 'role')}</dd></div><div><dt>Scope</dt><dd>${L('Branding, UX, UI, design system', 'هوية، تجربة مستخدم، واجهات، نظام تصميم')}</dd></div><div><dt>Team</dt><dd>${L('UI/UX design team', 'فريق التصميم UI/UX')}</dd></div><div><dt>Language</dt><dd>${L('Arabic and English', 'عربي وإنجليزي')}</dd></div><div><dt>Live site</dt><dd><a href="https://nastonas.org/" target="_blank" rel="noopener">nastonas.org</a></dd></div></dl>` : `<dl class="cdl rv"><div><dt>Role</dt><dd>${F(p, 'role')}</dd></div><div><dt>Timeline</dt><dd>${p.yr}, 3 months</dd></div><div><dt>Team</dt><dd>Product, engineering, content</dd></div><div><dt>Tools</dt><dd>Figma, FigJam, Notion</dd></div></dl>${p.draft ? `<p class="cnote">Draft story. Copy, numbers and images are placeholders until the final case study is written.</p>` : ''}`}</div></section>`;
  // the real Nas2Nas design system: values are the Figma variables, pictures are cut from the Figma screens
  const nasSystem = () => {
    const DS = {card:[437,608],done:[411,587],ben:[256,478],don:[256,478],comp:[256,268],country:[218,212],prog:[302,240],next:[160,48],back:[132,48],donate:[114,44],login:[110,44],field:[688,195],radio:[1000,166],tabs:[928,64],alert:[968,72],step:[343,281],tags:[298,80],bar:[934,86],en:[994,120],ar:[290,35],icons:[560,56]};
    const pc = (k, r) =>
      `<img src="${A('nas2nas-ds-' + k)}" width="${DS[k][0]}" height="${DS[k][1]}" alt="" loading="lazy" decoding="async"${r ? ` style="border-radius:${r}px"` : ''}>`;
    const ramp = (nm, a) =>
      `<li class="rv"><b dir="ltr">${nm}</b><ul>${a.map(([s, c, d]) => `<li style="background:${c};color:${d ? '#fdfdfc' : '#012916'}"><span>${s}</span><span>${c}</span></li>`).join('')}</ul></li>`;
    const pn = (c, cap, body) =>
      `<figure class="dsp rv ${c}"><div>${body}</div><figcaption>${cap}</figcaption></figure>`;
    const h = (x) => `<h4 class="dsh rv" aria-level="3">${x}</h4>`;
    return (
      h(L('Colour', 'الألوان')) +
      `<ul class="dsr" dir="ltr">${
        ramp('Primary', [['25', '#f7fdf9'], ['50', '#e6efeb'], ['100', '#dae7e1'], ['200', '#cddfd7'], ['300', '#8bb7a2'], ['500', '#036234', 1], ['800', '#02361d', 1], ['900', '#012916', 1]]) +
        ramp('Secondary', [['25', '#fdfdfc'], ['100', '#e6e0cf'], ['200', '#dad1b8'], ['500', '#ae9a65'], ['600', '#9e8c5c'], ['700', '#7c6d48', 1], ['900', '#49412a', 1]]) +
        ramp('Tertiary', [['50', '#f3f1ec'], ['100', '#dbd5c5'], ['500', '#8b7745', 1], ['700', '#635431', 1]]) +
        ramp('Status', [['Success', '#118c4a', 1], ['Warning', '#f79009'], ['Danger', '#f04438'], ['Info', '#1570ef', 1]])
      }</ul>` +
      h(L('Type', 'الخط')) +
      `<div class="dst"><div class="dsf rv">${pc('en') + pc('ar')}<p>${L('RB, one family for Arabic and English', 'خط RB، عائلة واحدة للعربية والإنجليزية')}</p></div><ul class="dsz rv" dir="ltr">${[['H2', 40, 60], ['H3', 32, 54], ['Title-Md', 24, 36], ['Title-Sm', 20, 30], ['Text-Lg', 18, 28], ['Text-Md', 16, 24], ['Text-Sm', 14, 20], ['Caption', 12, 18]].map(([n, s, l]) => `<li><b style="font-size:${s}px">${n}</b><span>${s} / ${l}</span></li>`).join('')}</ul></div>` +
      h(L('Spacing and corners', 'المسافات والزوايا')) +
      `<div class="dsg" dir="ltr"><ul class="dss rv">${[['Xs', 4], ['Md', 8], ['Lg', 12], ['Xl', 16], ['2Xl', 20], ['3Xl', 24], ['4Xl', 32], ['5Xl', 40], ['7Xl', 64], ['8Xl', 80]].map(([n, v]) => `<li><i style="width:${v}px"></i><span>${n}</span><span>${v}</span></li>`).join('')}</ul><ul class="dsc rv">${[['Xs', 4], ['Sm', 8], ['Md', 12], ['Lg', 16], ['Xl', 20], ['2Xl', 24], ['3Xl', 32], ['Full', 99]].map(([n, v]) => `<li><i style="border-radius:${v}px"></i><span>${n}${v < 99 ? ' ' + v : ''}</span></li>`).join('')}</ul></div>` +
      h(L('Components', 'المكونات')) +
      `<div class="dsx">${
        pn('w6 tint stk', L('Project card: open and completed', 'بطاقة المشروع: جارٍ ومكتمل'), pc('card', 16) + pc('done', 16)) +
        pn('w6', L('Statistic cards', 'بطاقات الإحصائيات'), pc('don', 32) + pc('comp', 32) + pc('ben', 32)) +
        pn('w4', L('Buttons: filled and outlined', 'الأزرار: مملوء ومحدد'), pc('next', 24) + pc('back', 24) + pc('donate', 22) + pc('login', 22)) +
        pn('w4', L('Tags, shown in Arabic', 'الوسوم بالعربية'), pc('tags')) +
        pn('w4 tint', L('Programme and country cards', 'بطاقة البرنامج والدولة'), pc('prog', 16) + pc('country', 12)) +
        pn('w6', L('Choice cards', 'بطاقات الاختيار'), pc('radio', 16)) +
        pn('w6', L('Form fields', 'حقول النموذج'), pc('field')) +
        pn('w8 col', L('Tabs, alert and donation progress', 'التبويبات والتنبيه وتقدم التبرع'), pc('tabs', 32) + pc('alert', 16) + pc('bar')) +
        pn('w4 tint', L('Stepper, right to left', 'خطوات التبرع من اليمين لليسار'), pc('step', 16)) +
        pn('w12', L('Programme icons', 'أيقونات البرامج'), pc('icons'))
      }</div>`
    );
  };
  const nasScenes = () => [
    SC(
      'context',
      L('Context', 'السياق'),
      L('Context', 'السياق'),
      L('Who it serves', 'لمن تعمل'),
      '',
      lead(
        L(
          'Nas To Nas is a volunteer team inside the besieged Gaza Strip. It uses digital skills so people outside Gaza can send aid to people inside, through secure payment channels.',
          '«من الناس إلى الناس» فريق تطوعي داخل القطاع المحاصر، يستخدم مهاراته الرقمية ليتمكن الناس خارج غزة من إيصال مساعداتهم لمن بالداخل عبر قنوات دفع آمنة.'
        ),
        L(
          'The platform carries emergency relief, development projects, orphan sponsorship and a zakat fund. Our job was to turn that range into one clear, trustworthy experience in Arabic and English.',
          'تضم المنصة مشاريع الإغاثة العاجلة والمشاريع التنموية وكفالة الأيتام وصندوق الزكاة. مهمتنا كانت تحويل هذا التنوع إلى تجربة واحدة واضحة وموثوقة بالعربية والإنجليزية.'
        )
      ) +
        NI(
          8,
          '2016/1800',
          L('The brand and the initiative in one line', 'الهوية والمبادرة في سطر واحد'),
          'From People to People logo with a short description of the initiative',
          'ofs'
        )
    ),
    SC(
      'challenge',
      L('Challenge', 'التحدي'),
      L('The challenge', 'التحدي'),
      L('Why giving online is hard', 'لماذا التبرع أونلاين صعب'),
      'k-ink',
      lead(
        L(
          'Donors are far from Gaza and cannot see where their money goes. Every screen had to prove that help arrives.',
          'المتبرع بعيد عن غزة ولا يرى وجهة تبرعه. كان على كل شاشة أن تثبت أن المساعدة تصل فعلًا.'
        )
      ) +
        pg(
          AR
            ? [
                [
                  'إثبات من بعيد',
                  'لا يرى المتبرع غزة من الخارج، فعلى كل شاشة أن تُظهر أن المساعدة تصل.'
                ],
                [
                  'أنواع كثيرة من العطاء',
                  'الإغاثة والتنمية والكفالة والزكاة، ولكل منها منطقه، ويحتاج المتبرع أن يعرف وجهة تبرعه.'
                ],
                ['تقارير طويلة', 'صفحات الحملات تحمل تقارير كاملة فتضيع الحقائق الأهم.'],
                [
                  'طرق دفع مختلفة',
                  'بطاقة أو محفظة أو تحويل بنكي حسب البلد، وبعضها يتطلب توثيق التحويل.'
                ],
                [
                  'لغتان بنفس العناية',
                  'جمهور عربي أولًا وجمهور إنجليزي، والاتجاهان يحتاجان الجودة نفسها.'
                ],
                ['محتوى حساس', 'صور وقصص لأشخاص حقيقيين تحتاج مساحة تحفظ كرامتهم.']
              ]
            : [
                [
                  'Proof from far away',
                  'Donors cannot see Gaza from abroad. Every screen has to show that help arrives.'
                ],
                [
                  'Many kinds of giving',
                  'Relief, development, sponsorship and zakat each work differently, and donors need to know where theirs goes.'
                ],
                ['Long reports', 'Campaign pages carry full reports, so the key facts get buried.'],
                [
                  'Different ways to pay',
                  'Card, wallet or bank transfer depending on the country, and some routes need the donor to document the transfer.'
                ],
                [
                  'Two languages, equal care',
                  'Arabic first with an English audience too. Both directions need the same quality.'
                ],
                ['Sensitive content', 'Photos and stories of real people need space and dignity.']
              ]
        )
    ),
    SC(
      'goals',
      L('Goals', 'الأهداف'),
      L('Defining the goal', 'تحديد الهدف'),
      L('Three goals for every decision', 'ثلاثة أهداف لكل قرار'),
      '',
      lead(L('Three goals to check every screen against.', 'ثلاثة أهداف نراجع عليها كل شاشة.')) +
        gl(
          AR
            ? [
                'اجعل الثقة مرئية: التقدم والتكلفة والمتبقي والأثر ظاهرة دائمًا',
                'اختصر الطريق من الوصول للموقع حتى التبرع',
                'ابنِ نظامًا ثنائي اللغة يتوسع مع المشاريع الجديدة'
              ]
            : [
                'Make trust visible: progress, cost, what is left and impact always on show',
                'Shorten the path from landing on the site to donating',
                'Build one bilingual system that scales with new projects'
              ]
        )
    ),
    SC(
      'process',
      L('Process', 'العملية'),
      L('Process', 'العملية'),
      L('Four phases, one team', 'أربع مراحل، فريق واحد'),
      'k-tone',
      lead(
        L(
          'Four phases, and each one handed the next a clear result.',
          'أربع مراحل، وكل مرحلة سلّمت التالية نتيجة واضحة.'
        ),
        L(
          'Branding set the look and voice. UX defined structure and journeys. The design system turned both into ready parts. UI put those parts together into screens.',
          'حددت الهوية الشكل والنبرة، وحدد تصميم التجربة البنية والرحلات، وحوّلهما نظام التصميم إلى عناصر جاهزة، ثم جمعتها الواجهات في شاشات.'
        )
      ) +
        tl([
          [
            L('Branding', 'الهوية'),
            2,
            L(
              'Visual foundation: logo, typography, colour and brand guidelines.',
              'الأساس البصري: الشعار والخطوط والألوان ودليل الهوية.'
            )
          ],
          [
            L('UX design', 'تصميم التجربة'),
            1.5,
            L(
              'Platform structure, user journeys and information architecture for usability and discoverability.',
              'بنية المنصة ورحلات المستخدم وهندسة المعلومات لسهولة الاستخدام والوصول.'
            )
          ],
          [
            L('Design system', 'نظام التصميم'),
            2,
            L(
              'Reusable foundations and components, so every screen starts from the same parts.',
              'أسس ومكونات قابلة لإعادة الاستخدام، فتبدأ كل شاشة من العناصر نفسها.'
            )
          ],
          [
            L('UI design', 'تصميم الواجهات'),
            3,
            L(
              'Strategy turned into polished interfaces for donations, sponsorships and community engagement.',
              'تحويل الاستراتيجية إلى واجهات متقنة للتبرع والكفالات والمشاركة المجتمعية.'
            )
          ]
        ])
    ),
    SC(
      'branding',
      L('Branding', 'الهوية'),
      L('Branding', 'الهوية'),
      L('A mark with a clear idea', 'شعار بفكرة واضحة'),
      '',
      lead(
        L('A mark that says care, hope and growth.', 'شعار يقول: رعاية وأمل ونماء.'),
        L(
          'A rising sun, a figure held inside a heart, and leaves growing from below. Green and warm gold carry the same message through the interface.',
          'شمس مشرقة وشخص يحتضنه قلب وأوراق تنمو من الأسفل. ويحمل الأخضر والذهبي الدافئ الرسالة نفسها في الواجهة.'
        )
      ) +
        NI(
          1,
          '4080/1800',
          L('The logo over an image of a hand reaching out', 'الشعار فوق صورة يد ممدودة'),
          'White logo on a green and gold blurred photo of a hand reaching out',
          'fb'
        ) +
        `<figure class="pat rv"><div class="patg"><img src="${A('nas2nas-r16')}" alt="Mint pattern of leaves and hearts" loading="lazy" decoding="async"><img src="${A('nas2nas-r17')}" alt="Sand pattern of leaves and hearts" loading="lazy" decoding="async"><img src="${A('nas2nas-r18')}" alt="Gold row of the leaf figure on dark green" loading="lazy" decoding="async"></div><figcaption class="fc">${L('One pattern, drawn from the logo: page headers, card frames and the footer', 'نقشة واحدة مأخوذة من الشعار: رؤوس الصفحات وإطارات البطاقات والفوتر')}</figcaption></figure>`
    ),
    SC(
      'ux',
      L('UX', 'التجربة'),
      L('UX structure', 'بنية التجربة'),
      L('Organised by how people give', 'مرتبة حسب طريقة العطاء'),
      'k-soft',
      lead(
        L(
          'We organised the site around how people give, not around how the team is organised.',
          'رتبنا الموقع حسب طريقة العطاء، لا حسب هيكل الفريق.'
        ),
        L(
          'Relief and development are separate programmes. Donate now stays in the header on every page, and zakat has its own fund with its own wording, so no one has to guess where it goes.',
          'البرنامج الإغاثي والتنموي منفصلان، ويبقى زر تبرع الآن في الشريط العلوي في كل صفحة، وللزكاة صندوق مستقل بصياغته الخاصة فلا يضطر أحد للتخمين.'
        )
      ) +
        sub(L('The main menu', 'القائمة الرئيسية')) +
        `<ul class="ia rv">${(AR ? ['الرئيسية', 'البرنامج الإغاثي', 'البرنامج التنموي', 'القصص', 'الإحصائيات', 'المدونة', 'تواصل معنا'] : ['Home', 'Relief Program', 'Development Program', 'Stories', 'Statistics', 'Blog', 'Contact Us']).map((x) => `<li>${x}</li>`).join('')}<li class="on">${L('Donate now', 'تبرع الآن')}</li></ul>` +
        sub(L('The donation path', 'مسار التبرع')) +
        st(
          AR
            ? [
                'اختر المشروع من الرئيسية أو من صفحة المشاريع',
                'حدد نوع التبرع: مرة واحدة أو شهري',
                'اختر طريقة الدفع: بطاقة، أو محفظة محلية أو دولية',
                'راجع الملخص وأرفق إشعار التحويل ثم أكّد'
              ]
            : [
                'Pick a project from the home page or the projects page',
                'Choose one-time or monthly',
                'Choose how to pay: card, local wallet or international wallet',
                'Review the summary, attach the transfer notice and confirm'
              ]
        )
    ),
    SC(
      'system',
      L('System', 'النظام'),
      L('Design system', 'نظام التصميم'),
      L('Before the screens', 'قبل الشاشات'),
      'k-ink',
      lead(
        L(
          'One set of parts, ready before the screens.',
          'مجموعة واحدة من العناصر، جاهزة قبل الشاشات.'
        ),
        L(
          'Colour, type, spacing and corners live as Figma variables, and components read from them. A tag, for example, has its own tokens such as Tag/Danger/Bg/Color, so one change reaches every screen in both languages.',
          'الألوان والخطوط والمسافات والزوايا كلها متغيرات في Figma، والمكونات تقرأ منها. الوسم مثلًا له متغيراته الخاصة مثل Tag/Danger/Bg/Color، فيصل التعديل الواحد إلى كل شاشة باللغتين.'
        )
      ) + nasSystem()
    ),
    SC(
      'donate',
      L('Donation', 'التبرع'),
      L('The donation flow', 'رحلة التبرع'),
      L('Three steps, nothing hidden', 'ثلاث خطوات بلا مفاجآت'),
      'k-tone',
      lead(
        L(
          'Three steps, and the donor always knows what they are giving, how, and how much.',
          'ثلاث خطوات، والمتبرع يعرف دائمًا ماذا يعطي وكيف وكم.'
        ),
        L(
          'Donors pay from different countries, so one checkout would not fit everyone. Cards, local wallets and international wallets share the same three steps.',
          'المتبرعون يدفعون من دول مختلفة، فلا تكفي طريقة دفع واحدة للجميع. البطاقات والمحافظ المحلية والدولية تسير كلها في الخطوات الثلاث نفسها.'
        )
      ) +
        `<div class="sxs">` +
        [
          [
            10,
            '1040/720',
            L('Choose the type', 'اختر النوع'),
            L(
              'One-time or monthly, picked from two large cards. The project, its total cost and what is left stay in view, so the donor remembers why they came.',
              'مرة واحدة أو شهريًا، من بطاقتين كبيرتين. ويبقى المشروع وتكلفته والمتبقي أمام المتبرع، فلا ينسى لماذا جاء.'
            ),
            L('Step 1: donation type', 'الخطوة 1: نوع التبرع')
          ],
          [
            11,
            '1040/1246',
            L('Choose how to pay', 'اختر طريقة الدفع'),
            L(
              'Three tabs keep the payment routes apart. The share that supports the team is optional and shows its amount before the donor agrees. From $500, donors can ask for documentation.',
              'ثلاثة تبويبات تفصل بين طرق الدفع. ونسبة دعم الفريق اختيارية ويظهر مبلغها قبل الموافقة. ومن 500 دولار يمكن للمتبرع طلب توثيق.'
            ),
            L('Step 2: amount and payment method', 'الخطوة 2: المبلغ وطريقة الدفع')
          ],
          [
            12,
            '1040/830',
            L('Review and confirm', 'راجع وأكّد'),
            L(
              'Donor, project, amount, team share and total on one screen. The donor attaches the transfer notice here, then confirms.',
              'بيانات المتبرع والمشروع والمبلغ ونسبة الفريق والإجمالي في شاشة واحدة. وهنا يرفق المتبرع إشعار التحويل ثم يؤكد.'
            ),
            L('Step 3: summary and transfer notice', 'الخطوة 3: الملخص وإشعار التحويل')
          ]
        ]
          .map(
            ([k, ar, h, tx, cap], i) =>
              `<div class="sx ${i % 2 ? 'rev' : ''}"><div class="shn rv"><span class="tg">${L('Step', 'خطوة')} ${i + 1}</span><h4 aria-level="3">${h}</h4><p class="sp">${tx}</p></div>${NI(k, ar, cap, cap, 'shf')}</div>`
          )
          .join('') +
        `</div>`
    ),
    SC(
      'interface',
      L('Interface', 'الواجهات'),
      L('Interface', 'الواجهات'),
      L('Trust on every screen', 'الثقة في كل شاشة'),
      '',
      lead(
        L(
          'Each screen answers one question: is this real, and what happens to my money?',
          'كل شاشة تجيب عن سؤال واحد: هل هذا حقيقي، وماذا سيحدث لتبرعي؟'
        )
      ) +
        RIB +
        `<div class="sxs">` +
        sx(
          0,
          L('Home', 'الرئيسية'),
          L('Start with live campaigns', 'نبدأ بالحملات الجارية'),
          L(
            'A donor lands without knowing where to start or whether the cause is real.',
            'يصل المتبرع ولا يعرف من أين يبدأ ولا إن كانت القضية حقيقية.'
          ),
          L(
            'Lead with live campaigns. Each card shows total cost, what is left and percent funded, with Donate now beside the details.',
            'نبدأ بالحملات الجارية، وتعرض كل بطاقة التكلفة والمتبقي ونسبة التمويل، وبجوارها زر تبرع الآن والتفاصيل.'
          ),
          NI(
            6,
            '2576/1932',
            L('Home page', 'الصفحة الرئيسية'),
            'Home page on a laptop with the headline: your donation makes a difference',
            'shf'
          )
        ) +
        sx(
          1,
          L('Project page', 'صفحة المشروع'),
          L('Key facts first', 'الحقائق الأهم أولًا'),
          L(
            'Campaign reports run long, so the key facts get buried.',
            'تقارير الحملات طويلة فتضيع الحقائق الأهم.'
          ),
          L(
            'Gallery, programme tags, beneficiaries, total cost and sharing sit above the story, so a donor can decide first and read after.',
            'المعرض والوسوم وعدد المستفيدين والتكلفة الإجمالية والمشاركة فوق القصة، ليقرر المتبرع أولًا ثم يقرأ.'
          ),
          NI(
            5,
            '2128/2016',
            L('A donation project page', 'صفحة مشروع تبرع'),
            'Donation project page on a tablet',
            'shf'
          )
        ) +
        sx(
          0,
          L('Sign in', 'تسجيل الدخول'),
          L('Less friction at the door', 'احتكاك أقل عند الباب'),
          L(
            'Accounts can add friction right where people want to give.',
            'قد يضيف الحساب احتكاكًا في اللحظة التي يريد فيها الناس التبرع.'
          ),
          L(
            'A short form with email, Google or Apple, and a brand panel that keeps the mission in view.',
            'نموذج قصير بالبريد أو جوجل أو أبل، ولوحة هوية تُبقي الرسالة أمام المستخدم.'
          ),
          NI(
            4,
            '5000/3336',
            L('Sign in with email, Google or Apple', 'تسجيل الدخول بالبريد أو جوجل أو أبل'),
            'Sign-in screen with email, password, Google and Apple options',
            'shf'
          )
        ) +
        sx(
          1,
          L('Stories', 'القصص'),
          L('Proof that gifts mattered', 'دليل أن التبرعات أثمرت'),
          L(
            'Donors want to know that earlier gifts made a difference.',
            'يريد المتبرعون أن يعرفوا أن التبرعات السابقة أحدثت فرقًا.'
          ),
          L(
            'Completed stories with real people and dates sit on the home page, next to the call to give.',
            'قصص منجزة بأشخاص وتواريخ حقيقية على الرئيسية، بجوار دعوة التبرع.'
          ),
          NI(
            7,
            '4080/1800',
            L('Stories: completed work, told with real people', 'القصص: أعمال مكتملة بأصحابها'),
            'News and stories section on a laptop',
            'shf'
          )
        ) +
        sx(
          0,
          L('Countries', 'الدول'),
          L('A shared, global effort', 'جهد مشترك عالمي'),
          L('Giving from far away can feel lonely.', 'التبرع من بعيد قد يبدو وحيدًا.'),
          L(
            'Each country’s share of giving is shown on a map, so a donation joins something bigger.',
            'تظهر حصة كل دولة من التبرعات على خريطة، فينضم التبرع إلى شيء أكبر.'
          ),
          NI(
            9,
            '2016/1800',
            L('Top contributing countries', 'الدول الأكثر مساهمة'),
            'Top contributing countries with a map and country cards',
            'shf'
          )
        ) +
        `</div>` +
        `<div class="mbh"><p class="sbig rv">${L('On a phone, in Arabic first.', 'على الموبايل، والعربية أولًا.')}</p><p class="sp rv">${L('The same parts, mirrored for right to left. Cards stack in one column, the statistics become a deck, and the donation steps sit above the form so the donor always knows where they are.', 'العناصر نفسها معكوسة من اليمين لليسار. البطاقات في عمود واحد، والإحصائيات مجموعة بطاقات فوق بعضها، وخطوات التبرع فوق النموذج ليعرف المتبرع دائمًا أين هو.')}</p></div><div class="mbs" tabindex="0" role="group" aria-label="${L('Mobile screens', 'شاشات الموبايل')}">${[
          [20, L('Home', 'الرئيسية'), '375/9129'],
          [21, L('Project details', 'تفاصيل المشروع'), '375/3704'],
          [22, L('Payment', 'الدفع'), '375/2816'],
          [23, L('Statistics', 'الإحصائيات'), '375/4151'],
          [24, L('Sign in', 'تسجيل الدخول'), '375/812']
        ]
          .map(
            ([k, nm, ar]) =>
              `<figure class="rv"><div class="mbf"><img src="${A('nas2nas-r' + k)}" alt="${nm}" style="aspect-ratio:${ar}" loading="lazy" decoding="async"></div><figcaption class="fc">${nm}</figcaption></figure>`
          )
          .join('')}</div>` +
        sub(L('Full pages, top to bottom', 'صفحات كاملة من أولها لآخرها')) +
        `<div class="fps">${[
          [13, L('Home', 'الرئيسية'), '1440/7238'],
          [14, L('Relief program', 'البرنامج الإغاثي'), '1440/4990'],
          [15, L('Statistics', 'الإحصائيات'), '1440/3912']
        ]
          .map(
            ([k, nm, ar]) =>
              `<figure class="rv"><a class="fpw" href="${A('nas2nas-r' + k)}" target="_blank" rel="noopener" aria-label="${L('Open the full page: ', 'افتح الصفحة كاملة: ')}${nm}"><img src="${A('nas2nas-r' + k)}" alt="" style="aspect-ratio:${ar}" loading="lazy" decoding="async"></a><figcaption class="fc">${nm}</figcaption></figure>`
          )
          .join('')}</div><p class="fc fpn">${L('Numbers inside the screens are sample data.', 'الأرقام داخل الشاشات بيانات تجريبية.')}</p>`
    ),
    SC(
      'impact',
      L('Impact', 'الأثر'),
      L('Impact', 'الأثر'),
      L('What changed', 'ماذا تغيّر'),
      'k-tone',
      lead(
        L(
          'A clearer experience, a shorter donation journey, and a system that can grow.',
          'تجربة أوضح، ورحلة تبرع أقصر، ونظام قادر على النمو.'
        ),
        L(
          'The redesign improved usability, simplified the donation journey and established a scalable design system. Together, these changes created a more trustworthy experience and encouraged stronger engagement across the platform.',
          'ساهمت إعادة تصميم المنصة في جعل تجربة المستخدم أوضح وأسهل، من خلال تنظيم المحتوى، وتبسيط رحلة التبرع، وتحسين طريقة عرض البرامج والمبادرات. كما ساعد النظام البصري الجديد على تعزيز الثقة، وإبراز الأثر، وجعل التفاعل مع المنصة أكثر سلاسة.'
        )
      ) +
        sts([
          ['+90%', L('Completed donations', 'زيادة في عدد التبرعات المكتملة')],
          ['-45%', L('Donation completion time', 'وقت إتمام التبرع')],
          ['96%', L('Donation completion rate', 'معدل إتمام رحلة التبرع')]
        ])
    ),
    SC(
      'reflection',
      L('Reflection', 'الخلاصة'),
      L('Reflection', 'الخلاصة'),
      L('What I carry forward', 'ما سآخذه معي'),
      'k-ink',
      lead(
        L('In giving, trust is the interface.', 'في العطاء، الثقة هي الواجهة.'),
        L(
          'Showing the cost, the progress and the people behind a project did more for confidence than any reassuring sentence. And a bilingual system works best when both languages are designed from day one.',
          'عرض التكلفة والتقدم والأشخاص خلف المشروع أعطى طمأنينة أكبر من أي جملة تطمين. والنظام ثنائي اللغة ينجح حين تُصمَّم اللغتان معًا من اليوم الأول.'
        )
      )
    )
  ];
  const stdScenes = () => [
    SC(
      'context',
      'Context',
      'Context',
      'Where it started',
      '',
      lead(
        S.idea,
        'Before drawing anything, we wrote down who this is for, what success looks like and what we would not do. That brief became the reference for every later decision.'
      ) + T(2, 'The brief: goals, audience and scope')
    ),
    SC(
      'challenge',
      'Challenge',
      'The problem',
      'What was getting in the way',
      'k-ink',
      lead(S.problem) +
        pg(S.issues.map((x) => [x, ''])) +
        T(3, 'Audit of the current experience, with the main issues marked')
    ),
    SC(
      'research',
      'Research',
      'Research',
      'What people told us',
      'k-soft',
      lead(S.research) +
        `<div class="cq">${S.quotes.map((q) => `<blockquote class="rv">${q}</blockquote>`).join('')}</div>` +
        T(4, 'Affinity map: grouping what we heard into needs, pain points and behaviours') +
        T(5, 'Journey map showing where the experience rises and falls')
    ),
    SC(
      'goals',
      'Goals',
      'Defining the goal',
      'From findings to a direction',
      '',
      lead(S.define) + gl(S.goals)
    ),
    SC(
      'ideas',
      'Ideas',
      'Exploring ideas',
      'How we thought it through',
      'k-tone',
      lead(S.ideate) +
        `<div class="split">${T(6, 'Early sketches, eight ideas each')}${T(7, 'The main user flow, step by step')}</div>`
    ),
    SC(
      'structure',
      'Structure',
      'Structure',
      'Wireframes before pixels',
      '',
      lead(
        'Wireframes kept the conversation on structure and priority.',
        'We tested the flow on paper and low-fidelity screens before spending time on colour, type or style.'
      ) + T(8, 'Low-fidelity wireframes of the key screens')
    ),
    SC(
      'system',
      'System',
      'The foundation',
      'Building the design system',
      'k-ink',
      lead(
        'Before the screens, we built the pieces they would share.',
        'Colour, type and spacing tokens named by purpose, then components with every state designed once and reused everywhere.'
      ) +
        `<div class="split">${T(9, 'Tokens: colour ramp, type scale, spacing and semantic aliases')}${T(10, 'Components and their states: default, focus, error and disabled')}</div>`
    ),
    SC(
      'interface',
      'Interface',
      'The interface',
      'Putting it together',
      '',
      lead(
        'With the system in place, screens came together quickly and stayed consistent.',
        'Each new screen was assembled from existing components, which also made reviews and handoff easier.'
      ) + T(11, 'High-fidelity screens built from the system')
    ),
    SC(
      'access',
      'Access',
      'Accessibility and testing',
      'Checking as we built',
      'k-soft',
      lead(
        'We tested accessibility at every stage, not at the end.',
        'Contrast, focus order, touch targets, labels and right-to-left layouts were checked on each component and again on full screens.'
      ) +
        `<div class="split">${T(12, 'Accessibility checks against WCAG 2.1 AA')}${T(13, 'Usability test: task success before and after changes')}</div><ul class="cchk">${chk.map((c) => `<li class="rv">${c}</li>`).join('')}</ul>`
    ),
    SC(
      'impact',
      'Impact',
      'Outcome',
      'What changed',
      'k-tone',
      lead(S.result) + T(14, 'The final design on desktop and mobile') + sts(CS_RES)
    ),
    SC(
      'reflection',
      'Reflection',
      'Reflection',
      'What I would carry forward',
      'k-ink',
      lead(S.learn)
    )
  ];
  const scenes = NAS ? nasScenes() : stdScenes();
  const bk =
    '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4"/></svg>';
  const nav = `<nav class="cnav" aria-label="${L('Case study sections', 'أقسام دراسة الحالة')}"><button type="button" class="cb" data-back>${bk}<span>${L('Back', 'رجوع')}</span></button><i class="cs"></i>${ids.map(([id, lb], i) => `<button type="button" data-sec="${id}"${i ? '' : ' aria-current="true"'}>${lb}</button>`).join('')}</nav>`;
  return `<section class="case" style="height:auto;--tone:${p.tone};--dk:${NAS ? '#04301a' : '#111'}"><div class="chero" style="--n:${p.n.length}"><div class="chs"><div class="cimg" id="chimg" style="--tone:${p.tone}">${im(p, 1, true)}<span class="lab">01</span></div><h1>${wrap(p.n.toLowerCase())}</h1><div class="cmeta"><div>${F(p, 'tag')}<br>${p.yr}</div><div>${F(p, 'role')}<br>${F(p, 'disc')}</div></div></div></div>
<div class="cflow v2"><div class="spro"><i id="spb"></i></div>${intro}${scenes.join('')}<section class="scn snx"><div class="cnext"><span class="mut up">${t('next')}</span><a class="cnl" data-go="#/work/${nx.s}" href="${U('#/work/' + nx.s)}"><h2>${nx.n.toLowerCase()}</h2><span class="cimg cnt" style="--tone:${nx.tone}">${im(nx, 1)}</span></a></div></section>${f ? '' : nav}</div></section>`;
};
