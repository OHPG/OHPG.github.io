<template>
  <NuxtLink :to="`/apps/${app.id}`" class="app-card group">
    <div class="card-inner">
      <div class="app-header">
        <div class="app-title-wrap">
          <h3 class="app-name">{{ app.name }}</h3>
          <p class="app-tagline">{{ app.tagline }}</p>
        </div>
        <div class="app-icon-wrap">
          <div class="app-icon-bg"></div>
          <img :src="app.icon" :alt="app.name" class="app-icon-img" />
        </div>
      </div>
      <p class="app-desc">{{ app.shortDesc }}</p>
      <div class="app-footer">
        <div class="app-gradient-bar"></div>
        <span class="app-arrow">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
interface AppInfo {
  id: string
  name: string
  tagline: string
  shortDesc: string
  icon: string
}

const props = defineProps<{
  app: AppInfo
}>()

// 每个 App 分配不同的渐变色
const cardGradients: Record<string, string> = {
  finplayer: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
  finvideo:  'linear-gradient(135deg, #06b6d4, #0ea5e9)',
  finmusic:  'linear-gradient(135deg, #f472b6, #ec4899)',
  finflow:   'linear-gradient(135deg, #10b981, #14b8a6)',
  findown:   'linear-gradient(135deg, #fbbf24, #f59e0b)',
  finbook:   'linear-gradient(135deg, #a78bfa, #8b5cf6)'
}

const gradient = computed(() => cardGradients[props.app.id] || 'linear-gradient(135deg, #8b5cf6, #06b6d4)')
</script>

<style scoped>
.app-card {
  display: block;
  text-decoration: none;
  color: inherit;
}

.card-inner {
  background: rgba(30, 27, 75, 0.6);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1rem 1.1rem 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 0.48rem;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  min-height: 198px;
}

.app-card:hover .card-inner {
  background: rgba(49, 46, 129, 0.7);
  border-color: rgba(139, 92, 246, 0.4);
  transform: translateY(-3px);
  box-shadow: 0 12px 40px rgba(139, 92, 246, 0.18);
}

/* 头部：左侧标题 + 右侧图标 */
.app-header {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-rows: auto auto;
  column-gap: 0.7rem;
  row-gap: 0.15rem;
  align-items: start;
}

.app-title-wrap {
  display: contents;
}

.app-name {
  grid-column: 1;
  grid-row: 1;
  font-size: 1.18rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.2;
  margin: 0;
}

.app-tagline {
  grid-column: 1;
  grid-row: 2;
  font-size: 0.75rem;
  font-weight: 600;
  background: linear-gradient(90deg, #a78bfa, #06b6d4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.35;
  margin: 0;
}

.app-icon-wrap {
  grid-column: 2;
  grid-row: 1 / span 2;
  align-self: end;
  position: relative;
  width: 62px;
  height: 62px;
  flex-shrink: 0;
}

.app-icon-bg {
  position: absolute;
  inset: 0;
  border-radius: 16px;
  background: v-bind(gradient);
  opacity: 0.18;
  transition: opacity 0.3s;
}

.app-card:hover .app-icon-bg {
  opacity: 0.3;
}

.app-icon-img {
  position: relative;
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 14px;
}

/* 简介 */
.app-desc {
  font-size: 0.78rem;
  color: var(--text-muted);
  line-height: 1.55;
  margin: 0;
  flex: 1;
}

/* 底部渐变条 + 箭头 */
.app-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 0;
}

.app-gradient-bar {
  height: 1px;
  flex: 1;
  background: v-bind(gradient);
  opacity: 0.16;
  transition: opacity 0.3s, width 0.3s;
  margin-right: 0.5rem;
}

.app-card:hover .app-gradient-bar {
  opacity: 0.7;
}

.app-arrow {
  color: var(--text-muted);
  transition: all 0.3s;
  opacity: 0.8;
}

.app-card:hover .app-arrow {
  color: #a78bfa;
  opacity: 1;
  transform: translateX(2px);
}
</style>
