import type { Locale } from '@/i18n/types'

const es = {
  app: {
    skipToContent: 'Saltar al contenido',
  },
  nav: {
    ariaLabel: 'Secciones del portafolio',
    subscribe: 'Suscríbete',
    subscribeChannel: 'Suscríbete al canal',
    themeToLight: 'Activar tema claro',
    themeToDark: 'Activar tema oscuro',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    languageLabel: 'Cambiar idioma',
    switchToEnglish: 'Cambiar a inglés',
    switchToSpanish: 'Cambiar a español',
    languageShortEn: 'EN',
    languageShortEs: 'ES',
  },
  footer: {
    sections: 'Secciones',
    findMe: 'Encuéntrame',
    rights: 'Todos los derechos reservados.',
    builtWith: 'Hecho con Vue 3, TypeScript y Tailwind CSS.',
  },
  hero: {
    greeting: 'Hola, soy',
    headline: 'Construyo sistemas web con propósito.',
    projectsCta: 'Ver proyectos',
    coursesCta: 'Explorar cursos',
    follow: 'Sígueme',
    available: 'Disponible',
    stats: {
      experience: 'años de experiencia',
      projects: 'proyectos entregados',
      videos: 'vídeos en YouTube',
    },
    videosSuffix: 'vídeos',
  },
  about: {
    eyebrow: 'Sobre mí',
    title: 'Experiencia creando productos y enseñando',
    summary: 'En resumen',
    focusLabel: 'Enfoque',
    focusValue: 'Fullstack Developer y docencia',
    availabilityLabel: 'Disponibilidad',
    availabilityValue: 'Proyectos y colaboraciones',
    contributions: 'Lo que aporto',
    strengths: [
      'Desarrollo con arquitectura robusta y buenas prácticas en Laravel.',
      'Experiencia como líder de proyectos y toma de decisiones responsables.',
      'Comunicación clara con equipos de producto y diseño.',
      'Contenido educativo que convierte conceptos complejos en pasos simples.',
    ],
    talkCta: 'Hablemos de tu proyecto',
    teachingCta: 'Ver experiencia docente',
    career: 'Trayectoria profesional',
    current: 'Actual',
  },
  teaching: {
    eyebrow: 'Docencia',
    title: 'Enseñar programación en la universidad',
    description:
      'Compartí el aula universitaria enseñando las bases de la programación y acompañando a estudiantes en sus primeros proyectos técnicos.',
    badge: 'Docencia universitaria',
    coursesHeading: 'Materias impartidas',
    highlightsHeading: 'Lo que aporté en el aula',
    ctaTitle: '¿Buscas una charla o taller?',
    ctaDescription:
      'Puedo preparar sesiones prácticas de programación, bases de datos o introducción al desarrollo web.',
    ctaButton: 'Hablemos',
  },
  skills: {
    eyebrow: 'Habilidades',
    title: 'Tecnologías y fortalezas que uso a diario',
    description:
      'Las herramientas y fortalezas con las que trabajo cada día. Filtra por área para ver el stack completo de un vistazo.',
    filterLabel: 'Filtrar habilidades por categoría',
    countOne: 'habilidad',
    countMany: 'habilidades',
    categories: {
      all: 'Todas',
      frontend: 'Frontend',
      backend: 'Backend',
      tools: 'Herramientas',
      soft: 'Habilidades blandas',
      database: 'Bases de Datos',
    },
  },
  projects: {
    eyebrow: 'Proyectos',
    title: 'Proyectos en lo que he trabajado',
    description:
      'Una selección de proyectos donde participé que abarcan desde mejoras al código existente, creación y diseño de sistemas a medida desde cero para clientes así como algunos proyectos realizados con estudiantes para su aprendizaje',
    featured: 'Proyecto destacado',
    demo: 'Ver demo',
    moreInfo: 'Ver más información',
    code: 'Código',
  },
  youtube: {
    eyebrow: 'YouTube',
    title: 'Code with Luis, mi canal en español',
    verified: 'Canal verificado',
    subscribe: 'Suscribirme al canal',
    allVideos: 'Ver todos los videos',
  },
  courses: {
    eyebrow: 'Cursos',
    title: 'Cursos de YouTube y Gumroad',
    description:
      'Series completas y en español. Cada curso está pensado para que avances a tu ritmo, desde los fundamentos hasta temas avanzados.',
    view: 'Ver curso',
    levels: {
      beginner: 'Principiante',
      intermediate: 'Intermedio',
      advanced: 'Avanzado',
    },
  },
  contact: {
    eyebrow: 'Contacto',
    title: '¿Trabajamos juntos?',
    description:
      '¿Tienes un proyecto, una colaboración o una idea para el canal? Escríbeme y te respondo lo antes posible.',
    emailHeading: 'La forma más rápida es un correo',
    emailCta: 'Enviar un correo',
    workCta: 'Ver mi trabajo',
    findMeHeading: 'También estoy en',
  },
  notFound: {
    title: 'Página no encontrada',
    description:
      'La página que buscas no existe o cambió de lugar. Vuelve al inicio para seguir explorando.',
    back: 'Volver al inicio',
  },
  seo: {
    homeTitle: 'Portafolio y cursos',
    homeDescription:
      'Portafolio de Luis: desarrollador fullstack, creador de contenido y cursos de programación en YouTube.',
    notFoundTitle: 'Página no encontrada',
    notFoundDescription: 'La página que buscas no existe o cambió de lugar.',
    cryptoTitle: 'Sistema de gestión de personal y criptomonedas',
    cryptoDescription:
      'Detalles del sistema de gestión de personal y criptomonedas: módulos de empleados, clientes, compras, órdenes de Bitcoin e historial, con capturas del proyecto.',
    certificatesTitle: 'Sistema para control de certificados',
    certificatesDescription:
      'Detalles del sistema para control de certificados de un cliente en Colombia: capacitaciones, certificados, estudiantes e instructores, con capturas del proyecto.',
    healthDirectoryTitle: 'Sistema de directorio de proveedores de salud',
    healthDirectoryDescription:
      'Detalles del sistema de directorio de proveedores de salud de un cliente en Estados Unidos: contactos, instalaciones, redes de proveedores y ubicaciones, con capturas del proyecto.',
  },
}

export type Messages = typeof es

const en: Messages = {
  app: {
    skipToContent: 'Skip to content',
  },
  nav: {
    ariaLabel: 'Portfolio sections',
    subscribe: 'Subscribe',
    subscribeChannel: 'Subscribe to the channel',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    languageLabel: 'Change language',
    switchToEnglish: 'Switch to English',
    switchToSpanish: 'Switch to Spanish',
    languageShortEn: 'EN',
    languageShortEs: 'ES',
  },
  footer: {
    sections: 'Sections',
    findMe: 'Find me',
    rights: 'All rights reserved.',
    builtWith: 'Built with Vue 3, TypeScript and Tailwind CSS.',
  },
  hero: {
    greeting: "Hi, I'm",
    headline: 'I build  web systems with purpose.',
    projectsCta: 'View projects',
    coursesCta: 'Explore courses',
    follow: 'Follow me',
    available: 'Available',
    stats: {
      experience: 'years of experience',
      projects: 'projects delivered',
      videos: 'videos on YouTube',
    },
    videosSuffix: 'videos',
  },
  about: {
    eyebrow: 'About me',
    title: 'Experience building products and teaching',
    summary: 'At a glance',
    focusLabel: 'Focus',
    focusValue: 'Fullstack developer and teaching',
    availabilityLabel: 'Availability',
    availabilityValue: 'Projects and collaborations',
    contributions: 'What I bring',
    strengths: [
      'Development with robust architecture and best practices in Laravel.',
      'Experience leading projects and making responsible decisions.',
      'Clear communication with product and design teams.',
      'Educational content that turns complex concepts into simple steps.',
    ],
    talkCta: 'Talk about your project',
    teachingCta: 'See teaching experience',
    career: 'Professional journey',
    current: 'Current',
  },
  teaching: {
    eyebrow: 'Teaching',
    title: 'Teaching programming at the university',
    description:
      'I shared the university classroom teaching programming fundamentals and guiding students through their first technical projects.',
    badge: 'University teaching',
    coursesHeading: 'Courses taught',
    highlightsHeading: 'What I brought to the classroom',
    ctaTitle: 'Looking for a talk or workshop?',
    ctaDescription:
      'I can prepare hands-on sessions on programming, databases or introduction to web development.',
    ctaButton: "Let's talk",
  },
  skills: {
    eyebrow: 'Skills',
    title: 'Technologies and strengths I use every day',
    description:
      'The tools and strengths I work with every day. Filter by area to see the full stack at a glance.',
    filterLabel: 'Filter skills by category',
    countOne: 'skill',
    countMany: 'skills',
    categories: {
      all: 'All',
      frontend: 'Frontend',
      backend: 'Backend',
      tools: 'Tools',
      soft: 'Soft skills',
      database: 'Databases',
    },
  },
  projects: {
    eyebrow: 'Projects',
    title: 'Projects I have worked on',
    description:
      'A selection of projects I took part in, from improving existing code to designing and building custom systems from scratch for clients, as well as some projects built with students for their learning.',
    featured: 'Featured project',
    demo: 'View demo',
    moreInfo: 'More Info',
    code: 'Code',
  },
  youtube: {
    eyebrow: 'YouTube',
    title: 'Code with Luis, my Spanish-language channel',
    verified: 'Verified channel',
    subscribe: 'Subscribe to the channel',
    allVideos: 'Watch all videos',
  },
  courses: {
    eyebrow: 'Courses',
    title: 'YouTube and Gumroad courses',
    description:
      'Complete series in Spanish. Each course is designed so you can move at your own pace, from the fundamentals to advanced topics.',
    view: 'View course',
    levels: {
      beginner: 'Beginner',
      intermediate: 'Intermediate',
      advanced: 'Advanced',
    },
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's work together",
    description:
      'Do you have a project, a collaboration or an idea for the channel? Write to me and I will reply as soon as possible.',
    emailHeading: 'The fastest way is an email',
    emailCta: 'Send an email',
    workCta: 'See my work',
    findMeHeading: 'You can also find me on',
  },
  notFound: {
    title: 'Page not found',
    description:
      'The page you are looking for does not exist or has moved. Go back home to keep exploring.',
    back: 'Back to home',
  },
  seo: {
    homeTitle: 'Portfolio and courses',
    homeDescription:
      'Luis portfolio: fullstack developer, content creator and programming courses on YouTube.',
    notFoundTitle: 'Page not found',
    notFoundDescription: 'The page you are looking for does not exist or has moved.',
    cryptoTitle: 'Staff and cryptocurrency management system',
    cryptoDescription:
      'Details of the staff and cryptocurrency management system: employee, client, purchase, Bitcoin order and history modules, with project screenshots.',
    certificatesTitle: 'Certificate management system',
    certificatesDescription:
      'Details of the certificate management system for a client in Colombia: training, certificates, students and instructors, with project screenshots.',
    healthDirectoryTitle: 'Healthcare provider directory system',
    healthDirectoryDescription:
      'Details of the healthcare provider directory system for a client in the United States: contacts, facilities, provider networks and locations, with project screenshots.',
  },
}

export const messages: Record<Locale, Messages> = { es, en }
