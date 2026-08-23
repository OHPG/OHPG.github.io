<template>
  <div>
    <!-- Hero -->
    <section class="py-20 sm:py-28">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="inline-flex items-center gap-2 badge mb-8">
          <span class="inline-block w-2 h-2 rounded-full bg-brand-400 animate-pulse"></span>
          <span>{{ site.hero.badgeText }}</span>
        </div>

        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          <span class="text-white">{{ site.hero.headingPart1 }}</span>
          <br class="hidden sm:block" />
          <span class="text-gradient">{{ site.hero.headingPart2 }}</span>
        </h1>

        <p class="text-lg sm:text-xl text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
          {{ site.hero.subtitle }}
        </p>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <NuxtLink
            v-for="cta in site.hero.ctas"
            :key="cta.label"
            :to="cta.url"
            :class="cta.url === '/apps' ? 'btn-primary' : 'btn-outline'"
            class="text-base"
          >
            {{ cta.label }}
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 产品矩阵 -->
    <section id="apps" class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl sm:text-4xl font-bold mb-3">
            {{ site.sections.allApps.title }}
          </h2>
          <p class="text-text-muted max-w-xl mx-auto">
            {{ site.sections.allApps.subtitle }}
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AppCard
            v-for="app in apps"
            :key="app.id"
            :app="app"
          />
        </div>
      </div>
    </section>

    <!-- 平台价值 -->
    <Features />
  </div>
</template>

<script setup lang="ts">
import apps from '@/config/apps.json'
import site from '@/config/site.json'
</script>

<style scoped>
/* value-card 样式已移至 Features.vue */
</style>
