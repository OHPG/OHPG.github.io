<template>
  <div class="screen-gallery">
    <!-- Tab 切换：手机 / 平板 -->
    <div v-if="tabs.length > 1" class="gallery-tabs" role="tablist">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        role="tab"
        :aria-selected="activeTab === tab.key"
        class="gallery-tab"
        :class="{ 'is-active': activeTab === tab.key }"
        @click="activeTab = tab.key"
      >
        <svg v-if="tab.key === 'phone'" class="label-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="6" y="2" width="12" height="20" rx="2" ry="2" stroke-width="2" />
          <line x1="12" y1="18" x2="12" y2="18.01" stroke-width="2" stroke-linecap="round" />
        </svg>
        <svg v-else class="label-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="16" rx="2" ry="2" stroke-width="2" />
          <line x1="12" y1="17" x2="12" y2="17.01" stroke-width="2" stroke-linecap="round" />
        </svg>
        <span>{{ tab.label }}</span>
      </button>
    </div>

    <section v-if="currentTab" class="gallery-section">
      <!-- 仅一类时保留标签提示 -->
      <div v-if="tabs.length === 1" class="section-label">
        <svg v-if="currentTab.key === 'phone'" class="label-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="6" y="2" width="12" height="20" rx="2" ry="2" stroke-width="2" />
          <line x1="12" y1="18" x2="12" y2="18.01" stroke-width="2" stroke-linecap="round" />
        </svg>
        <svg v-else class="label-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="16" rx="2" ry="2" stroke-width="2" />
          <line x1="12" y1="17" x2="12" y2="17.01" stroke-width="2" stroke-linecap="round" />
        </svg>
        <span>{{ currentTab.label }}</span>
      </div>
      <ClientOnly>
        <Carousel :key="currentTab.key" v-bind="currentTab.key === 'phone' ? phoneConfig : tabletConfig">
          <Slide v-for="(src, index) in currentTab.items" :key="index" :index="index">
            <div class="gallery-item">
              <div class="screen-frame" :class="currentTab.key === 'phone' ? 'phone-frame' : 'tablet-frame'">
                <img
                  :src="src"
                  :alt="`${currentTab.label} ${index + 1}`"
                  class="slide-image"
                  @error="handleImageError"
                />
              </div>
            </div>
          </Slide>
          <template #addons>
            <Navigation />
          </template>
        </Carousel>
      </ClientOnly>
    </section>
  </div>
</template>

<script setup lang="ts">
import 'vue3-carousel/carousel.css'
import site from '@/config/site.json'

const { Carousel, Slide, Navigation } = await import('vue3-carousel')

interface Screenshots {
  phone: string[]
  tablet: string[]
}

const props = defineProps<{
  screenshots: Screenshots
}>()

// 按是否有图生成 Tab，空的类别自动隐藏
const tabs = computed(() => {
  const list: Array<{ key: 'phone' | 'tablet'; label: string; items: string[] }> = []
  if (props.screenshots.phone?.length) {
    list.push({ key: 'phone', label: site.gallery.phoneLabel, items: props.screenshots.phone })
  }
  if (props.screenshots.tablet?.length) {
    list.push({ key: 'tablet', label: site.gallery.tabletLabel, items: props.screenshots.tablet })
  }
  return list
})

const activeTab = ref<'phone' | 'tablet'>(tabs.value[0]?.key ?? 'phone')

const currentTab = computed(
  () => tabs.value.find((t) => t.key === activeTab.value) ?? tabs.value[0]
)

const isMobile = () => process.client && window.innerWidth < 640

// 手机竖屏：单张更高，每屏少显示几张
const phoneConfig = {
  itemsToShow: isMobile() ? 1.4 : 2.2,
  itemsToScroll: 1,
  wrapAround: true,
  autoplay: 5000,
  pauseAutoplayOnHover: true,
  transition: 600,
  gap: isMobile() ? 10 : 16,
  snapAlign: 'center' as const,
}

// 平板横屏：单张更宽，每屏显示更少
const tabletConfig = {
  itemsToShow: isMobile() ? 1.1 : 1.8,
  itemsToScroll: 1,
  wrapAround: true,
  autoplay: 5000,
  pauseAutoplayOnHover: true,
  transition: 600,
  gap: isMobile() ? 12 : 16,
  snapAlign: 'center' as const,
}

function handleImageError(e: Event) {
  const target = e.target as HTMLImageElement
  target.style.display = 'none'
  const slideInner = target.parentElement
  if (slideInner && !slideInner.querySelector('.slide-fallback')) {
    const fallback = document.createElement('div')
    fallback.className = 'slide-fallback'
    fallback.textContent = site.gallery.fallbackLabel
    fallback.style.cssText = 'color: var(--text-muted); font-size: 0.75rem; opacity: 0.6;'
    slideInner.appendChild(fallback)
  }
}
</script>

<style scoped>
.screen-gallery {
  background: rgba(15, 23, 42, 0.5);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.5rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.gallery-section {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

/* ===== Tab 切换 ===== */
.gallery-tabs {
  display: inline-flex;
  align-self: flex-start;
  gap: 0.25rem;
  padding: 0.25rem;
  border-radius: 12px;
  background: rgba(30, 27, 75, 0.5);
  border: 1px solid var(--border);
}

.gallery-tab {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 0.9rem;
  border: none;
  border-radius: 9px;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.gallery-tab:hover {
  color: #c4b5fd;
}

.gallery-tab.is-active {
  background: rgba(139, 92, 246, 0.2);
  color: #e9e0ff;
}

.gallery-tab.is-active .label-icon {
  color: #c4b5fd;
}

.section-label {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: 500;
}

.label-icon {
  width: 16px;
  height: 16px;
  color: #a78bfa;
}

.gallery-item {
  padding: 0.25rem;
}

.screen-frame {
  border-radius: 12px;
  overflow: hidden;
  background: #0f172a;
  border: 1px solid var(--border);
}

/* 手机：竖屏 9:16 */
.phone-frame {
  aspect-ratio: 9 / 16;
  max-height: 420px;
  margin: 0 auto;
}

/* 平板：横屏 16:9 */
.tablet-frame {
  aspect-ratio: 16 / 9;
}

.slide-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.slide-fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}

:deep(.carousel__track) {
  will-change: transform;
}
</style>
