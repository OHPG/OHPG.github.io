<template>
  <div class="py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- 页面标题 -->
      <div class="text-center mb-12">
        <h1 class="text-3xl sm:text-4xl font-bold mb-4">
          全部产品
        </h1>
        <p class="text-text-muted max-w-xl mx-auto">
          FinWeb 旗下所有应用，总有一款适合您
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
      <div class="max-w-3xl mx-auto bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
        <h3 class="text-xl font-semibold mb-4">全部产品共享能力</h3>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div class="ability-item" v-for="(item, i) in sharedAbilities" :key="i">
            <span class="text-2xl mb-2 block">{{ item.icon }}</span>
            <span class="text-sm text-text-muted">{{ item.label }}</span>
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
</script>

<style scoped>
.ability-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  border-radius: var(--radius);
  background: var(--bg-card);
  border: 1px solid var(--border);
}
</style>
