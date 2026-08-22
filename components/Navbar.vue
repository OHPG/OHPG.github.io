<template>
  <nav class="sticky top-0 z-50 glass-card border-b border-purple-500/20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg bg-gradient-accent flex items-center justify-center text-white font-bold text-sm">
            O
          </div>
          <span class="text-lg font-bold text-gradient hidden sm:inline">OHPG</span>
        </NuxtLink>

        <!-- 桌面端导航 -->
        <div class="hidden md:flex items-center gap-6">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="nav-link text-sm font-medium"
          >
            {{ item.label }}
          </NuxtLink>
        </div>

        <!-- 下载按钮 + 移动端菜单 -->
        <div class="flex items-center gap-3">
          <NuxtLink to="/apps" class="hidden sm:inline-flex btn-primary text-sm py-2 px-4">
            下载产品
          </NuxtLink>
          <button @click="mobileMenu = !mobileMenu" class="md:hidden p-2 rounded-lg hover:bg-gray-800 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      <!-- 移动端下拉菜单 -->
      <div
        v-show="mobileMenu"
        class="md:hidden pb-4 space-y-1"
      >
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          @click="mobileMenu = false"
          class="block px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
        >
          {{ item.label }}
        </NuxtLink>
        <NuxtLink
          to="/apps"
          @click="mobileMenu = false"
          class="block px-3 py-2 rounded-md text-sm font-medium text-brand-300 hover:bg-brand-500/10 transition-colors"
        >
          下载产品
        </NuxtLink>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
const mobileMenu = ref(false)

const navItems = [
  { to: '/', label: '首页' },
  { to: '/apps', label: '全部产品' },
  { to: '/privacy', label: '隐私协议' },
  { to: '/terms', label: '服务条款' }
]
</script>

<style scoped>
.nav-link {
  color: #94a3b8;
  transition: color 0.2s;
  position: relative;
}
.nav-link:hover {
  color: #f8fafc;
}
.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #6366f1, #a78bfa);
  transition: width 0.2s;
}
.nav-link:hover::after {
  width: 100%;
}
</style>
