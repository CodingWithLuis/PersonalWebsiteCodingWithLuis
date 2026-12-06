export type SocialIcon = 'github' | 'youtube' | 'linkedin' | 'twitter' | 'mail'

export interface SocialLink {
  label: string
  url: string
  icon: SocialIcon
}

export interface YoutubeVideo {
  title: string
  duration: string
  views: string
  publishedAt: string
  url: string
}

export interface YoutubeChannel {
  name: string
  handle: string
  url: string
  description: string
  totalVideos: number
  topics: string[]
}
