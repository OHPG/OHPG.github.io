<template>
  <div>
    <Hero />

    <!-- 应用网格 -->
    <section class="py-20" id="apps">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl sm:text-4xl font-bold mb-4">
            我们的产品
          </h2>
          <p class="text-text-muted max-w-xl mx-auto">
            四款专业工具，覆盖内容创作、播放、编辑、协作全场景
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AppCard
            v-for="app in apps"
            :key="app.id"
            :app="app"
          />
        </div>

        <div class="text-center mt-10">
          <NuxtLink to="/apps" class="btn-outline">
            查看全部产品 →
          </NuxtLink>
        </div>
      </div>
    </section>

    <Features />

    <!-- CTA -->
    <section class="py-20">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-gradient-accent rounded-2xl p-8 sm:p-12 text-center shadow-xl shadow-brand-500/10">
          <h2 class="text-2xl sm:text-3xl font-bold text-white mb-4">
            开始使用 OHPG
          </h2>
          <p class="text-white/80 mb-6 max-w-lg mx-auto">
            选择适合您的产品，下载安装，即刻体验专业级内容创作与播放
          </p>
          <NuxtLink to="/apps" class="inline-block bg-white text-brand-600 font-semibold py-3 px-8 rounded-lg transition-transform hover:scale-105 active:scale-95">
            立即下载
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import apps from '@/config/apps.json'
</script>
