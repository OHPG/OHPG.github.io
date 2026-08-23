<template>
  <div class="screen-gallery">
    <section class="gallery-section">
      <div class="section-label">
        <svg class="label-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="6" y="2" width="12" height="20" rx="2" ry="2" stroke-width="2" />
          <line x1="12" y1="18" x2="12" y2="18.01" stroke-width="2" stroke-linecap="round" />
        </svg>
        <span>{{ site.gallery.phoneLabel }}</span>
      </div>
      <ClientOnly>
        <Carousel v-bind="phoneConfig">
          <Slide v-for="(src, index) in props.screenshots.phone" :key="index" :index="index">
            <div class="gallery-item">
              <div class="screen-frame phone-frame">
                <img
                  :src="src"
                  :alt="`${site.gallery.phoneLabel} ${index + 1}`"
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
        <span>{{ site.gallery.tabletLabel }}</span>
      </div>
      <ClientOnly>
        <Carousel v-bind="tabletConfig">
          <Slide v-for="(src, index) in props.screenshots.tablet" :key="index" :index="index">
            <div class="gallery-item">
              <div class="screen-frame tablet-frame">
                <img
                  :src="src"
                  :alt="`${site.gallery.tabletLabel} ${index + 1}`"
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

.phone-frame {
  aspect-ratio: 9 / 16;
  max-height: 320px;
}

.tablet-frame {
  aspect-ratio: 3 / 2;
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
