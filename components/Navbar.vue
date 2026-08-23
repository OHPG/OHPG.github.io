<template>
  <nav class="sticky top-0 z-50 glass-card border-b border-purple-500/20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-2">
          <img
            :src="site.logo"
            :alt="site.name"
            class="h-8 w-8 rounded-lg object-contain"
          />
          <span class="text-lg font-bold text-gradient hidden sm:inline">{{ site.name }}</span>
        </NuxtLink>

        <!-- 菜单按钮 -->
        <div class="relative">
          <button
            @click.stop="menuOpen = !menuOpen"
            @mouseenter="isDesktop && (menuOpen = true)"
            class="p-2 rounded-lg hover:bg-gray-800 transition-colors"
            data-menu-btn
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <!-- 菜单面板 -->
          <Transition name="menu">
            <div
              v-show="menuOpen"
              ref="menuPanel"
              @mouseleave="closeMenu"
              class="menu-panel"
            >
              <!-- 一级：应用 -->
              <div class="menu-section">
                <div class="section-header" @click="toggleSub('apps')">
                  <span class="section-title">{{ sectionAppsLabel }}</span>
                  <svg
                    class="section-arrow"
                    :class="{ open: subMenus.apps }"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                <Transition name="sub">
                  <div v-show="subMenus.apps" class="section-body">
                    <div class="app-grid">
                      <NuxtLink
                        v-for="app in apps"
                        :key="app.id"
                        :to="`/apps/${app.id}`"
                        class="app-grid-item"
                        @click="menuOpen = false"
                      >
                        <img
                          v-if="app.iconUrl"
                          :src="app.iconUrl"
                          :alt="app.name"
                          class="app-grid-icon"
                        />
                        <span v-else class="app-grid-emoji">{{ app.icon }}</span>
                        <span class="app-grid-name">{{ app.name }}</span>
                      </NuxtLink>
                    </div>
                  </div>
                </Transition>
              </div>

              <!-- 一级：关于我们 -->
              <div class="menu-section">
                <div class="section-header" @click="toggleSub('about')">
                  <span class="section-title">{{ sectionAboutLabel }}</span>
                  <svg
                    class="section-arrow"
                    :class="{ open: subMenus.about }"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                <Transition name="sub">
                  <ul v-show="subMenus.about" class="section-body about-list">
                    <li v-for="link in site.footer.legalLinks" :key="link.label">
                      <a :href="link.url" class="about-link" @click="menuOpen = false">
                        {{ link.label }}
                      </a>
                    </li>
                  </ul>
                </Transition>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import site from '@/config/site.json'
import apps from '@/config/apps.json'

const menuOpen = ref(false)
const menuPanel = ref<HTMLElement | null>(null)
const subMenus = ref({ apps: true, about: false })
const isDesktop = ref(process.client && window.innerWidth >= 768)

const sectionAppsLabel = site.nav.appsLabel
const sectionAboutLabel = site.nav.aboutLabel

function toggleSub(key: 'apps' | 'about') {
  subMenus.value[key] = !subMenus.value[key]
}

function closeMenu() {
  if (isDesktop.value) {
    menuOpen.value = false
  }
}

// 监听窗口大小变化
if (process.client) {
  window.addEventListener('resize', () => {
    isDesktop.value = window.innerWidth >= 768
  })
}

// 点击页面其他区域关闭菜单（仅移动端）
if (process.client) {
  document.addEventListener('click', (e: Event) => {
    if (!isDesktop.value && menuOpen.value) {
      const target = e.target as Node
      if (menuPanel.value && menuPanel.value.contains(target)) return
      if ((target as HTMLElement).closest('[data-menu-btn]')) return
      menuOpen.value = false
    }
  })
}
</script>

<style scoped>
/* 菜单面板 */
.menu-panel {
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 0;
  min-width: 320px;
  background: rgba(15, 23, 42, 0.97);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: var(--radius-lg);
  padding: 0.75rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}

@media (max-width: 767px) {
  .menu-panel {
    position: fixed;
    top: 64px;
    right: 0;
    left: 0;
    min-width: unset;
    border-radius: 0 0 var(--radius-lg) var(--radius-lg);
  }
}

/* 一级 section */
.menu-section {
  border-radius: var(--radius);
  overflow: hidden;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.6rem 0.75rem;
  border-radius: var(--radius);
  cursor: pointer;
  transition: background 0.2s;
}

.section-header:hover {
  background: rgba(139, 92, 246, 0.12);
}

.section-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-primary);
}

.section-arrow {
  width: 14px;
  height: 14px;
  color: #a78bfa;
  transition: transform 0.2s;
}

.section-arrow.open {
  transform: rotate(180deg);
}

/* 应用网格 */
.app-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  padding: 0.5rem;
}

.app-grid-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  padding: 0.6rem 0.4rem;
  border-radius: var(--radius);
  text-decoration: none;
  transition: all 0.2s;
  border: 1px solid transparent;
}

.app-grid-item:hover {
  background: rgba(139, 92, 246, 0.12);
  border-color: rgba(139, 92, 246, 0.3);
}

.app-grid-icon {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  object-fit: cover;
}

.app-grid-emoji {
  font-size: 1.5rem;
  line-height: 1;
}

.app-grid-name {
  font-size: 0.7rem;
  color: var(--text-muted);
  text-align: center;
  font-weight: 500;
}

/* 关于我们列表 */
.about-list {
  list-style: none;
  margin: 0;
  padding: 0.5rem;
}

.about-link {
  display: block;
  padding: 0.45rem 0.75rem;
  border-radius: var(--radius);
  font-size: 0.8rem;
  color: var(--text-muted);
  text-decoration: none;
  transition: all 0.2s;
}

.about-link:hover {
  background: rgba(139, 92, 246, 0.12);
  color: #a78bfa;
}

/* 过渡动画 */
.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.2s, transform 0.2s;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.sub-enter-active,
.sub-leave-active {
  transition: max-height 0.25s ease, opacity 0.2s;
  overflow: hidden;
}

.sub-enter-from,
.sub-leave-to {
  max-height: 0;
  opacity: 0;
}

.sub-enter-to,
.sub-leave-from {
  max-height: 500px;
  opacity: 1;
}
</style>
