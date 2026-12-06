export type CourseLevel = 'Principiante' | 'Intermedio' | 'Avanzado'

export interface Course {
  title: string
  description: string
  level: CourseLevel
  lessons: number
  tags: string[]
  url: string
}
