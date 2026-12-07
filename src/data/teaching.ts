import type { Locale } from '@/i18n/types'
import type { TeachingExperience } from '@/types/teaching'

export const teachingExperience: Record<Locale, TeachingExperience> = {
  es: {
    institution: 'Universidad de Oriente',
    role: 'Docente de Programación',
    location: 'El Salvador',
    description:
      'Impartí materias del área de programación en la universidad, combinando fundamentos teóricos con ejercicios prácticos y proyectos que acercan al estudiante al trabajo real.',
    courses: [
      { name: 'Programación Orientada a Objetos', icon: 'oop' },
      { name: 'Programación Estructurada', icon: 'structured' },
      { name: 'Diseño de Bases de Datos', icon: 'database' },
      { name: 'Programación de Bases de Datos', icon: 'database' },
      { name: 'Programación Paginas Web Activas', icon: 'structured' },
      { name: 'Programación Orientada a Eventos', icon: 'structured' },
    ],
    highlights: [
      'Diseñé planes de clase y ejercicios progresivos para acompañar el paso de la lógica básica a la orientación a objetos.',
      'Diseñé proyectos integradores donde el alumnado aplicó programación y bases de datos para resolver problemas reales.',
      'Brindé retroalimentación constante sobre código, buenas prácticas y resolución de problemas.',
      'Adapté el ritmo y los ejemplos a distintos niveles de experiencia dentro del aula.',
    ],
  },
  en: {
    institution: 'Universidad de Oriente',
    role: 'Programming Instructor',
    location: 'El Salvador',
    description:
      'I taught programming courses at the university, combining theoretical foundations with practical exercises and projects that bring students closer to real-world work.',
    courses: [
      { name: 'Object-Oriented Programming', icon: 'oop' },
      { name: 'Structured Programming', icon: 'structured' },
      { name: 'Database Design', icon: 'database' },
      { name: 'Database Programming', icon: 'database' },
      { name: 'Programming Active Web Pages', icon: 'structured' },
      { name: 'Event-Oriented Programming', icon: 'structured' },
    ],
    highlights: [
      'I designed lesson plans and progressive exercises to support the transition from basic logic to object orientation.',
      'I designed integrative projects where students applied programming and databases to solve real problems.',
      'I provided constant feedback on code, best practices and problem solving.',
      'I adapted the pace and examples to different experience levels in the classroom.',
    ],
  },
}
