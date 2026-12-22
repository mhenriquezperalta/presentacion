// Contenido del CV. Fuente de verdad: docs/Curriculum_Vitae_Manuel_Henriquez_v2.docx
// (la página es más reciente: incluye el cargo en la Dirección de Bienestar desde oct 2026).
// No agregues datos de las referencias laborales (terceros).

export const site = {
  url: 'https://mhenriquezperalta.github.io/presentacion/',
  title: 'Manuel Henríquez — Ingeniero en Informática',
  description:
    'Manuel Alejandro Henríquez Peralta, Ingeniero en Informática. Desarrollo de software backend y full stack, APIs REST y bases de datos para plataformas institucionales.',
  ogDescription:
    'Desarrollo de software backend y full stack, APIs REST y bases de datos. Presentación y currículum.',
  pdf: 'assets/docs/Curriculum_Vitae_Manuel_Henriquez.pdf',
};

export const person = {
  name: 'Manuel Alejandro Henríquez Peralta',
  shortName: 'Manuel Henríquez',
  kicker: 'Ingeniero en Informática · Chile',
  pitch: 'Desarrollo backend que mantiene en marcha plataformas institucionales.',
  role: 'Analista Informático',
  workplace: 'Dirección de Bienestar de Carabineros de Chile',
  focus: 'Backend · Full stack · APIs REST · SQL',
  lead:
    'Más de 6 años desarrollando, manteniendo e integrando sistemas de software y plataformas institucionales: aplicaciones web, APIs REST y bases de datos, con amplia experiencia en el sector salud.',
  email: 'mhenriquezperalta@gmail.com',
  linkedinLabel: 'linkedin.com/in/mhenriquezp',
};

export const facts = [
  { label: 'Título', value: 'Ingeniero en Informática' },
  { label: 'Actualmente', value: 'Analista Informático · Dirección de Bienestar de Carabineros' },
  { label: 'Experiencia', value: '+6 años' },
  { label: 'Especialidad', value: 'Backend · APIs REST' },
];

export const stats = [
  { value: '+6', label: 'años desarrollando software' },
  { value: '+5', label: 'años en el sector salud' },
  { value: '4', label: 'cursos de especialización desde 2024' },
];

// "Qué aporto a tu equipo": resumen del perfil y de las funciones, sin datos nuevos.
export const valueProps = [
  {
    title: 'Backend e integración',
    icon: 'M9 3v5M15 3v5M6 8h12v4a6 6 0 0 1-12 0zM12 18v3',
    points: [
      'Aplicaciones web backend y full stack con PHP, Laravel, CodeIgniter y .NET.',
      'Servicios web y APIs REST/SOAP para la interoperabilidad entre sistemas.',
    ],
  },
  {
    title: 'Datos confiables',
    icon: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
    points: [
      'Diseño y optimización de consultas en SQL Server, PostgreSQL y MySQL.',
      'Módulos de informes, análisis e integración de datos.',
    ],
  },
  {
    title: 'Proyecto de punta a punta',
    icon: 'M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h6',
    points: [
      'Levantamiento de requerimientos, documentación técnica y contraparte técnica con proveedores.',
      'Pruebas funcionales y de integración, soporte de servidores Linux y Windows.',
    ],
  },
];

export const profile = [
  'Ingeniero en Informática con experiencia en desarrollo, mantenimiento y evolución de sistemas de software, principalmente en entornos web y plataformas institucionales. Trabajo en backend y full stack con PHP, Laravel, CodeIgniter, JavaScript, jQuery, C# y .NET, además del diseño, desarrollo e integración de APIs REST y servicios web.',
  'He participado en soluciones informáticas para entornos hospitalarios: sistemas de telemedicina, reserva de horas, gestión de procesos clínicos y administrativos, e integración de sistemas y plataformas institucionales.',
  'Tengo experiencia con bases de datos relacionales, levantamiento de requerimientos, resolución de problemas y mejora continua de sistemas. Me caracterizo por mi capacidad analítica, aprendizaje continuo, orientación a resultados y por trabajar tanto de forma autónoma como en equipos multidisciplinarios.',
];

export const experience = [
  {
    when: 'Oct 2026 – Actualidad',
    current: true,
    role: 'Analista Informático',
    org: 'Dirección de Bienestar de Carabineros de Chile',
    highlights: [
      'Diseño, desarrollo y mantenimiento de aplicaciones web backend y full stack para plataformas institucionales.',
      'Integración de servicios web y APIs REST/SOAP para la interoperabilidad de sistemas.',
      'Contraparte técnica en iniciativas tecnológicas y asesoría a la dirección en TI y transformación digital.',
      'Administración de servidores Linux y Windows, seguridad informática y gestión de accesos.',
    ],
    tasks: [
      'Levantamiento, análisis y documentación de requerimientos funcionales y técnicos.',
      'Diseño, desarrollo y mantenimiento de aplicaciones web backend y full stack para plataformas institucionales.',
      'Diseño, desarrollo e integración de servicios web y APIs REST/SOAP para la interoperabilidad de sistemas.',
      'Diseño, optimización y administración de consultas y procesos en bases de datos relacionales, garantizando su integridad y disponibilidad.',
      'Desarrollo e implementación de módulos para generación de informes, análisis e integración de datos.',
      'Ejecución de pruebas funcionales y de integración para asegurar la calidad, continuidad y seguridad del software.',
      'Administración y soporte de servidores Linux y Windows, velando por la continuidad operativa y respaldos.',
      'Aplicación de prácticas de seguridad informática, gestión de accesos y resguardo de la información.',
      'Gestión, procesamiento y resguardo de documentación digital e institucional.',
      'Diagnóstico y resolución de problemas técnicos, asegurando el correcto funcionamiento de los sistemas.',
      'Coordinación de requerimientos de integración técnica con equipos internos, entidades externas y proveedores.',
      'Participación como contraparte técnica en iniciativas tecnológicas, supervisando el cumplimiento de requerimientos.',
      'Elaboración y mantenimiento de documentación técnica, manuales y reportes de gestión de soluciones informáticas.',
      'Asesoría técnica a la dirección en proyectos de TI, transformación digital y optimización de procesos.',
    ],
  },
  {
    when: 'Sep 2021 – Oct 2026',
    role: 'Desarrollador Web / Ingeniero en Informática',
    org: 'Hospital de Carabineros',
    duration: '5 años',
    highlights: [
      'Soluciones para telemedicina, reserva de horas, gestión hospitalaria y otros procesos institucionales.',
      'Backend y full stack con PHP, Laravel, CodeIgniter, JavaScript y jQuery; funcionalidades en .NET (C# y VB.NET).',
      'Gestión de proyectos: requerimientos, definición de soluciones, seguimiento y coordinación de equipos.',
      'Mejoras de eficiencia, mantenibilidad y continuidad operativa; resolución de incidentes.',
    ],
    tasks: [
      'Desarrollo, mantenimiento y evolución de sistemas web institucionales para la gestión de procesos hospitalarios.',
      'Diseño, desarrollo e integración de servicios web y APIs REST para la interoperabilidad entre sistemas.',
      'Soluciones backend y full stack con PHP, Laravel, CodeIgniter, JavaScript y jQuery; aplicaciones y funcionalidades en .NET (C# y Visual Basic .NET).',
      'Diseño y optimización de consultas y procesos sobre bases de datos relacionales.',
      'Soluciones para telemedicina, reserva de horas, gestión hospitalaria y otros procesos institucionales.',
      'Gestión de proyectos: levantamiento y análisis de requerimientos, definición de soluciones, seguimiento de avances y coordinación con los equipos.',
      'Documentación técnica y funcional de sistemas y proyectos: especificaciones, definiciones funcionales y antecedentes para su continuidad.',
      'Mejoras orientadas a la eficiencia, mantenibilidad y continuidad operativa; diagnóstico y resolución de incidentes.',
      'Reuniones técnicas y coordinación con equipos multidisciplinarios.',
    ],
  },
  {
    when: 'Feb 2020 – Sep 2020',
    role: 'Analista Programador',
    org: 'Indexar',
    highlights: [
      'Desarrollo y mantenimiento de aplicaciones y soluciones informáticas.',
      'Análisis y resolución de requerimientos técnicos y funcionales.',
    ],
    tasks: [
      'Desarrollo y mantenimiento de aplicaciones y soluciones informáticas.',
      'Análisis y resolución de requerimientos técnicos y funcionales.',
      'Desarrollo de funcionalidades con lenguajes de programación y bases de datos.',
      'Mantenimiento y mejora continua de sistemas existentes.',
    ],
  },
  {
    when: 'Feb 2016 – May 2016',
    schedule: 'Part-time',
    role: 'Técnico de Soporte en Electrónica',
    org: 'Vector Servicios y Asesorías SpA',
    note: 'Servicio prestado en tiendas Ripley',
    highlights: [
      'Inspección y evaluación técnica de electrodomésticos y equipos electrónicos.',
      'Verificación del estado físico de los equipos, identificando fallas, golpes, daños y desperfectos.',
      'Ejecución de pruebas funcionales para comprobar el correcto funcionamiento de las distintas características de los equipos.',
      'Elaboración de informes técnicos breves, registrando el estado general, observaciones y fallas detectadas.',
    ],
    tasks: [
      'Revisión técnica de electrodomésticos y equipos electrónicos comercializados en retail.',
      'Inspección visual para identificar daños físicos, golpes y deterioros.',
      'Pruebas de funcionamiento de las distintas funciones de los productos.',
      'Identificación y registro de fallas y anomalías técnicas.',
      'Elaboración de informes técnicos sobre las condiciones y el estado de los equipos.',
    ],
  },
];

// icon: trazos SVG (viewBox 0 0 24 24, stroke) dibujados para el sitio.
export const areas = [
  { title: 'Telemedicina', text: 'Sistemas de atención remota integrados a los procesos clínicos del hospital.', icon: 'M3 12h4l2-5 4 10 2-5h6' },
  { title: 'Reserva de horas médicas', text: 'Reserva y gestión de horas para pacientes y profesionales.', icon: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4' },
  { title: 'Gestión hospitalaria', text: 'Soluciones para procesos clínicos y administrativos institucionales.', icon: 'M4 21V5h16v16M12 8v6M9 11h6M9 21v-3h6v3' },
  { title: 'Integración de sistemas', text: 'APIs REST y web services para la comunicación entre plataformas institucionales.', icon: 'M9 3v5M15 3v5M6 8h12v4a6 6 0 0 1-12 0zM12 18v3' },
  { title: 'Abastecimiento e inventario', text: 'Sistemas de control de abastecimiento e inventario.', icon: 'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10' },
  { title: 'Documentación y requerimientos', text: 'Levantamiento de requerimientos, especificaciones y documentación técnica y funcional.', icon: 'M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h6' },
];

export const skills = [
  { title: 'Lenguajes y frameworks', items: ['PHP', 'Laravel', 'CodeIgniter 3', 'JavaScript', 'jQuery', 'C#', 'Visual Basic .NET', 'Python'] },
  { title: 'Bases de datos', items: ['Microsoft SQL Server', 'MySQL', 'PostgreSQL', 'SQL', 'Diseño y optimización de consultas'] },
  { title: 'Desarrollo e integración', items: ['Aplicaciones web', 'Backend', 'Full Stack', 'APIs REST', 'Web Services', 'Integración entre sistemas'] },
  { title: 'Herramientas', items: ['Git', 'GitLab', 'Docker', 'Bootstrap', 'AdminLTE', 'Postman', 'Linux'] },
];

export const softSkills = [
  'Análisis y resolución de problemas',
  'Capacidad analítica y pensamiento lógico',
  'Diseño y desarrollo de soluciones de software',
  'Aprendizaje continuo e investigación',
  'Planificación y organización',
  'Orientación a resultados',
  'Trabajo en equipos multidisciplinarios',
  'Mejora continua',
];

export const education = {
  when: '2015 – 2020 · Titulado',
  degree: 'Ingeniería en Informática',
  school: 'Instituto Profesional Duoc UC · Sede San Bernardo',
};

export const courses = [
  { year: '2026', name: 'Docker: Gestión de Contenedores', org: 'Universidad de Chile' },
  { year: '2025', name: 'Gestión en Ciberseguridad', org: 'Duoc UC' },
  { year: '2025', name: 'Python para el manejo de datos: nivel intermedio', org: 'Pontificia Universidad Católica de Chile · TELEDUC' },
  { year: '2024', name: 'Herramientas de Programación en Python para Procesamiento de Datos', org: 'Pontificia Universidad Católica de Chile · TELEDUC' },
];

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mhenriquezp/' },
  { label: 'GitHub', href: 'https://github.com/mhenriquezperalta' },
  { label: 'GitLab', href: 'https://gitlab.com/mhenriquezperalta' },
];

// La última entrada (contacto) se muestra como botón en la cabecera.
export const nav = [
  { id: 'aporte', label: 'Qué aporto' },
  { id: 'trayectoria', label: 'Trayectoria' },
  { id: 'stack', label: 'Stack' },
  { id: 'formacion', label: 'Formación' },
  { id: 'contacto', label: 'Contactar' },
];

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: person.name,
  url: site.url,
  jobTitle: 'Ingeniero en Informática',
  email: `mailto:${person.email}`,
  worksFor: { '@type': 'Organization', name: 'Dirección de Bienestar de Carabineros de Chile' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Instituto Profesional Duoc UC' },
  address: { '@type': 'PostalAddress', addressCountry: 'CL' },
  sameAs: socials.map((s) => s.href),
  knowsAbout: ['PHP', 'Laravel', 'CodeIgniter', 'JavaScript', 'C#', '.NET', 'APIs REST', 'SQL Server', 'PostgreSQL', 'MySQL', 'Docker'],
};

// Textos de la interfaz (botones, títulos de sección, etiquetas accesibles).
// La versión en inglés está en cv.en.js con la misma forma.
export const ui = {
  lang: 'es',
  ogLocale: 'es_CL',
  skip: 'Saltar al contenido',
  loading: 'Cargando…',
  navLabel: 'Secciones',
  openMenu: 'Abrir menú',
  closeMenu: 'Cerrar menú',
  theme: { toLight: 'Cambiar a tema claro', toDark: 'Cambiar a tema oscuro', light: 'Tema claro', dark: 'Tema oscuro' },
  backToTop: 'Volver arriba',
  // Botón de idioma: lleva a la otra versión (el texto va en el idioma de destino).
  switchLang: { label: 'EN', hrefLang: 'en', aria: 'View this page in English', title: 'English' },
  cv: {
    title: 'Currículum Vitae',
    download: 'Descargar',
    openTab: 'Abrir en pestaña',
    close: 'Cerrar',
    frameTitle: 'Currículum Vitae de Manuel Henríquez (PDF)',
  },
  hero: {
    cta: 'Conversemos sobre tu equipo',
    viewCv: 'Ver CV (PDF)',
    card: 'Ficha rápida',
    experience: 'Experiencia',
    health: 'Sector salud',
    years: 'años',
    today: 'Hoy',
    focus: 'Especialidad',
  },
  value: { eyebrow: 'Qué aporto a tu equipo', title: 'Del requerimiento al sistema en producción, y su mantención después.' },
  career: {
    eyebrow: 'Trayectoria',
    title: 'Experiencia profesional',
    fullCv: 'Ver el detalle completo en el CV →',
    current: 'Cargo actual',
    moreTasks: 'Ver las {n} funciones del cargo',
    areas: 'Áreas en las que he construido soluciones',
  },
  stack: { eyebrow: 'Stack', title: 'Tecnologías con las que trabajo', how: 'Cómo trabajo' },
  education: {
    eyebrow: 'Formación',
    title: 'Formación académica',
    courses: 'Especialización reciente',
    references: 'Referencias laborales disponibles a solicitud.',
  },
  contact: {
    eyebrow: 'Contacto',
    title: '¿Necesitas a alguien que sostenga y haga crecer tus sistemas?',
    text: 'Escríbeme y conversemos sobre el cargo, el equipo y los desafíos técnicos.',
    email: 'Escribir un correo',
    mailSubject: 'Contacto desde tu sitio',
    viewCv: 'Ver CV (PDF)',
  },
};
