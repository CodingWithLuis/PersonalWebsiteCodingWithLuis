export type CourseLevel = 'beginner' | 'intermediate' | 'advanced'

export interface Course {
  title: string
  description: string
  level: CourseLevel
  lessons: number
  tags: string[]
  url: string
}
