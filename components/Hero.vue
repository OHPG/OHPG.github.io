<template>
  <section class="bg-gradient-hero py-20 sm:py-28 lg:py-36">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div class="inline-flex items-center gap-2 badge mb-6">
        <span class="inline-block w-2 h-2 rounded-full bg-brand-400 animate-pulse"></span>
        <span class="text-brand-300 font-medium">OHPG 产品矩阵</span>
      </div>

      <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
        <span class="text-white">洛阳星跃科技</span>
        <br class="hidden sm:block" />
        <span class="text-gradient">{{ site.slogan }}</span>
      </h1>

      <p class="text-lg sm:text-xl text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
        {{ site.description }}
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <NuxtLink to="/apps" class="btn-primary text-base">
          探索所有产品
        </NuxtLink>
        <NuxtLink to="#features" class="btn-outline text-base">
          了解更多
        </NuxtLink>
      </div>

      <!-- 统计数据 -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mt-20 pt-10 border-t border-purple-500/20">
        <div class="stat-item" v-for="(stat, i) in stats" :key="stat.label">
          <div class="stat-value" :style="{ background: statColors[i], '-webkit-background-clip': 'text', '-webkit-text-fill-color': 'transparent' }">
            {{ stat.value }}
          </div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import site from '@/config/site.json'

const stats = [
  { value: '5+', label: '专业产品' },
  { value: '10+', label: '高级功能' },
  { value: '4K', label: '高清画质' },
  { value: '10万+', label: '用户信赖' }
]

const statColors = [
  'linear-gradient(135deg, #a78bfa, #8b5cf6)',
  'linear-gradient(135deg, #22d3ee, #06b6d4)',
  'linear-gradient(135deg, #f472b6, #ec4899)',
  'linear-gradient(135deg, #34d399, #10b981)'
]
</script>

<style scoped>
.stat-item {
  text-align: center;
}

.stat-value {
  font-size: 2rem;
  font-weight: 700;
  background: linear-gradient(135deg, #6366f1, #a78bfa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.25rem;
}

.stat-label {
  font-size: 0.875rem;
  color: var(--text-muted);
}
</style>
