export default defineNuxtConfig({
  // 启用 SSR，SEO 友好
  ssr: true,

  // 纯静态导出，部署到任何 CDN
  nitro: {
    preset: 'node-server'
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
