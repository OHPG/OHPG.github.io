<template>
  <div class="py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- 页面标题 -->
      <div class="text-center mb-14">
        <h1 class="text-3xl sm:text-4xl font-bold mb-4">
          全部产品
        </h1>
        <p class="text-text-muted max-w-xl mx-auto">
          OHPG 旗下所有应用，总有一款适合您
        </p>
      </div>

      <!-- 应用网格 -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        <AppCard
          v-for="app in apps"
          :key="app.id"
          :app="app"
        />
      </div>

      <!-- 统一能力 -->
      <div class="max-w-3xl mx-auto">
        <div class="ability-card">
          <h3 class="text-xl font-semibold mb-4 text-center">全部产品共享能力</h3>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div class="ability-item" v-for="(item, i) in sharedAbilities" :key="i">
              <div class="ability-icon" :style="{ background: abilityColors[i] }">
                <span>{{ item.icon }}</span>
              </div>
              <span class="text-sm text-text-muted">{{ item.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import apps from '@/config/apps.json'

const sharedAbilities = [
  { icon: '⚡', label: '硬件加速' },
  { icon: '🔒', label: '数据加密' },
  { icon: '🔄', label: '云同步' },
  { icon: '🎨', label: '统一 UI' }
]

const abilityColors = [
  'linear-gradient(135deg, #8b5cf6, #6366f1)',
  'linear-gradient(135deg, #10b981, #059669)',
  'linear-gradient(135deg, #06b6d4, #0891b2)',
  'linear-gradient(135deg, #f472b6, #ec4899)'
]
</script>

<style scoped>
.ability-card {
  background: rgba(30, 27, 75, 0.5);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 2rem;
}

.ability-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  border-radius: var(--radius);
  background: rgba(15, 23, 42, 0.4);
  border: 1px solid var(--border);
  transition: all 0.3s;
}

.ability-item:hover {
  border-color: rgba(139, 92, 246, 0.5);
  background: rgba(49, 46, 129, 0.5);
  transform: translateY(-2px);
}

.ability-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  margin-bottom: 0.25rem;
}
</style>
