import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  // 保留 SSR：独立部署时享受完整 SSR；
  // nuxt generate 会预渲染所有页面为纯静态 HTML，GitHub Pages 也能用
  ssr: true,

  // GitHub Pages 用 static（纯静态），独立部署用 node-server（SSR）
  nitro: {
    preset: process.env.NUXT_DEPLOY_PRESET ?? 'node-server'
  },

  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss'
  ],

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'OHPG - 洛阳星跃科技 内容创作与播放平台',
      meta: [
        { name: 'description', content: 'OHPG 是洛阳星跃科技有限公司旗下的内容创作与播放平台，涵盖 FinPlayer、FinVideo、FinMusic、FinFlow 等专业工具' },
        { property: 'og:type', content: 'website' },
        { name: 'theme-color', content: '#6366f1' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },

  srcDir: '.',

  // Nuxt 自动将 @/ 和 ~/ 解析为 srcDir（即项目根目录）
  compatibilityDate: '2024-07-30'
})
