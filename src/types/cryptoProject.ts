export interface CryptoProjectImage {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export interface CryptoProjectModule {
  title: string
  description: string
  items: string[]
}

export interface CryptoProjectDetails {
  title: string
  subtitle: string
  description: string
  backLabel: string
  stack: string[]
  facts: { label: string; value: string }[]
  modulesTitle: string
  modulesDescription: string
  modules: CryptoProjectModule[]
  galleryTitle: string
  galleryDescription: string
  images: CryptoProjectImage[]
  privacyTitle: string
  privacyNote: string
}
