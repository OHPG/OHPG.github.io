// 配置文件类型定义
export interface SiteFeature {
  icon: string
  title: string
  desc: string
}

export interface SiteStat {
  value: string
  label: string
}

export interface SiteCta {
  label: string
  url: string
}

export interface SiteAbility {
  icon: string
  label: string
}

export interface SiteLegalLink {
  label: string
  url: string
}

export interface SiteConfig {
  name: string
  companyName: string
  slogan: string
  description: string
  logo: string
  hero: {
    badgeText: string
    heading: string
    subtitle: string
    stats: SiteStat[]
    ctas: SiteCta[]
  }
  features: SiteFeature[]
  sections: {
    features: {
      title: string
      subtitle: string
    }
    allApps: {
      title: string
      subtitle: string
      sharedAbilitiesTitle: string
    }
    appDetail: {
      productDetailTitle: string
      expandOpen: string
      expandClosed: string
      featuresTitle: string
      screenshotsTitle: string
      reviewsTitle: string
    }
  }
  sharedAbilities: SiteAbility[]
  nav: {
    appsLabel: string
    aboutLabel: string
  }
  notFoundApp: {
    icon: string
    title: string
    message: string
    cta: string
  }
  notFound404: {
    title: string
    message: string
    cta: string
  }
  gallery: {
    phoneLabel: string
    tabletLabel: string
    fallbackLabel: string
  }
  footer: {
    columns: {
      productsTitle: string
      legalTitle: string
      socialTitle: string
    }
    legalLinks: SiteLegalLink[]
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
  screenshots: {
    phone: string[]
    tablet: string[]
  }
  features: AppFeature[]
  githubUrl?: string
  downloads: AppDownload[]
  reviews?: AppReview[]
}

declare module '~~/config/site.json' {
  const value: SiteConfig
  export default value
}

declare module '~~/config/apps.json' {
  const value: AppConfig[]
  export default value
}

// 以 ?raw 文本形式导入的 Markdown 文件
declare module '*.md?raw' {
  const content: string
  export default content
}
