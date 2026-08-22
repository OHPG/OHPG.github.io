<template>
  <div class="screen-gallery">
    <section class="gallery-section">
      <div class="section-label">
        <svg class="label-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="6" y="2" width="12" height="20" rx="2" ry="2" stroke-width="2" />
          <line x1="12" y1="18" x2="12" y2="18.01" stroke-width="2" stroke-linecap="round" />
        </svg>
        <span>手机截图</span>
      </div>
      <ClientOnly>
        <Carousel v-bind="phoneConfig">
          <Slide v-for="(src, index) in props.screenshots.phone" :key="index" :index="index">
            <div class="gallery-item">
              <div class="screen-frame phone-frame">
                <img
                  :src="src"
                  :alt="`手机截图 ${index + 1}`"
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

    <section class="gallery-section">
      <div class="section-label">
        <svg class="label-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="16" rx="2" ry="2" stroke-width="2" />
          <line x1="12" y1="17" x2="12" y2="17.01" stroke-width="2" stroke-linecap="round" />
        </svg>
        <span>平板截图</span>
      </div>
      <ClientOnly>
        <Carousel v-bind="tabletConfig">
          <Slide v-for="(src, index) in props.screenshots.tablet" :key="index" :index="index">
            <div class="gallery-item">
              <div class="screen-frame tablet-frame">
                <img
                  :src="src"
                  :alt="`平板截图 ${index + 1}`"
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

const { Carousel, Slide, Navigation } = await import('vue3-carousel')

interface Screenshots {
  phone: string[]
  tablet: string[]
}

const props = defineProps<{
  screenshots: Screenshots
}>()

// 手机竖屏图 9:16，平板横屏图 3:2
// 各用固定尺寸，手机/PC 通过 CSS 缩放

const isMobile = () => process.client && window.innerWidth < 640

const phoneConfig = {
  itemsToShow: isMobile() ? 1.5 : 3,
  itemsToScroll: 1,
  wrapAround: true,
  autoplay: 5000,
  pauseAutoplayOnHover: true,
  transition: 600,
  gap: isMobile() ? 10 : 16,
  snapAlign: 'center' as const,
}

const tabletConfig = {
  itemsToShow: isMobile() ? 1.3 : 2.5,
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
    fallback.textContent = '截图'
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

.section-label {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: #a78bfa;
}

.label-icon {
  width: 16px;
  height: 16px;
}

/* Carousel 容器 */
:deep(.carousel) {
  width: 100%;
  padding: 0.5rem 0 0.75rem;
  overflow: visible;
  position: relative;
}

:deep(.carousel__viewport) {
  overflow: hidden;
}

:deep(.carousel__track) {
  display: flex;
  gap: 16px;
}

:deep(.carousel__slide) {
  padding: 0.25rem;
  transition: opacity 0.5s ease, transform 0.5s ease;
  opacity: 0.35;
  transform: scale(0.82);
  display: flex;
  align-items: center;
  justify-content: center;
  list-style: none;
}

:deep(.carousel__slide--active) {
  opacity: 1;
  transform: scale(1);
}

:deep(.carousel__slide--visible) {
  opacity: 0.7;
  transform: scale(0.92);
}

.gallery-item {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 外框 */
.screen-frame {
  border-radius: 16px;
  border: 2px solid #2d2b55;
  background: #0a0b14;
  box-shadow:
    0 0 0 1px rgba(139, 92, 246, 0.15),
    0 12px 40px rgba(0, 0, 0, 0.5);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.4s ease;
}

:deep(.carousel__slide--active) .screen-frame {
  border-color: rgba(139, 92, 246, 0.5);
  box-shadow:
    0 0 0 1px rgba(139, 92, 246, 0.25),
    0 16px 48px rgba(139, 92, 246, 0.2),
    0 24px 60px rgba(0, 0, 0, 0.5);
}

/* Phone 竖屏 9:16 */
.phone-frame {
  width: 120px;
  height: 213px;
}

@media (min-width: 640px) {
  .phone-frame {
    width: 140px;
    height: 249px;
  }
}

/* Tablet 横屏 3:2 */
.tablet-frame {
  width: 270px;
  height: 180px;
}

@media (min-width: 640px) {
  .tablet-frame {
    width: 320px;
    height: 213px;
  }
}

.slide-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

:deep(.carousel__prev),
:deep(.carousel__next) {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: rgba(15, 23, 42, 0.8);
  color: var(--text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  z-index: 10;
}

:deep(.carousel__prev) {
  left: 4px;
}

:deep(.carousel__next) {
  right: 4px;
}

:deep(.carousel__prev:hover),
:deep(.carousel__next:hover) {
  background: rgba(139, 92, 246, 0.2);
  color: #c4b5fd;
  border-color: rgba(99, 102, 241, 0.4);
}

:deep(.carousel__prev svg),
:deep(.carousel__next svg) {
  width: 16px;
  height: 16px;
}

:deep(.carousel__pagination) {
  display: none;
}
</style>
