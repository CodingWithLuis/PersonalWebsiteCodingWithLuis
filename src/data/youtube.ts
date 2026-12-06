import type { Locale } from '@/i18n/types'
import type { YoutubeChannel } from '@/types/youtube'

export const youtubeChannel: Record<Locale, YoutubeChannel> = {
  es: {
    name: 'Code with Luis',
    handle: '@codewithluis',
    totalVideos: 300,
    url: 'https://youtube.com/@codewithluis',
    description:
      'Un canal para aprender desarrollo web enfocado en Laravel en español sin ruido. Cursos completos, proyectos reales y consejos de carrera con un enfoque claro, cercano y práctico.',
    topics: [
      'Laravel',
      'Bases de Datos',
      'Optimización de código',
      'Tutoriales',
      'Buenas prácticas',
    ],
  },
  en: {
    name: 'Code with Luis',
    handle: '@codewithluis',
    totalVideos: 300,
    url: 'https://youtube.com/@codewithluis',
    description:
      'A channel to learn web development focused on Laravel in Spanish without the noise. Complete courses, real projects and career advice with a clear, approachable and practical focus.',
    topics: ['Laravel', 'Databases', 'Code optimization', 'Tutorials', 'Best practices'],
  },
}
