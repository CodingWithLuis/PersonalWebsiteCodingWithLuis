import type { Locale } from '@/i18n/types'
import type { SocialLink } from '@/types/youtube'

export interface NavLink {
  label: string
  to: string
}

const baseProfile = {
  name: 'Luis Zelaya',
  initials: 'LZ',
  url: 'https://codingwithluis.dev',
  email: 'luis.zelaya.freelance@gmail.com',
  yearsOfExperience: 6,
  projectsDelivered: 10,
  videosCreated: 300,
}

const profileContent: Record<
  Locale,
  {
    availability: string
    location: string
    role: string
    tagline: string
    bio: string
  }
> = {
  es: {
    availability: 'Disponible',
    location: 'El Salvador',
    role: 'Desarrollador Fullstack & Creador de Contenido',
    tagline:
      'Construyo sistemas robustos, accesibles y con personalidad, y enseño en YouTube lo que aprendo en el camino.',
    bio: 'Soy desarrollador fullstack con más de 6 años creando soluciones web con Laravel, Livewire, Bootstrap, Tailwind CSS entre otras. Me apasiona el detalle, el rendimiento y la accesibilidad. En mi canal de YouTube comparto cursos y tutoriales en español para que más personas puedan aprender a programar sin sentirse abrumadas.',
  },
  en: {
    availability: 'Available',
    location: 'El Salvador',
    role: 'Fullstack Developer & Content Creator',
    tagline:
      'I build robust, accessible systems with personality, and I teach on YouTube what I learn along the way.',
    bio: 'I am a fullstack developer with more than 6 years building web solutions with Laravel, Livewire, Bootstrap, Tailwind CSS and more. I am passionate about detail, performance and accessibility. On my YouTube channel I share courses and tutorials in Spanish so more people can learn to program without feeling overwhelmed.',
  },
}

export const profile = { ...baseProfile, ...profileContent.es }

export function getProfile(locale: Locale) {
  return { ...baseProfile, ...profileContent[locale] }
}

export type Profile = ReturnType<typeof getProfile>

const navigationContent: Record<Locale, NavLink[]> = {
  es: [
    { label: 'Sobre mí', to: '/#sobre-mi' },
    { label: 'Docencia', to: '/#docencia' },
    { label: 'Habilidades', to: '/#habilidades' },
    { label: 'Proyectos', to: '/#proyectos' },
    { label: 'YouTube', to: '/#youtube' },
    { label: 'Cursos', to: '/#cursos' },
    { label: 'Contacto', to: '/#contacto' },
  ],
  en: [
    { label: 'About me', to: '/#sobre-mi' },
    { label: 'Teaching', to: '/#docencia' },
    { label: 'Skills', to: '/#habilidades' },
    { label: 'Projects', to: '/#proyectos' },
    { label: 'YouTube', to: '/#youtube' },
    { label: 'Courses', to: '/#cursos' },
    { label: 'Contact', to: '/#contacto' },
  ],
}

export function getNavigation(locale: Locale) {
  return navigationContent[locale]
}

const socialsContent: Record<Locale, SocialLink[]> = {
  es: [
    { label: 'GitHub', url: 'https://github.com/CodingWithLuis', icon: 'github' },
    { label: 'YouTube', url: 'https://www.youtube.com/@codewithluis', icon: 'youtube' },
    { label: 'Correo', url: 'mailto:luis.zelaya.freelance@gmail.com', icon: 'mail' },
  ],
  en: [
    { label: 'GitHub', url: 'https://github.com/CodingWithLuis', icon: 'github' },
    { label: 'YouTube', url: 'https://www.youtube.com/@codewithluis', icon: 'youtube' },
    { label: 'Email', url: 'mailto:luis.zelaya.freelance@gmail.com', icon: 'mail' },
  ],
}

export function getSocials(locale: Locale) {
  return socialsContent[locale]
}
