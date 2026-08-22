// 配置文件类型定义
export interface SiteConfig {
  name: string
  slogan: string
  description: string
  logo: string
  footer: {
    copyright: string
    socialLinks: Array<{ name: string; url: string }>
  }
}

export interface AppFeature {
  title: string
  desc: string
}

export interface AppDownload {
  platform: string
  url: string
}

export interface AppChangelog {
  version: string
  date: string
  desc: string
}

export interface AppConfig {
  id: string
  name: string
  tagline: string
  description: string
  icon: string
  screenshots: string[]
  features: AppFeature[]
  downloads: AppDownload[]
  changelog?: AppChangelog[]
}

declare module '@/config/site.json' {
  const value: SiteConfig
  export default value
}

declare module '@/config/apps.json' {
  const value: AppConfig[]
  export default value
}
