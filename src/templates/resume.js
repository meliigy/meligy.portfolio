/* RESUME page markup. */
const rowsH = (a) =>
  a
    .map(([k, v]) => `<div class="rrow"><span class="mut">${k}</span><span>${v}</span></div>`)
    .join('');
const resumeH = (
  f
) => `<section class="page long"><h1 class="ptitle">${t('resume')}</h1><div class="lg">
<div class="lgc"><p class="lead">Product designer in Cairo with around four years of experience designing web, mobile and dashboard products. Focused on user-centered design, scalable design systems and UX audits.</p><a class="dl" href="${FILE('Mohamed_Essam_Elmeligy_Resume.pdf')}" download>Download resume (PDF)</a></div>
<div class="lgc"><div class="rblk"><h3 aria-level="2">Experience</h3>${rowsH([
  [
    'Jul 2025 – Now',
    '<b>Product Designer, design system specialist</b>, UX Labs<ul>' +
      '<li>Built and maintained scalable design systems that keep products consistent and speed up handoff to developers.</li><li>Ran UX audits and benchmark research to find usability gaps and shape design improvements.</li><li>Designed accessible, user-centered UI across digital products.</li>' +
      '</ul>'
  ],
  [
    'Jul 2024 – Jul 2025',
    '<b>UI/UX Designer</b>, SGT (Sure Global Technology)<ul>' +
      '<li>Designed responsive dashboards and mobile interfaces across multiple client projects.</li><li>Created user flows, wireframes and high-fidelity UI with developers and stakeholders.</li>' +
      '</ul>'
  ],
  [
    'Nov 2023 – Jun 2024',
    '<b>Product Designer</b>, Aqua Technology International<ul>' +
      '<li>Designed a technician mobile app for managing and tracking maintenance requests.</li><li>Designed an internal dashboard for employee management and HR operations.</li>' +
      '</ul>'
  ],
  [
    'Mar 2023 – Oct 2023',
    '<b>UI/UX Designer</b>, Nami Software Development<ul>' +
      '<li>Designed web and mobile experiences for clients across Saudi Arabia and several sectors.</li><li>Created user flows, wireframes and high-fidelity UI.</li>' +
      '</ul>'
  ],
  [
    'Oct 2022 – Mar 2023',
    '<b>Freelance UI/UX Designer</b>, Freelance<ul>' +
      '<li>Delivered end-to-end UI/UX for web and mobile projects across industries, working directly with clients and developers.</li>' +
      '</ul>'
  ]
])}</div>
<div class="rblk"><h3 aria-level="2">Skills</h3>${rowsH([
  [
    'Product design',
    'Product design, user flows, information architecture, wireframing, interactive prototyping, responsive design'
  ],
  [
    'UX and research',
    'UX research, UX audits, benchmark research, competitive analysis, usability testing'
  ],
  [
    'Design systems',
    'Atomic design, scalable design systems, component architecture, documentation'
  ],
  ['AI tools', 'Figma AI, AI-assisted design, AI prototyping, vibe coding'],
  ['Tools', 'Figma, Framer, Miro, Adobe XD, Adobe Creative Suite, Replit, Lovable, Rive'],
  ['Dev and teamwork', 'HTML, CSS, design handoff, Notion, Slack']
])}</div>
<div class="rblk"><h3 aria-level="2">Focus</h3>${rowsH([
  ['Quality', 'Accessibility, WCAG 2.1 AA'],
  ['Language', 'Bilingual Arabic and English, RTL interfaces'],
  ['Content', 'UX writing'],
  ['Build', 'Framer and Webflow']
])}</div>
<div class="rblk"><h3 aria-level="2">Certifications</h3>${rowsH([
  ['Sep 2026', 'AI For Designer, IXDF'],
  ['Jul 2026', 'How To Design for Accessibility, Udemy'],
  ['May 2024', 'Google UX Design Professional Certificate, Google'],
  ['Aug 2023', 'UI/UX Design Certification, Route IT Academy']
])}</div>
<div class="rblk"><h3 aria-level="2">Education</h3>${rowsH([['Sep 2017 – Jul 2021', 'Bachelor of Business Administration, Sadat City University']])}</div>
<div class="rblk"><h3 aria-level="2">Selected work</h3>${rowsH(PR.map((p) => [p.yr, `<a href="${U('#/work/' + p.s)}" data-go="#/work/${p.s}">${p.n}</a>`]))}</div></div></div></section>`;
