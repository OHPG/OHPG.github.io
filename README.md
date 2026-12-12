# FinWeb · OHPG 产品官网

OHPG（洛阳星跃科技有限公司）产品矩阵的官方展示网站，用于集中呈现 FinPlayer、FinVideo、FinMusic、FinFlow、FinDown、FinBook 等媒体管理与播放类应用的介绍、功能亮点、截图与下载入口。

站点基于 **Nuxt 3** 构建，内容**完全由 JSON / Markdown 配置驱动**，无需改动页面代码即可增删产品、调整文案与下载渠道。既可预渲染为纯静态站点部署到 GitHub Pages，也可以 SSR 形式独立部署。

---

## 技术栈

| 分类 | 选型 |
| --- | --- |
| 框架 | [Nuxt 3](https://nuxt.com/)（Vue 3 + Nitro） |
| 语言 | TypeScript、Vue SFC（`<script setup>`） |
| 样式 | [Tailwind CSS](https://tailwindcss.com/)（`@nuxtjs/tailwindcss`）+ 自定义 CSS 变量 |
| 轮播 | `vue3-carousel`（产品截图画廊） |
| 工具库 | `@vueuse/core` |
| 渲染模式 | SSR（默认）/ 静态预渲染（`nuxt generate`） |
| 包管理 | npm（仓库保留 `package-lock.json`） |

---

## 整体设计

核心理念是**内容与表现分离**：所有文案、产品数据、法律条款都抽离到 `config/` 目录，页面组件只负责读取配置并渲染。这样做的好处：

- **运营可维护**：新增一款产品 = 在 `config/apps.json` 里加一个对象 + 放一组图片，无需改代码。
- **文案集中管理**：站点所有展示文字集中在 `config/site.json`，便于统一校对与多处复用。
- **类型安全**：`types/config.d.ts` 为两个 JSON 声明了完整类型，并通过模块声明让 `import appsconfig from '@/config/apps.json'` 直接获得类型推断。

视觉上采用暗色蓝紫渐变基调，通过全局 CSS 变量（`assets/css/globals.css` 的 `:root`）统一色板、圆角、边框等设计令牌，组件内再按需扩展。

---

## 架构与目录职责

```
FinWeb/
├─ app.vue                 # 应用根组件：全局背景（app-shell）+ <NuxtLayout>/<NuxtPage>
├─ nuxt.config.ts          # Nuxt 配置：SSR、Nitro preset、站点 head 元信息、模块
├─ tailwind.config.ts      # Tailwind 配置：品牌色板 brand.*、字体、content 扫描范围
│
├─ layouts/
│  └─ default.vue          # 默认布局：Navbar + <slot/>（main）+ Footer
│
├─ pages/                  # 文件式路由
│  ├─ index.vue            # 首页：Hero CTA + 产品矩阵（三列卡片）+ 平台价值
│  ├─ 404.vue              # 全局 404 页
│  └─ apps/
│     ├─ index.vue         # 全部产品列表 + “共享能力” 区块
│     └─ [id].vue          # 产品详情动态路由（按 app.id 匹配 apps.json）
│
├─ components/             # 可复用 UI 组件（Nuxt 自动导入，无需显式 import）
│  ├─ Navbar.vue           # 顶部导航 + 产品下拉菜单
│  ├─ Hero.vue             # 首页英雄区（标题、统计数据）
│  ├─ Features.vue         # 平台价值 / 特性区块
│  ├─ AppCard.vue          # 产品卡片（首页 & 列表页复用）
│  ├─ ScreenGallery.vue    # 产品截图轮播画廊
│  └─ Footer.vue           # 页脚（产品/法律/社交三栏）
│
├─ config/                 # ★ 内容数据源（站点的“单一事实来源”）
│  ├─ site.json            # 站点级文案：品牌、Hero、特性、导航、页脚、各区块标题
│  ├─ apps.json            # 产品数组：id/名称/文案/图标/截图/功能/下载渠道
│  ├─ privacy.md           # 隐私协议正文（Markdown）
│  └─ terms.md             # 服务条款正文（Markdown）
│
├─ types/
│  └─ config.d.ts          # site.json / apps.json 的 TS 类型与模块声明
│
├─ assets/
│  └─ css/globals.css      # 全局样式：设计令牌（CSS 变量）、渐变类、按钮/徽章基础类、动画
│
└─ public/                 # 静态资源，按原路径对外暴露（/assets/...）
   └─ assets/
      ├─ logo.png          # 站点 Logo
      ├─ qr/               # 微信、QQ 群二维码
      └─ {player,video,music,flow,down,book}/  # 各产品图标与截图
```

### 数据流

```
config/site.json  ─┐
config/apps.json  ─┤──►  pages / components (import '@/config/*.json')  ──►  渲染页面
types/config.d.ts ─┘        （类型校验）
```

- 首页与列表页通过 `import apps from '@/config/apps.json'` 遍历渲染 `AppCard`。
- 详情页 `apps/[id].vue` 用路由参数 `id` 在 `apps.json` 中查找对应产品；未命中则展示“应用未找到”。
- `nuxt.config.ts` 在构建期读取 `site.json` 注入 `<head>` 的 title / description 等元信息。

### 关键约定

- **组件自动导入**：`components/` 下的组件无需 `import`，直接在模板中按文件名使用。
- **路径别名**：`@/` 与 `~/` 均指向项目根目录（`srcDir: '.'`）。
- **新增产品**：在 `apps.json` 追加一个符合 `AppConfig` 类型的对象，并把图标/截图放到 `public/assets/<产品目录>/`，`screenshots` 等字段引用 `/assets/...` 路径。

---

## 内容配置说明

| 文件 | 作用 | 修改后影响 |
| --- | --- | --- |
| `config/site.json` | 品牌名、Hero、特性、共享能力、导航、页脚、各类提示文案 | 全站文案 |
| `config/apps.json` | 产品列表（含功能点、截图、下载渠道、GitHub 链接等） | 首页矩阵、列表页、详情页 |
| `config/privacy.md` | 隐私协议 | `/privacy` 页面 |
| `config/terms.md` | 服务条款 | `/terms` 页面 |

数据结构以 `types/config.d.ts` 中的 `SiteConfig` / `AppConfig` 为准，新增字段请同步更新该类型文件。

---

## 本地开发

> 要求 Node.js 18+（建议 LTS）。本项目使用 **npm**。

```bash
# 安装依赖
npm install

# 启动开发服务器（默认 http://localhost:3000，支持热更新）
npm run dev
```

---

## 构建与预览

| 命令 | 说明 |
| --- | --- |
| `npm run build` | SSR 构建，产物输出到 `.output/`（Nitro `node-server` 预设） |
| `npm run preview` | 预览 `build` 产物（本地起 Node 服务验证 SSR） |
| `npm run generate` | 预渲染全站（可用于静态托管验证） |
| `npm run build:pages` | 以 `static` 预设生成纯静态站点（面向 GitHub Pages） |

本地验证 SSR 构建：

```bash
npm run build
npm run preview
```

---

## 部署

项目通过环境变量 `NUXT_DEPLOY_PRESET` 切换 Nitro 预设，兼顾静态托管与独立 SSR 部署两种场景。

### 1. GitHub Pages（纯静态）

```bash
# 仅生成静态产物到 .output/public
npm run build:pages

# 生成并通过 Nuxt 部署到 GitHub Pages
npm run deploy:pages
```

`deploy:pages` 使用 `static` 预设执行 `nuxt generate`，再以 `pages-github` 预设发布。静态产物也可将 `.output/public/` 交给任意静态托管（CDN、对象存储等）。

### 2. 独立服务器（SSR）

默认 Nitro 预设为 `node-server`：

```bash
npm run build          # 产物在 .output/
node .output/server/index.mjs   # 生产环境运行（或用 npm run deploy:server 走 build + preview）
```

可通过环境变量覆盖监听配置，例如 `PORT=8080 node .output/server/index.mjs`。

---

## 测试与验证

当前仓库尚未引入自动化测试框架。改动后的验证以以下方式为主：

- **类型检查**：`npx nuxi typecheck`（依赖 `types/config.d.ts` 对配置的约束）。
- **构建验证**：`npm run build` 能通过即说明无阻断性错误。
- **可视验证**：`npm run dev` / `npm run preview` 后在浏览器核对页面与交互。
- `appcard-preview.html` 是卡片样式的离线预览草稿，仅供本地参考，已在 `.gitignore` 中忽略，不随仓库发布。

> 如需引入单元/端到端测试，推荐 `vitest` + `@nuxt/test-utils`（单元）或 `Playwright`（E2E），可后续按需补充。

---

## 版权

© 2026 洛阳星跃科技有限公司 OHPG. All rights reserved.
