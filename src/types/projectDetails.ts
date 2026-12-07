export interface ProjectDetailsImage {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export interface ProjectDetailsModule {
  title: string
  description: string
  items: string[]
}

export interface ProjectDetails {
  title: string
  subtitle: string
  description: string
  backLabel: string
  stack: string[]
  facts: { label: string; value: string }[]
  modulesTitle: string
  modulesDescription: string
  modules: ProjectDetailsModule[]
  galleryTitle: string
  galleryDescription: string
  images: ProjectDetailsImage[]
  privacyTitle: string
  privacyNote: string
}
