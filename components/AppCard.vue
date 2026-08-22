<template>
  <NuxtLink :to="`/apps/${app.id}`" class="app-card group">
    <div class="card-inner">
      <div class="app-icon">
        <img v-if="app.iconUrl" :src="app.iconUrl" :alt="app.name" class="app-icon-img" />
        <span v-else class="text-2xl">{{ app.icon }}</span>
      </div>
      <div class="app-content">
        <h3 class="app-name">
          {{ app.name }}
        </h3>
        <p class="app-tagline">
          {{ app.tagline }}
        </p>
        <p class="app-desc">
          {{ app.shortDesc.slice(0, 60) }}{{ app.shortDesc.length > 60 ? '...' : '' }}
        </p>
      </div>
      <div class="app-arrow">
        <svg class="w-4 h-4 text-text-muted group-hover:text-brand-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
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
  icon?: string
  iconUrl?: string
}

const props = defineProps<{
  app: AppInfo
}>()

// 每个 App 分配不同的渐变色
const cardGradients = {
  finplayer: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
  finvideo:  'linear-gradient(135deg, #06b6d4, #0ea5e9)',
  finmusic:  'linear-gradient(135deg, #f472b6, #ec4899)',
  finflow:   'linear-gradient(135deg, #10b981, #14b8a6)'
}

function iconGradient() {
  return cardGradients[props.app.id] || 'linear-gradient(135deg, #8b5cf6, #06b6d4)'
}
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
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.card-inner::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #8b5cf6, #06b6d4, #f472b6);
  opacity: 0;
  transition: opacity 0.3s;
}

.app-card:hover .card-inner {
  background: rgba(49, 46, 129, 0.7);
  border-color: rgba(139, 92, 246, 0.5);
  transform: translateY(-4px);
  box-shadow: 0 16px 48px rgba(139, 92, 246, 0.25);
}

.app-card:hover .card-inner::before {
  opacity: 1;
}

.app-icon {
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
}

.app-icon-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 14px;
}

.app-name {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.app-tagline {
  font-size: 0.875rem;
  font-weight: 600;
  background: linear-gradient(90deg, #a78bfa, #06b6d4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.5rem;
}

.app-desc {
  font-size: 0.8125rem;
  color: var(--text-muted);
  line-height: 1.5;
}

.app-arrow {
  position: absolute;
  bottom: 1rem;
  right: 1rem;
  transition: all 0.3s;
}

.app-card:hover .app-arrow {
  transform: translateX(4px);
}
</style>
