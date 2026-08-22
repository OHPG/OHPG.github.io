<template>
  <section id="features" class="py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl sm:text-4xl font-bold mb-4">
          为什么选择 <span class="text-gradient">OHPG</span>
        </h2>
        <p class="text-text-muted max-w-xl mx-auto">
          跨产品统一体验，专业级能力触手可及
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="(feature, index) in features"
          :key="index"
          class="feature-card"
        >
          <div class="feature-icon" :style="{ background: featureColors[index] }">
            <span>{{ feature.icon }}</span>
          </div>
          <h3 class="feature-title">{{ feature.title }}</h3>
          <p class="feature-desc">{{ feature.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const features = [
  {
    icon: '⚡',
    title: '极致性能',
    desc: '硬件加速渲染，4K 视频实时播放不卡顿'
  },
  {
    icon: '🔒',
    title: '安全可靠',
    desc: '端到端加密，本地优先存储，您的数据只属于您'
  },
  {
    icon: '🔄',
    title: '无缝同步',
    desc: '跨设备进度同步，随时随地继续您的创作'
  },
  {
    icon: '🎨',
    title: '统一设计',
    desc: '四款产品共享设计规范，上手即用无需学习'
  }
]

const featureColors = [
  'linear-gradient(135deg, #8b5cf6, #6366f1)',
  'linear-gradient(135deg, #10b981, #059669)',
  'linear-gradient(135deg, #06b6d4, #0891b2)',
  'linear-gradient(135deg, #f472b6, #ec4899)'
]
</script>

<style scoped>
.feature-card {
  background: rgba(30, 27, 75, 0.5);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  transition: all 0.3s ease;
}

.feature-card:hover {
  border-color: rgba(139, 92, 246, 0.5);
  background: rgba(49, 46, 129, 0.6);
  transform: translateY(-4px);
  box-shadow: 0 12px 36px rgba(139, 92, 246, 0.2);
}

.feature-icon {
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

.feature-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
}

.feature-desc {
  font-size: 0.875rem;
  color: var(--text-muted);
  line-height: 1.6;
}
</style>
