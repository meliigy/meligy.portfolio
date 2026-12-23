/* ALL TEXT. Arabic translations of the projects, services (EN + AR), menu / button / page labels (EN + AR) and the t() lookup. */
const ARD = {
  nas2nas: {
    tag: 'هوية بصرية',
    role: 'مصمم UI/UX ضمن فريق التصميم',
    disc: 'هوية، UX، UI، نظام تصميم',
    txt: 'تجربة إنسانية تربط القصص بالقضايا والتبرعات في رحلة أوضح وأكثر ثقة، من أول قصة حتى آخر تبرع، لمجتمع إنساني قائم على التطوع.'
  },
  sabeely: {
    tag: 'تعليم',
    role: 'تصميم المنتج',
    disc: 'تصميم منتج، أنظمة، UX',
    txt: 'منظومة تعليمية متعددة المنصات تجمع الإدارة والمعلمين والطلاب وأولياء الأمور في تجربة واحدة قائمة على الأدوار، يرى فيها كل طرف ما يحتاجه فقط.'
  },
  'next-learn-hub': {
    tag: 'تعليم',
    role: 'مصمم UX/UI منفرد',
    disc: 'UX، UI، نظام تصميم',
    txt: 'سوق تعليمي يربط الطلاب بمراكز التدريب من الاكتشاف حتى التسجيل. ثنائي اللغة افتراضيًا، بمسار واضح عبر البحث والمقارنة والحجز.'
  },
  'nbe-design-system': {
    tag: 'خدمات مالية',
    role: 'أنظمة التصميم',
    disc: 'أنظمة تصميم، إتاحة الوصول',
    txt: 'نظام تصميم مبني على Figma Variables للبنك الأهلي المصري: متغيرات أولية ودلالية ومكوّنية، موثّقة للتصميم والهندسة ومتوافقة مع WCAG 2.1 AA.'
  },
  'dallah-health': {
    tag: 'رعاية صحية',
    role: 'تدقيق وإعادة تصميم UX',
    disc: 'تدقيق UX، محتوى، إتاحة',
    txt: 'توحيد دلة هيلث ومستشفيات دلة في منصة واحدة سهلة الوصول. تدقيق في تجربة المستخدم والإتاحة والمحتوى تحوّل إلى بنية معلومات موحّدة وإعادة تصميم.'
  },
  lendflow: {
    tag: 'خدمات مالية',
    role: 'تصميم موقع',
    disc: 'موقع، UI',
    txt: 'موقع تسويقي لمنتج إقراض. بنية واضحة ونص صادق ومسار بسيط للتقديم. دراسة الحالة الكاملة قريبًا.'
  }
};
PR.forEach((p) => (p.ar = ARD[p.s]));
const F = (p, k) => (AR && p.ar ? p.ar[k] : p[k]);
const SVAR = [
  ['استراتيجية المنتج', 'تحويل احتياجات المستخدمين وأهداف العمل إلى تجارب منتج واتجاهات تصميم.'],
  ['التجارب الرقمية', 'تصميم الواجهات ومسارات الاستخدام للمنصات ولوحات التحكم المعقدة.'],
  ['تدقيق تجربة المستخدم', 'اكتشاف فجوات قابلية الاستخدام ونقاط الاحتكاك.'],
  ['أنظمة التصميم', 'بناء أنظمة قابلة للتوسع تحسّن الاتساق بين التصميم والتطوير.']
];
const I18 = {
  en: {
    logo1: 'Mohamed<br>Elmeligy',
    logo2: 'Available<br>for work',
    menu: 'Menu',
    contact: 'Contact',
    nCases: 'Home',
    nArchive: 'Archive',
    nAbout: 'About',
    nResume: 'Resume',
    nPlay: 'Playground',
    local: 'Local Time',
    introP:
      'Product and UX designer in Cairo, working across fintech, real estate, edtech and healthcare.',
    introMore: 'More about me',
    cases: 'home',
    archive: 'archive',
    about: 'about',
    resume: 'resume',
    playground: 'playground',
    pcontact: 'contact',
    next: 'Next case',
    view: 'View project',
    role: 'Product & UI/UX Designer',
    aboutP:
      'Mohamed Elmeligy, Product &amp; UX Designer in Cairo. Driven by the challenge of connecting user needs, business goals, and thoughtful design.',
    tabClient: 'Client',
    tabTalent: 'Talent',
    tabEmail: 'Email',
    copied: 'Copied',
    close: 'Close',
    send: 'Send',
    n4: '04. Name*',
    n5: '05. Email*',
    n6: '06. Company',
    n7: '07. Timeline',
    n8: '08. Note',
    p4: 'Enter name',
    p5: 'Enter email',
    p6: 'Enter company name',
    p7: 'Start date and deadline',
    p8: 'A few words about your project or needs'
  },
  ar: {
    logo1: 'محمد<br>المليجي',
    logo2: 'متاح<br>للعمل',
    menu: 'القائمة',
    contact: 'تواصل',
    nCases: 'الرئيسية',
    nArchive: 'الأرشيف',
    nAbout: 'عنّي',
    nResume: 'السيرة',
    nPlay: 'تجارب',
    local: 'التوقيت المحلي',
    introP: 'مصمم منتجات وتجربة مستخدم في القاهرة، في الفينتك والعقارات والتعليم والصحة.',
    introMore: 'المزيد عني',
    cases: 'الرئيسية',
    archive: 'الأرشيف',
    about: 'عنّي',
    resume: 'السيرة',
    playground: 'تجارب',
    pcontact: 'تواصل',
    next: 'المشروع التالي',
    view: 'عرض المشروع',
    role: 'مصمم منتجات وواجهات وتجربة مستخدم',
    aboutP:
      'محمد المليجي، مصمم منتجات وتجربة مستخدم في القاهرة. يحرّكني التحدي في الربط بين احتياجات المستخدمين وأهداف العمل وتصميم مدروس.',
    tabClient: 'عميل',
    tabTalent: 'موهبة',
    tabEmail: 'البريد',
    copied: 'تم النسخ',
    close: 'إغلاق',
    send: 'إرسال',
    n4: '04. الاسم*',
    n5: '05. البريد*',
    n6: '06. الشركة',
    n7: '07. الجدول الزمني',
    n8: '08. ملاحظة',
    p4: 'أدخل الاسم',
    p5: 'أدخل بريدك',
    p6: 'اسم الشركة',
    p7: 'تاريخ البدء والموعد النهائي',
    p8: 'كلمتان عن مشروعك أو احتياجك'
  }
};
const t = (k) => {
  if (k === 'theme') return AR ? (DARK ? 'فاتح' : 'داكن') : DARK ? 'Light' : 'Dark';
  if (k === 'lang') return AR ? 'EN' : 'عربي';
  return I18[AR ? 'ar' : 'en'][k] ?? I18.en[k];
};
const SV = [
  [
    'Product Strategy',
    'Turning user needs and business goals into product experiences and design directions.'
  ],
  [
    'Digital Experiences',
    'Designing interfaces and user flows for complex platforms and dashboards.'
  ],
  ['UX Audits', 'Finding usability gaps and friction points.'],
  [
    'Design Systems',
    'Building scalable systems that improve consistency across design and development.'
  ]
];
