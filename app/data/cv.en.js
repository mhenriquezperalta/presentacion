// Traducción al inglés de cv.js (página /en/). Misma forma y mismo orden que cv.js:
// si cambias un texto allá, cambia aquí su traducción. Lo que no se traduce (íconos,
// correo, redes, años) se toma de cv.js. Los nombres de instituciones quedan en español.
import * as es from './cv';

export const site = {
  ...es.site,
  url: `${es.site.url}en/`,
  title: 'Manuel Henríquez — Computer Engineer',
  description:
    'Manuel Alejandro Henríquez Peralta, Computer Engineer. Backend and full-stack software development, REST APIs and databases for institutional platforms.',
  ogDescription: 'Backend and full-stack software development, REST APIs and databases. Introduction and résumé.',
};

export const person = {
  ...es.person,
  kicker: 'Computer Engineer · Chile',
  pitch: 'Backend development that keeps institutional platforms running.',
  role: 'IT Analyst',
  focus: 'Backend · Full stack · REST APIs · SQL',
  lead:
    'More than 6 years developing, maintaining and integrating software systems and institutional platforms: web applications, REST APIs and databases, with extensive experience in the healthcare sector.',
};

export const stats = [
  { value: '+6', label: 'years developing software' },
  { value: '+5', label: 'years in the healthcare sector' },
  { value: '4', label: 'specialization courses since 2024' },
];

const valueText = [
  {
    title: 'Backend and integration',
    points: [
      'Backend and full-stack web applications with PHP, Laravel, CodeIgniter and .NET.',
      'Web services and REST/SOAP APIs for interoperability between systems.',
    ],
  },
  {
    title: 'Reliable data',
    points: [
      'Design and optimization of queries in SQL Server, PostgreSQL and MySQL.',
      'Reporting, analysis and data integration modules.',
    ],
  },
  {
    title: 'End-to-end projects',
    points: [
      'Requirements gathering, technical documentation and acting as technical counterpart with vendors.',
      'Functional and integration testing, Linux and Windows server support.',
    ],
  },
];
export const valueProps = es.valueProps.map((v, i) => ({ ...v, ...valueText[i] }));

export const profile = [
  'Computer Engineer with experience in the development, maintenance and evolution of software systems, mainly in web environments and institutional platforms. I work in backend and full stack with PHP, Laravel, CodeIgniter, JavaScript, jQuery, C# and .NET, as well as in the design, development and integration of REST APIs and web services.',
  'I have taken part in IT solutions for hospital environments: telemedicine systems, appointment booking, management of clinical and administrative processes, and integration of institutional systems and platforms.',
  'I have experience with relational databases, requirements gathering, problem solving and continuous improvement of systems. I stand out for my analytical skills, continuous learning and results orientation, and for working both independently and in multidisciplinary teams.',
];

export const experience = [
  {
    ...es.experience[0],
    when: 'Oct 2026 – Present',
    role: 'IT Analyst',
    highlights: [
      'Design, development and maintenance of backend and full-stack web applications for institutional platforms.',
      'Integration of web services and REST/SOAP APIs for system interoperability.',
      'Technical counterpart in technology initiatives and advisor to management on IT and digital transformation.',
      'Administration of Linux and Windows servers, information security and access management.',
    ],
    tasks: [
      'Gathering, analysis and documentation of functional and technical requirements.',
      'Design, development and maintenance of backend and full-stack web applications for institutional platforms.',
      'Design, development and integration of web services and REST/SOAP APIs for system interoperability.',
      'Design, optimization and administration of queries and processes in relational databases, ensuring their integrity and availability.',
      'Development and implementation of modules for reporting, analysis and data integration.',
      'Functional and integration testing to ensure the quality, continuity and security of the software.',
      'Administration and support of Linux and Windows servers, ensuring operational continuity and backups.',
      'Application of information security practices, access management and protection of information.',
      'Management, processing and safekeeping of digital and institutional documentation.',
      'Diagnosis and resolution of technical problems, ensuring the proper operation of systems.',
      'Coordination of technical integration requirements with internal teams, external entities and vendors.',
      'Technical counterpart in technology initiatives, overseeing compliance with requirements.',
      'Preparation and maintenance of technical documentation, manuals and management reports for IT solutions.',
      'Technical advice to management on IT projects, digital transformation and process optimization.',
    ],
  },
  {
    ...es.experience[1],
    when: 'Sep 2021 – Oct 2026',
    role: 'Web Developer / Computer Engineer',
    duration: '5 years',
    highlights: [
      'Solutions for telemedicine, appointment booking, hospital management and other institutional processes.',
      'Backend and full stack with PHP, Laravel, CodeIgniter, JavaScript and jQuery; features in .NET (C# and VB.NET).',
      'Project management: requirements, solution design, follow-up and team coordination.',
      'Improvements in efficiency, maintainability and operational continuity; incident resolution.',
    ],
    tasks: [
      'Development, maintenance and evolution of institutional web systems for managing hospital processes.',
      'Design, development and integration of web services and REST APIs for interoperability between systems.',
      'Backend and full-stack solutions with PHP, Laravel, CodeIgniter, JavaScript and jQuery; applications and features in .NET (C# and Visual Basic .NET).',
      'Design and optimization of queries and processes on relational databases.',
      'Solutions for telemedicine, appointment booking, hospital management and other institutional processes.',
      'Project management: requirements gathering and analysis, solution definition, progress tracking and coordination with teams.',
      'Technical and functional documentation of systems and projects: specifications, functional definitions and background for their continuity.',
      'Improvements aimed at efficiency, maintainability and operational continuity; diagnosis and resolution of incidents.',
      'Technical meetings and coordination with multidisciplinary teams.',
    ],
  },
  {
    ...es.experience[2],
    when: 'Feb 2020 – Sep 2020',
    role: 'Programmer Analyst',
    highlights: [
      'Development and maintenance of applications and IT solutions.',
      'Analysis and resolution of technical and functional requirements.',
    ],
    tasks: [
      'Development and maintenance of applications and IT solutions.',
      'Analysis and resolution of technical and functional requirements.',
      'Development of features using programming languages and databases.',
      'Maintenance and continuous improvement of existing systems.',
    ],
  },
  {
    ...es.experience[3],
    when: 'Feb 2016 – May 2016',
    role: 'Electronics Support Technician',
    note: 'Service provided at Ripley stores',
    highlights: [
      'Technical inspection and assessment of home appliances and electronic equipment.',
      'Verification of the physical condition of the equipment, identifying faults, dents, damage and defects.',
      'Functional testing to check that the different features of the equipment work correctly.',
      'Preparation of brief technical reports recording the general condition, observations and detected faults.',
    ],
    tasks: [
      'Technical review of home appliances and electronic equipment sold in retail.',
      'Visual inspection to identify physical damage, dents and wear.',
      'Testing of the different functions of the products.',
      'Identification and recording of technical faults and anomalies.',
      'Preparation of technical reports on the condition and state of the equipment.',
    ],
  },
];

const areaText = [
  { title: 'Telemedicine', text: 'Remote care systems integrated into the hospital’s clinical processes.' },
  { title: 'Medical appointment booking', text: 'Booking and management of appointments for patients and professionals.' },
  { title: 'Hospital management', text: 'Solutions for institutional clinical and administrative processes.' },
  { title: 'Systems integration', text: 'REST APIs and web services for communication between institutional platforms.' },
  { title: 'Procurement and inventory', text: 'Procurement and inventory control systems.' },
  { title: 'Documentation and requirements', text: 'Requirements gathering, specifications and technical and functional documentation.' },
];
export const areas = es.areas.map((a, i) => ({ ...a, ...areaText[i] }));

export const skills = [
  { title: 'Languages and frameworks', items: es.skills[0].items },
  { title: 'Databases', items: ['Microsoft SQL Server', 'MySQL', 'PostgreSQL', 'SQL', 'Query design and optimization'] },
  { title: 'Development and integration', items: ['Web applications', 'Backend', 'Full Stack', 'REST APIs', 'Web Services', 'Systems integration'] },
  { title: 'Tools', items: es.skills[3].items },
];

export const softSkills = [
  'Problem analysis and solving',
  'Analytical skills and logical thinking',
  'Software solution design and development',
  'Continuous learning and research',
  'Planning and organization',
  'Results orientation',
  'Teamwork in multidisciplinary teams',
  'Continuous improvement',
];

export const education = {
  when: '2015 – 2020 · Graduated',
  degree: 'Computer Engineering',
  school: 'Instituto Profesional Duoc UC · San Bernardo campus',
};

const courseNames = [
  'Docker: Container Management',
  'Cybersecurity Management',
  'Python for Data Handling: Intermediate Level',
  'Python Programming Tools for Data Processing',
];
export const courses = es.courses.map((c, i) => ({ ...c, name: courseNames[i] }));

export const socials = es.socials;

const navLabels = ['What I bring', 'Career', 'Stack', 'Education', 'Contact'];
export const nav = es.nav.map((n, i) => ({ ...n, label: navLabels[i] }));

export const personJsonLd = {
  ...es.personJsonLd,
  url: site.url,
  jobTitle: 'Computer Engineer',
  knowsAbout: es.personJsonLd.knowsAbout.map((k) => (k === 'APIs REST' ? 'REST APIs' : k)),
};

export const ui = {
  lang: 'en',
  ogLocale: 'en_US',
  skip: 'Skip to content',
  loading: 'Loading…',
  navLabel: 'Sections',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  theme: { toLight: 'Switch to light theme', toDark: 'Switch to dark theme', light: 'Light theme', dark: 'Dark theme' },
  backToTop: 'Back to top',
  switchLang: { label: 'ES', hrefLang: 'es', aria: 'Ver esta página en español', title: 'Español' },
  // El PDF del CV solo existe en español; se avisa en los textos.
  cv: {
    title: 'Curriculum Vitae (Spanish)',
    download: 'Download',
    openTab: 'Open in new tab',
    close: 'Close',
    frameTitle: 'Curriculum Vitae of Manuel Henríquez (PDF, in Spanish)',
  },
  hero: {
    cta: 'Let’s talk about your team',
    viewCv: 'View CV (PDF, Spanish)',
    card: 'Quick profile',
    experience: 'Experience',
    health: 'Healthcare sector',
    years: 'years',
    today: 'Currently',
    focus: 'Specialty',
  },
  value: { eyebrow: 'What I bring to your team', title: 'From the requirement to the system in production, and its maintenance afterwards.' },
  career: {
    eyebrow: 'Career',
    title: 'Professional experience',
    fullCv: 'See the full detail in the CV (Spanish) →',
    current: 'Current role',
    moreTasks: 'See all {n} responsibilities of the role',
    areas: 'Areas where I have built solutions',
  },
  stack: { eyebrow: 'Stack', title: 'Technologies I work with', how: 'How I work' },
  education: {
    eyebrow: 'Education',
    title: 'Academic background',
    courses: 'Recent specialization',
    references: 'Work references available upon request.',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Need someone to keep your systems running and help them grow?',
    text: 'Write to me and let’s talk about the role, the team and the technical challenges.',
    email: 'Send an email',
    mailSubject: 'Contact from your website',
    viewCv: 'View CV (PDF, Spanish)',
  },
};
