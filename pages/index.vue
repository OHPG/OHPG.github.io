<template>
  <div>
    <!-- Hero -->
    <section class="py-20 sm:py-28">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="inline-flex items-center gap-2 badge mb-8">
          <span class="inline-block w-2 h-2 rounded-full bg-brand-400 animate-pulse"></span>
          <span>OHPG 产品矩阵</span>
        </div>

        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          <span class="text-white">洛阳星跃科技</span>
          <br class="hidden sm:block" />
          <span class="text-gradient">让创作与播放更简单</span>
        </h1>

        <p class="text-lg sm:text-xl text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
          四款专业工具，覆盖内容创作、播放、编辑、协作全场景。统一体验，专业级能力触手可及。
        </p>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <NuxtLink to="/apps" class="btn-primary text-base">
            探索所有产品
          </NuxtLink>
          <NuxtLink to="#about" class="btn-outline text-base">
            关于我们
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 产品矩阵 -->
    <section id="apps" class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl sm:text-4xl font-bold mb-3">
            我们的产品
          </h2>
          <p class="text-text-muted max-w-xl mx-auto">
            四款专业工具，总有一款适合您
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
    <section id="about" class="py-16">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold mb-3">
            为什么选择 <span class="text-gradient">OHPG</span>
          </h2>
          <p class="text-text-muted max-w-lg mx-auto">
            跨产品统一体验，专业级能力触手可及
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div
            v-for="(item, i) in values"
            :key="i"
            class="value-card"
          >
            <div class="value-icon" :style="{ background: valueColors[i] }">
              <span>{{ item.icon }}</span>
            </div>
            <h3 class="value-title">{{ item.title }}</h3>
            <p class="value-desc">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import apps from '@/config/apps.json'

const values = [
  {
    icon: '⚡',
    title: '极致性能',
    desc: '硬件加速渲染，4K 视频实时播放不卡顿，跨设备无缝衔接'
  },
  {
    icon: '🔒',
    title: '安全可靠',
    desc: '端到端加密，本地优先存储，您的数据只属于您'
  },
  {
    icon: '🎨',
    title: '统一设计',
    desc: '四款产品共享设计规范，上手即用无需学习成本'
  }
]

const valueColors = [
  'linear-gradient(135deg, #8b5cf6, #6366f1)',
  'linear-gradient(135deg, #10b981, #059669)',
  'linear-gradient(135deg, #f472b6, #ec4899)'
]
</script>

<style scoped>
.value-card {
  background: rgba(30, 27, 75, 0.5);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  text-align: center;
  align-items: center;
  transition: all 0.3s ease;
}

.value-card:hover {
  border-color: rgba(139, 92, 246, 0.5);
  background: rgba(49, 46, 129, 0.6);
  transform: translateY(-4px);
  box-shadow: 0 12px 36px rgba(139, 92, 246, 0.2);
}

.value-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  box-shadow: 0 8px 20px rgba(139, 92, 246, 0.2);
}

.value-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
}

.value-desc {
  font-size: 0.875rem;
  color: var(--text-muted);
  line-height: 1.6;
}
</style>
