<template>
  <div>
    <div v-if="!app" class="app-not-found">
      <div class="text-6xl mb-4">{{ site.notFoundApp.icon }}</div>
      <h2 class="text-2xl font-bold mb-3">{{ site.notFoundApp.title }}</h2>
      <p class="text-text-muted mb-6">{{ site.notFoundApp.message }}</p>
      <NuxtLink to="/apps" class="btn-primary">
        {{ site.notFoundApp.cta }}
      </NuxtLink>
    </div>

    <div v-else>
    <!-- ===== 顶部 Hero ===== -->
    <section class="bg-gradient-hero border-b border-purple-500/20">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div class="hero-row">
          <!-- 左侧：图标 -->
          <div class="hero-icon">
            <img :src="app.icon" :alt="app.name" class="hero-icon-img" />
          </div>

          <!-- 中间：标题 + 一句话 -->
          <div class="hero-text">
            <h1 class="hero-name">{{ app.name }}</h1>
            <p class="hero-short">{{ app.shortDesc }}</p>
          </div>

          <!-- 右侧：华为市场 + GitHub -->
          <div class="hero-actions">
            <a
              v-if="app.downloads.find((d) => d.icon === 'huawei')?.url"
              :href="app.downloads.find((d) => d.icon === 'huawei').url"
              target="_blank"
              class="market-btn"
            >
              <svg class="market-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 8l4-4h8l4 4v8l-4 4H8l-4-4V8z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
              <span class="market-label">{{ huaweiDownload?.label || '下载' }}</span>
            </a>
            <a
              v-if="app.githubUrl"
              :href="app.githubUrl"
              target="_blank"
              class="market-btn btn-github"
            >
              <svg class="market-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span class="market-label">GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">

      <!-- ===== 产品详情（可展开/折叠）===== -->
      <section>
        <div class="detail-header" @click="expanded = !expanded">
          <h2 class="section-title">{{ site.sections.appDetail.productDetailTitle }}</h2>
          <span class="expand-toggle">
            <span class="toggle-text">{{ expanded ? site.sections.appDetail.expandOpen : site.sections.appDetail.expandClosed }}</span>
            <svg
              class="toggle-arrow"
              :class="{ open: expanded }"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </div>

        <div class="detail-body" :class="{ open: expanded }">
          <p class="detail-text">
            {{ expanded ? app.fullDesc : app.fullDesc.slice(0, 120) + (app.fullDesc.length > 120 ? '...' : '') }}
          </p>
        </div>
      </section>

      <!-- ===== 核心亮点 ===== -->
      <section>
        <h2 class="section-title">{{ site.sections.appDetail.featuresTitle }}</h2>
        <div class="feature-grid">
          <div
            v-for="(feature, index) in app.features"
            :key="index"
            class="feature-box"
          >
            <div class="feature-num">{{ index + 1 }}</div>
            <h3 class="feature-name">{{ feature.title }}</h3>
            <p class="feature-text">{{ feature.desc }}</p>
          </div>
        </div>
      </section>

      <!-- ===== 设备效果图 ===== -->
      <section>
        <h2 class="section-title">{{ site.sections.appDetail.screenshotsTitle }}</h2>
        <ScreenGallery :screenshots="app.screenshots" />
      </section>

      <!-- ===== 用户评价 ===== -->
      <section v-if="displayedReviews.length">
        <h2 class="section-title">{{ site.sections.appDetail.reviewsTitle }}</h2>
        <div class="reviews-grid">
          <div
            v-for="(review, i) in displayedReviews"
            :key="i"
            class="review-card"
          >
            <div class="review-head">
              <span class="review-avatar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                </svg>
              </span>
              <div class="review-meta">
                <span class="review-name">{{ review.name }}</span>
                <span class="review-stars">
                  {{ '★'.repeat(review.rating) }}{{ '☆'.repeat(5 - review.rating) }}
                </span>
              </div>
            </div>
            <p class="review-text">{{ review.text }}</p>
          </div>
        </div>
      </section>
    </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import site from '@/config/site.json'

const route = useRoute()
const apps = (await import('@/config/apps.json')).default

// route.params.id 在 Nuxt 3 中可能是 string 或 string[]
const paramId = Array.isArray(route.params.id) ? route.params.id[0] : route.params.id
const app = apps.find((a: any) => a.id === paramId)

const expanded = ref(false)
const huaweiDownload = app?.downloads.find(d => d.icon === 'huawei')

// 随机展示 3 条评论
const displayedReviews = computed(() => {
  if (!app?.reviews || app.reviews.length === 0) return []
  const shuffled = [...app.reviews].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, 3)
})

function marketIcon(icon: string): string {
  const map: Record<string, string> = {
    huawei: '🅷',
    play: '▶️',
    apple: '🍎',
    windows: '🪟',
    mac: '💻',
    linux: '🐧',
    web: '🌐'
  }
  return map[icon] || '📦'
}
</script>

<style scoped>
/* ===== 404 兜底 ===== */
.app-not-found {
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2rem;
}

/* ===== Hero 区域 ===== */
.hero-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 1.5rem;
  align-items: center;
}

@media (max-width: 640px) {
  .hero-row {
    grid-template-columns: 1fr;
    gap: 1rem;
    text-align: center;
  }
}

.hero-icon {
  width: 72px;
  height: 72px;
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(139, 92, 246, 0.5);
  box-shadow: 0 8px 32px rgba(139, 92, 246, 0.3);
  flex-shrink: 0;
  overflow: hidden;
}

.hero-icon-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (max-width: 640px) {
  .hero-icon {
    width: 88px;
    height: 88px;
    border-radius: 22px;
    margin: 0 auto;
  }
}

.hero-text {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  min-width: 0;
}

.hero-name {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.2;
}

.hero-tagline {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.hero-tag-badge {
  font-size: 0.8rem;
  font-weight: 600;
  color: #a78bfa;
}

.hero-short {
  font-size: 0.875rem;
  color: var(--text-muted);
  line-height: 1.5;
  text-wrap: balance;
}

@media (max-width: 640px) {
  .hero-name {
    font-size: 1.5rem;
  }

  .hero-tagline {
    align-items: center;
  }

  .hero-short {
    font-size: 0.8rem;
    text-wrap: balance;
    max-width: 90%;
    margin: 0 auto;
  }
}

/* Hero 操作按钮 */
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: flex-end;
}

@media (max-width: 640px) {
  .hero-actions {
    justify-content: center;
  }
}

/* ===== 市场/下载按钮 ===== */
.market-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.85rem;
  border-radius: 10px;
  background: rgba(139, 92, 246, 0.12);
  border: 1px solid rgba(139, 92, 246, 0.35);
  color: #c4b5fd;
  font-size: 0.8rem;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.2s;
  white-space: nowrap;
}

@media (max-width: 640px) {
  .market-btn {
    padding: 0.5rem 0.75rem;
    font-size: 0.75rem;
    gap: 0.35rem;
  }
}

.market-btn:hover {
  background: rgba(139, 92, 246, 0.25);
  border-color: rgba(139, 92, 246, 0.6);
  color: #e9e0ff;
  transform: translateY(-1px);
}

.market-btn.btn-github {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.25);
  color: #f0f0ff;
}

.market-btn.btn-github:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.4);
}

.market-icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

/* ===== 产品详情（展开/折叠）===== */
.detail-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  margin-bottom: 0.5rem;
  padding: 0.75rem 1rem;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: rgba(30, 27, 75, 0.4);
  transition: all 0.2s;
}

.detail-header:hover {
  border-color: rgba(139, 92, 246, 0.5);
  background: rgba(49, 46, 129, 0.5);
}

.expand-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: #a78bfa;
  font-size: 0.85rem;
  font-weight: 500;
  transition: color 0.2s;
}

.detail-header:hover .expand-toggle {
  color: #c4b5fd;
}

.toggle-arrow {
  width: 16px;
  height: 16px;
  transition: transform 0.3s;
}

.toggle-arrow.open {
  transform: rotate(180deg);
}

.detail-body {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.35s ease, padding 0.35s ease, margin-top 0.35s ease;
  background: rgba(30, 27, 75, 0.3);
  border: 1px solid transparent;
  border-radius: var(--radius);
  padding: 0 1rem;
  margin-top: 0;
}

.detail-body.open {
  max-height: 300px;
  border-color: var(--border);
  padding: 1rem;
  margin-top: 0.5rem;
}

.detail-text {
  font-size: 0.9rem;
  color: var(--text-muted);
  line-height: 1.7;
}

/* ===== 通用 ===== */
.section-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 1.25rem;
}

/* ===== 核心亮点 ===== */
.feature-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
}

@media (min-width: 640px) {
  .feature-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.feature-box {
  background: rgba(30, 27, 75, 0.6);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1rem 1.25rem;
  position: relative;
  transition: all 0.3s;
}

.feature-box:hover {
  border-color: rgba(139, 92, 246, 0.5);
  background: rgba(49, 46, 129, 0.7);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(139, 92, 246, 0.15);
}

.feature-num {
  font-size: 0.7rem;
  font-weight: 600;
  color: #a78bfa;
  margin-bottom: 0.35rem;
}

.feature-name {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.3rem;
}

.feature-text {
  font-size: 0.8rem;
  color: var(--text-muted);
  line-height: 1.5;
}

/* ===== 用户评价 ===== */
.reviews-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
}

@media (min-width: 640px) {
  .reviews-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.review-card {
  background: rgba(30, 27, 75, 0.6);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.25rem;
  transition: all 0.3s;
}

.review-card:hover {
  border-color: rgba(139, 92, 246, 0.5);
  background: rgba(49, 46, 129, 0.7);
}

.review-head {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 0.75rem;
}

.review-avatar {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: rgba(139, 92, 246, 0.15);
  border: 1px solid rgba(139, 92, 246, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #a78bfa;
}

.review-avatar svg {
  width: 20px;
  height: 20px;
}

.review-meta {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  flex: 1;
}

.review-name {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-primary);
}

.review-stars {
  font-size: 0.75rem;
  color: #fbbf24;
  letter-spacing: 1px;
}

.review-text {
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.6;
}
</style>
