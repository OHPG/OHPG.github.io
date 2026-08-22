<template>
  <div v-if="app" class="py-12">
    <!-- 应用头部 -->
    <div class="bg-gradient-hero border-b border-purple-500/20">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div class="flex flex-col sm:flex-row items-start gap-6">
          <div class="app-header-icon">
            <span class="text-5xl sm:text-6xl">{{ app.icon }}</span>
          </div>
          <div class="flex-1">
            <div class="flex items-center gap-3 mb-2">
              <h1 class="text-3xl sm:text-4xl font-bold">{{ app.name }}</h1>
              <span class="badge">APP</span>
            </div>
            <p class="text-xl text-[#a78bfa] font-medium mb-3">
              {{ app.tagline }}
            </p>
            <p class="text-text-muted max-w-2xl leading-relaxed">
              {{ app.description }}
            </p>
            <div class="flex flex-wrap gap-3 mt-6">
              <a
                v-for="dl in app.downloads"
                :key="dl.platform"
                :href="dl.url"
                target="_blank"
                class="download-btn"
              >
                下载 {{ dl.platform }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

      <!-- 功能亮点 -->
      <section>
        <h2 class="section-title">核心功能</h2>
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

      <!-- 产品截图 -->
      <section>
        <h2 class="section-title">产品截图</h2>
        <ScreenGallery :screenshots="app.screenshots" />
      </section>

      <!-- 版本更新 -->
      <section v-if="app.changelog?.length">
        <h2 class="section-title">版本更新</h2>
        <div class="changelog">
          <div
            v-for="item in app.changelog"
            :key="item.version"
            class="changelog-item"
          >
            <div class="changelog-head">
              <span class="version-badge">{{ item.version }}</span>
              <span class="version-date">{{ item.date }}</span>
            </div>
            <p class="version-desc">{{ item.desc }}</p>
          </div>
        </div>
      </section>

      <!-- 下载区域 -->
      <section>
        <h2 class="section-title">下载 {{ app.name }}</h2>
        <div class="download-grid">
          <a
            v-for="dl in app.downloads"
            :key="dl.platform"
            :href="dl.url"
            target="_blank"
            class="download-card"
          >
            <span class="platform-icon">{{ platformIcon(dl.platform) }}</span>
            <span class="platform-name">{{ dl.platform }}</span>
            <svg class="platform-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8l-8 8-8-8" />
            </svg>
          </a>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const apps = await import('@/config/apps.json')
const app = apps.find((a: any) => a.id === route.params.id)

if (!app) {
  abortNavigation('应用未找到')
}

function platformIcon(platform: string): string {
  const map: Record<string, string> = {
    Android: '🤖',
    iOS: '🍎',
    Windows: '🪟',
    macOS: '💻',
    Linux: '🐧',
    Web: '🌐'
  }
  return map[platform] || '📦'
}
</script>

<style scoped>
.app-header-icon {
  width: 88px;
  height: 88px;
  border-radius: 20px;
  background: linear-gradient(135deg, #8b5cf6, #06b6d4);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(139, 92, 246, 0.5);
  flex-shrink: 0;
  box-shadow: 0 8px 32px rgba(139, 92, 246, 0.3);
}

.download-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  background: rgba(139, 92, 246, 0.15);
  border: 1px solid rgba(139, 92, 246, 0.4);
  color: #c4b5fd;
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.2s;
}

.download-btn:hover {
  background: rgba(139, 92, 246, 0.3);
  border-color: rgba(139, 92, 246, 0.6);
}

.section-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 1.25rem;
}

.feature-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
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
  padding: 1.25rem;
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
  font-size: 0.75rem;
  font-weight: 600;
  color: #a78bfa;
  margin-bottom: 0.5rem;
}

.feature-name {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.4rem;
}

.feature-text {
  font-size: 0.875rem;
  color: var(--text-muted);
  line-height: 1.5;
}

.changelog {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.changelog-item {
  background: rgba(30, 27, 75, 0.6);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.25rem;
}

.changelog-head {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
}

.version-badge {
  background: rgba(139, 92, 246, 0.2);
  color: #c4b5fd;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.25rem 0.6rem;
  border-radius: 6px;
  border: 1px solid rgba(139, 92, 246, 0.4);
}

.version-date {
  font-size: 0.8125rem;
  color: var(--text-muted);
}

.version-desc {
  font-size: 0.875rem;
  color: var(--text-primary);
  line-height: 1.5;
}

.download-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

@media (min-width: 640px) {
  .download-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.download-card {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  background: rgba(30, 27, 75, 0.6);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  text-decoration: none;
  color: var(--text-primary);
  transition: all 0.2s;
}

.download-card:hover {
  background: rgba(49, 46, 129, 0.7);
  border-color: rgba(139, 92, 246, 0.4);
  transform: translateY(-2px);
}

.platform-icon {
  font-size: 1.5rem;
}

.platform-name {
  flex: 1;
  font-size: 0.875rem;
  font-weight: 500;
}

.platform-arrow {
  width: 16px;
  height: 16px;
  color: var(--text-muted);
}
</style>
