<template>
  <section class="bg-gradient-hero py-20 sm:py-28 lg:py-36">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div class="inline-flex items-center gap-2 badge mb-6">
        <span class="inline-block w-2 h-2 rounded-full bg-brand-400 animate-pulse"></span>
        <span class="text-brand-300 font-medium">{{ site.hero.badgeText }}</span>
      </div>

      <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
        <span class="text-white">{{ site.hero.headingPart1 }}</span>
        <br class="hidden sm:block" />
        <span class="text-gradient">{{ site.hero.headingPart2 }}</span>
      </h1>

      <p class="text-lg sm:text-xl text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
        {{ site.description }}
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <NuxtLink
          v-for="cta in site.hero.ctas"
          :key="cta.label"
          :to="cta.url"
          class="text-base"
          :class="cta.url === '/apps' ? 'btn-primary' : 'btn-outline'"
        >
          {{ cta.label }}
        </NuxtLink>
      </div>

      <!-- 统计数据 -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mt-20 pt-10 border-t border-purple-500/20">
        <div class="stat-item" v-for="(stat, i) in site.hero.stats" :key="stat.label">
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
