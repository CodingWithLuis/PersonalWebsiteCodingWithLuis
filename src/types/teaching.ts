export type TeachingCourseIcon = 'oop' | 'structured' | 'database' | 'other'

export interface TeachingCourse {
  name: string
  icon: TeachingCourseIcon
}

export interface TeachingExperience {
  institution: string
  role: string
  location: string
  description: string
  courses: TeachingCourse[]
  highlights: string[]
}
