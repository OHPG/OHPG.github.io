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
              <div
                class="screen-frame"
                :class="currentTab.key === 'phone' ? 'phone-frame' : 'tablet-frame'"
                @click="openLightbox(index)"
              >
                <img
                  :src="src"
                  :alt="`${currentTab.label} ${index + 1}`"
                  class="slide-image"
                  loading="lazy"
                  decoding="async"
                  @error="handleImageError"
                />
                <span class="zoom-hint" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="11" cy="11" r="7" />
                    <line x1="16.5" y1="16.5" x2="21" y2="21" stroke-linecap="round" />
                    <line x1="11" y1="8" x2="11" y2="14" stroke-linecap="round" />
                    <line x1="8" y1="11" x2="14" y2="11" stroke-linecap="round" />
                  </svg>
                </span>
              </div>
            </div>
          </Slide>
          <template #addons>
            <Navigation />
          </template>
        </Carousel>
      </ClientOnly>
    </section>

    <!-- 全屏灯箱：查看大图、左右切换 -->
    <Teleport to="body">
      <Transition name="lightbox-fade">
        <div
          v-if="lightboxOpen"
          class="lightbox"
          role="dialog"
          aria-modal="true"
          @click.self="closeLightbox"
        >
          <!-- 关闭 -->
          <button class="lb-btn lb-close" aria-label="关闭" @click="closeLightbox">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- 上一张 -->
          <button
            v-if="lightboxItems.length > 1"
            class="lb-btn lb-prev"
            aria-label="上一张"
            @click.stop="prevImage"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <!-- 大图 -->
          <div class="lb-stage" @click.self="closeLightbox">
            <img
              :key="lightboxIndex"
              :src="lightboxItems[lightboxIndex]"
              :alt="`${currentTab?.label ?? ''} ${lightboxIndex + 1}`"
              class="lb-image"
            />
          </div>

          <!-- 下一张 -->
          <button
            v-if="lightboxItems.length > 1"
            class="lb-btn lb-next"
            aria-label="下一张"
            @click.stop="nextImage"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <!-- 计数 -->
          <div v-if="lightboxItems.length > 1" class="lb-counter">
            {{ lightboxIndex + 1 }} / {{ lightboxItems.length }}
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import 'vue3-carousel/carousel.css'
import site from '~~/config/site.json'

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

const isMobile = () => import.meta.client && window.innerWidth < 640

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

// ===== 全屏灯箱 =====
const lightboxOpen = ref(false)
const lightboxIndex = ref(0)
const lightboxItems = ref<string[]>([])

function openLightbox(index: number) {
  lightboxItems.value = [...(currentTab.value?.items ?? [])]
  lightboxIndex.value = index
  lightboxOpen.value = true
}

function closeLightbox() {
  lightboxOpen.value = false
}

function nextImage() {
  if (!lightboxItems.value.length) return
  lightboxIndex.value = (lightboxIndex.value + 1) % lightboxItems.value.length
}

function prevImage() {
  if (!lightboxItems.value.length) return
  lightboxIndex.value =
    (lightboxIndex.value - 1 + lightboxItems.value.length) % lightboxItems.value.length
}

function onKeydown(e: KeyboardEvent) {
  if (!lightboxOpen.value) return
  if (e.key === 'Escape') closeLightbox()
  else if (e.key === 'ArrowRight') nextImage()
  else if (e.key === 'ArrowLeft') prevImage()
}

// 打开时锁定页面滚动并监听键盘
watch(lightboxOpen, (open) => {
  if (!import.meta.client) return
  document.body.style.overflow = open ? 'hidden' : ''
})

onMounted(() => {
  if (import.meta.client) window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  if (import.meta.client) {
    window.removeEventListener('keydown', onKeydown)
    document.body.style.overflow = ''
  }
})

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
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  background: #0f172a;
  border: 1px solid var(--border);
  cursor: zoom-in;
}

/* 悬停放大镜提示 */
.zoom-hint {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(4px);
  color: #e9e0ff;
  opacity: 0;
  transition: opacity 0.2s;
  pointer-events: none;
}

.zoom-hint svg {
  width: 16px;
  height: 16px;
}

.screen-frame:hover .zoom-hint {
  opacity: 1;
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

/* ===== 全屏灯箱 ===== */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2.5rem;
  background: rgba(2, 6, 23, 0.92);
  backdrop-filter: blur(6px);
}

.lb-stage {
  flex: 1;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
}

.lb-image {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
}

.lb-btn {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(30, 27, 75, 0.55);
  color: #f0f0ff;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s, transform 0.2s;
  z-index: 2;
}

.lb-btn:hover {
  background: rgba(139, 92, 246, 0.35);
  border-color: rgba(139, 92, 246, 0.6);
}

.lb-btn svg {
  width: 24px;
  height: 24px;
}

.lb-close {
  top: 1rem;
  right: 1rem;
  width: 44px;
  height: 44px;
  border-radius: 12px;
}

.lb-prev,
.lb-next {
  top: 50%;
  transform: translateY(-50%);
  width: 52px;
  height: 52px;
  border-radius: 50%;
}

.lb-prev { left: 1rem; }
.lb-next { right: 1rem; }

.lb-prev:hover,
.lb-next:hover {
  transform: translateY(-50%) scale(1.08);
}

.lb-counter {
  position: absolute;
  bottom: 1.25rem;
  left: 50%;
  transform: translateX(-50%);
  padding: 0.3rem 0.9rem;
  border-radius: 999px;
  background: rgba(30, 27, 75, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #e9e0ff;
  font-size: 0.85rem;
  font-weight: 500;
  letter-spacing: 0.5px;
}

/* 淡入淡出过渡 */
.lightbox-fade-enter-active,
.lightbox-fade-leave-active {
  transition: opacity 0.25s ease;
}

.lightbox-fade-enter-from,
.lightbox-fade-leave-to {
  opacity: 0;
}

@media (max-width: 640px) {
  .lightbox {
    padding: 1rem;
  }
  .lb-prev,
  .lb-next {
    width: 42px;
    height: 42px;
  }
  .lb-btn svg {
    width: 20px;
    height: 20px;
  }
}
</style>
