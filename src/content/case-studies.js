/* CASE STUDY CONTENT. Story text (idea, problem, research...), image layout and results for each project. */
const LAY = [
  [16, 2282, 1339, 854],
  [16, 4676, 397, 778],
  [554, 4676, 397, 778],
  [1093, 4676, 397, 778],
  [16, 5798, 1070, 714],
  [1363, 6117, 531, 796],
  [285, 7257, 1339, 893],
  [16, 8494, 531, 795],
  [824, 8813, 1070, 714],
  [285, 9871, 1339, 893],
  [16, 11427, 1070, 714],
  [1363, 11108, 531, 796],
  [555, 12510, 531, 796],
  [1094, 12510, 531, 796]
];
const STORY = {
  nas2nas: {
    idea: 'Nas2Nas is a volunteer-driven humanitarian community. It had the stories and the supporters, but its brand and website had not kept up with its growth.',
    problem:
      'Stories lived on one page and donations on another. Supporters could not see where their money went, and people who wanted to volunteer could not find how to start.',
    research:
      'We spoke with donors, volunteers and organizers, then audited the existing site with analytics and a heuristic review. Three needs came up again and again: trust, clarity and speed.',
    define:
      'People want to help, but they need proof and a short path. We turned that into three goals that every later decision was measured against.',
    ideate:
      'We sketched story pages that carry their own donation action, then mapped the full path from reading a story to seeing its impact, cutting every step that did not build trust.',
    result:
      'A clearer, more trustworthy journey from the first story to the last donation, with a brand and system the volunteer team can keep extending.',
    learn:
      'Trust is a design material. Showing impact next to the ask did more than any amount of persuasive copy.',
    issues: [
      'Stories and donation buttons live on different pages',
      'No proof of where money goes',
      'Volunteer sign-up buried in the footer',
      'Low contrast text on photos'
    ],
    quotes: [
      'I read the story, then could not find how to give',
      'I want to see what my money did',
      'Signing up to volunteer took me four tries',
      'Hard to read on my phone outdoors'
    ],
    goals: [
      'One clear path from story to donation',
      'Build trust with visible impact',
      'Make volunteering easy to start'
    ],
    tasks: ['Find a cause', 'Donate', 'Sign up to volunteer', 'Find impact report'],
    kick: 'Stories, causes and donations'
  },
  sabeely: {
    idea: 'Sabeely brings administrators, teachers, students and parents into one educational ecosystem that works across web and mobile.',
    problem:
      'Every role saw the same crowded menu. Grades, attendance and announcements were spread across tools, so people spent more time searching than learning.',
    research:
      'We shadowed teachers, interviewed parents and mapped what each role needs to get done in a typical school week.',
    define:
      'Each role needs a handful of tasks done quickly. The goal became a role-based experience where nothing extra is ever shown.',
    ideate:
      'We sketched a dashboard for each role, then mapped every step from sign-in to a finished task, looking for steps we could remove.',
    result:
      'One role-based experience that feels the same on web and mobile, built on a design system the team can extend.',
    learn:
      'Designing for several roles at once is an exercise in subtraction. Every time we removed something, the product got easier to use.',
    issues: [
      'Every role sees the same crowded menu',
      'Grades and attendance split across tools',
      'Parents miss school announcements',
      'Web and mobile behave differently'
    ],
    quotes: [
      'I only need the timetable and homework',
      'Too many menus for one task',
      'I never know what was announced',
      'The app and website feel like two products'
    ],
    goals: [
      'Show each role only what it needs',
      'Keep web and mobile consistent',
      'Make notifications reliable'
    ],
    tasks: ['Check timetable', 'Submit homework', 'Message teacher', 'View grades'],
    kick: 'Role dashboards'
  },
  'next-learn-hub': {
    idea: 'Next Learn Hub is a learning marketplace that connects students with training centers, from discovery all the way to enrollment.',
    problem:
      'Students phoned several centers just to compare prices. Schedules were hidden, courses could not be compared, and enrolling meant another phone call.',
    research:
      'We interviewed students and training center managers and benchmarked how comparable marketplaces handle search, comparison and booking.',
    define:
      'Students need to compare fast, and centers need serious enquiries. We set goals around comparison, online booking and equal Arabic and English support.',
    ideate:
      'We explored filters, comparison tables and booking flows, then kept the version that asked people to make the fewest decisions.',
    result:
      'A bilingual marketplace where a student can search, compare and book a seat in one sitting, with a system that scales to more centers.',
    learn:
      'Comparison is the product. Once two courses could sit side by side, most of the other screens became simpler.',
    issues: [
      'Prices and schedules hidden until contact',
      'No way to compare two courses',
      'Enrollment needs a phone call',
      'English only on an Arabic market'
    ],
    quotes: [
      'I called five centers to compare prices',
      'Where is the closest branch?',
      'I would book online if I could',
      'I prefer reading in Arabic'
    ],
    goals: [
      'Make comparison effortless',
      'Let students enroll without a call',
      'Support Arabic and English equally'
    ],
    tasks: ['Search a course', 'Compare two courses', 'Book a seat', 'Switch language'],
    kick: 'Search, compare, book'
  },
  'nbe-design-system': {
    idea: 'National Bank of Egypt needed one shared language for its digital products, so teams could stop rebuilding the same pieces in every project.',
    problem:
      'The same button existed in five versions. Colours were hardcoded file by file, states were undocumented, and Arabic layouts were fixed by hand at the end of every sprint.',
    research:
      'We audited live screens and Figma files, then interviewed designers, engineers and content writers about where time was being lost.',
    define:
      'A design system only works if people trust it. We set goals for a single source of truth, accessible components by default and RTL from the same file.',
    ideate:
      'We planned a token architecture in three layers, primitive, semantic and component, and mapped how each layer flows from Figma Variables into code.',
    result:
      'A documented, token-driven system that designers and engineers share, built to meet WCAG 2.1 AA.',
    learn:
      'Naming is design. Once the tokens were named by purpose and not by colour, themes and RTL stopped being special cases.',
    issues: [
      'Same button built five different ways',
      'Colors hardcoded in each file',
      'No documented focus or error states',
      'Arabic layouts fixed by hand'
    ],
    quotes: [
      'Which blue is the real one?',
      'I rebuild this component every sprint',
      'Handoff takes longer than the design',
      'RTL is always the last thing we fix'
    ],
    goals: [
      'One source of truth for tokens',
      'Components accessible by default',
      'RTL and LTR from the same file'
    ],
    tasks: ['Find a component', 'Apply theme', 'Check a11y spec', 'Hand off a screen'],
    kick: 'Tokens, components, docs'
  },
  'dallah-health': {
    idea: 'Dallah Health and Dallah Hospitals served the same patients from two separate websites. The goal was to bring them together into one accessible platform.',
    problem:
      'Two navigations, two vocabularies and a booking flow with more than six steps. Small grey text and unclear service names made it harder for patients to find care.',
    research:
      'We ran a UX, accessibility and content audit across both sites, then interviewed patients and front-desk staff about how people actually book and what they ask for.',
    define:
      'Patients should not need to know how the organisation is structured. We set one information architecture, a short booking flow and WCAG 2.1 AA as the baseline.',
    ideate:
      'We merged both sitemaps, renamed services in plain language, and redrew the booking flow to ask for each piece of information only once.',
    result:
      'One platform with one information architecture, a faster path to booking and a design that meets accessibility standards.',
    learn:
      'In healthcare, clarity is care. Plain service names and fewer steps mattered more than any visual change.',
    issues: [
      'Two sites with two navigations',
      'Booking takes more than six steps',
      'Small text and weak contrast',
      'Service names differ between pages'
    ],
    quotes: [
      'Which site do I use for my father?',
      'I gave up halfway through booking',
      'I cannot read the small grey text',
      'Same clinic, different names'
    ],
    goals: [
      'One platform, one information architecture',
      'Book in three steps or fewer',
      'Meet WCAG 2.1 AA'
    ],
    tasks: ['Find a doctor', 'Book a visit', 'Reschedule', 'Download a report'],
    kick: 'Find a doctor and book'
  },
  lendflow: {
    idea: 'LendFlow is a lending product that needed a website people could understand in one minute, from what it offers to what it costs.',
    problem:
      'Rates were not visible before applying, the application was one long form, and unexplained jargon made people unsure what they were agreeing to.',
    research:
      'We reviewed competitor sites, interviewed people who had recently taken a loan, and listed every question they asked before trusting a lender.',
    define:
      'People decide when they understand the cost. We set goals to show the real price up front, split the form into small steps and explain every term.',
    ideate:
      'We designed a calculator that gives a real estimate on the first screen, then a step-by-step application that saves progress and confirms what happens next.',
    result:
      'A marketing website with a clear path from curiosity to application, written in plain words and ready to grow.',
    learn:
      'Honest copy converts. Putting the rate and the next step on the first screen removed more doubt than any reassurance did.',
    issues: [
      'Rates are not visible before applying',
      'Long application form on one page',
      'Jargon without explanation',
      'No clear next step after submitting'
    ],
    quotes: [
      'I do not know what I will pay',
      'The form felt endless',
      'What does APR mean here?',
      'Did my application go through?'
    ],
    goals: [
      'Show the real cost up front',
      'Split the form into small steps',
      'Explain every term in plain words'
    ],
    tasks: ['Estimate a payment', 'Start application', 'Upload documents', 'Track status'],
    kick: 'Calculator and application'
  }
};
const CS_RES = [
  ['00%', 'Metric one, for example task success rate'],
  ['00%', 'Metric two, for example drop in support requests'],
  ['0x', 'Metric three, for example faster handoff to engineering']
];
