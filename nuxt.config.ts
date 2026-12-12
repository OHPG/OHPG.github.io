import { defineNuxtConfig } from 'nuxt/config'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const site = JSON.parse(readFileSync(resolve(__dirname, 'config/site.json'), 'utf-8'))

export default defineNuxtConfig({
  // 保留 SSR：独立部署时享受完整 SSR；
  // nuxt generate 会预渲染所有页面为纯静态 HTML，GitHub Pages 也能用
  ssr: true,

  // GitHub Pages 用 static（纯静态），独立部署用 node-server（SSR）
  nitro: {
    preset: process.env.NUXT_DEPLOY_PRESET ?? 'node-server'
  },

  devtools: { enabled: true },

  // 开发环境：放开 Vite 文件系统访问范围，避免 vite-node 在 SSR 阶段
  // 加载 node_modules 模块时被 fs.allow 限制返回 403
  vite: {
    server: {
      fs: {
        strict: false
      }
    }
  },

  modules: [
    '@nuxtjs/tailwindcss'
  ],

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: `${site.name} - ${site.companyName}`,
      meta: [
        { name: 'description', content: site.description },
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
