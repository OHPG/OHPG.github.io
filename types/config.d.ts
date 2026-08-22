// 配置文件类型定义
export interface SiteConfig {
  name: string
  slogan: string
  description: string
  logo: string
  footer: {
    copyright: string
    socialLinks: Array<{ name: string; url: string; type: 'link' | 'qr' }>
  }
}

export interface AppFeature {
  title: string
  desc: string
}

export interface AppDownload {
  platform: string
  label: string
  url: string
  icon: 'huawei' | 'play' | 'apple' | 'windows' | 'mac' | 'linux' | 'web'
}

export interface AppReview {
  avatar: string
  name: string
  rating: number
  text: string
}

export interface AppConfig {
  id: string
  name: string
  tagline: string
  shortDesc: string
  fullDesc: string
  icon: string
  iconUrl: string
  screenshots: {
    phone: string[]
    tablet: string[]
  }
  features: AppFeature[]
  isOpenSource: boolean
  githubUrl: string
  downloads: AppDownload[]
  reviews: AppReview[]
}

declare module '@/config/site.json' {
  const value: SiteConfig
  export default value
}

declare module '@/config/apps.json' {
  const value: AppConfig[]
  export default value
}
