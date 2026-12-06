import type { TeachingExperience } from '@/types/teaching'

export const teachingExperience: TeachingExperience = {
  institution: 'Universidad de Oriente',
  role: 'Docente de Programación',
  location: 'El Salvador',
  description:
    'Impartí materias del área de programación en la universidad, combinando fundamentos teóricos con ejercicios prácticos y proyectos que acercan al estudiante al trabajo real.',
  courses: [
    { name: 'Programación Orientada a Objetos', icon: 'oop' },
    { name: 'Programación Estructurada', icon: 'structured' },
    { name: 'Bases de Datos', icon: 'database' },
    { name: 'Otras materias de ingeniería', icon: 'other' },
  ],
  highlights: [
    'Diseñé planes de clase y ejercicios progresivos para acompañar el paso de la lógica básica a la orientación a objetos.',
    'Diseñé proyectos integradores donde el alumnado aplicó programación y bases de datos para resolver problemas reales.',
    'Brindé retroalimentación constante sobre código, buenas prácticas y resolución de problemas.',
    'Adapté el ritmo y los ejemplos a distintos niveles de experiencia dentro del aula.',
  ],
}
