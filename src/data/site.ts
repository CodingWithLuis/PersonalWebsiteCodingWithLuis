import type { SocialLink } from '@/types/youtube'

export interface NavLink {
  label: string
  to: string
}

export const profile = {
  name: 'Luis Zelaya',
  initials: 'LZ',
  url: 'https://luis.dev',
  availability: 'Disponible',
  location: 'El Salvador',
  role: 'Desarrollador Fullstack & Creador de Contenido',
  tagline:
    'Construyo sistemas robustos, accesibles y con personalidad, y enseño en YouTube lo que aprendo en el camino.',
  bio: 'Soy desarrollador fullstack con más de 6 años creando soluciones web con Laravel, Livewire, Bootstrap, Tailwind CSS entre otras. Me apasiona el detalle, el rendimiento y la accesibilidad. En mi canal de YouTube comparto cursos y tutoriales en español para que más personas puedan aprender a programar sin sentirse abrumadas.',
  email: 'luis.zelaya.freelance@gmail.com',
  yearsOfExperience: 6,
  projectsDelivered: 10,
  videosCreated: 300,
}

export const navigation: NavLink[] = [
  { label: 'Sobre mí', to: '#sobre-mi' },
  { label: 'Docencia', to: '#docencia' },
  { label: 'Habilidades', to: '#habilidades' },
  { label: 'Proyectos', to: '#proyectos' },
  { label: 'YouTube', to: '#youtube' },
  { label: 'Cursos', to: '#cursos' },
  { label: 'Contacto', to: '#contacto' },
]

export const socials: SocialLink[] = [
  { label: 'GitHub', url: 'https://github.com/CodingWithLuis', icon: 'github' },
  { label: 'YouTube', url: 'https://www.youtube.com/@codewithluis', icon: 'youtube' },
  { label: 'Correo', url: 'mailto:luis.zelaya.freelance@gmail.com', icon: 'mail' },
]
