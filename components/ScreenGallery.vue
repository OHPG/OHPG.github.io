<template>
  <div class="screen-gallery">
    <!-- 设备切换 -->
    <div class="device-tabs">
      <button
        :class="['device-tab', { active: deviceType === 'phone' }]"
        @click="deviceType = 'phone'"
      >
        <svg class="device-icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="6" y="2" width="12" height="20" rx="2" ry="2" stroke-width="2" />
          <line x1="12" y1="18" x2="12" y2="18.01" stroke-width="2" stroke-linecap="round" />
        </svg>
        <span>手机</span>
      </button>
      <button
        :class="['device-tab', { active: deviceType === 'tablet' }]"
        @click="deviceType = 'tablet'"
      >
        <svg class="device-icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="16" rx="2" ry="2" stroke-width="2" />
          <line x1="12" y1="17" x2="12" y2="17.01" stroke-width="2" stroke-linecap="round" />
        </svg>
        <span>平板</span>
      </button>
    </div>

    <!-- 主展示区 -->
    <div class="gallery-main">
      <!-- 设备外框 -->
      <div :class="['device-frame', deviceType]">
        <div class="device-notch" v-if="deviceType === 'phone'"></div>
        <div class="device-screen">
          <div class="slide-inner">
            <img
              :src="currentImages[currentIndex]"
              :alt="`截图 ${currentIndex + 1}`"
              class="slide-image"
              @error="handleImageError"
            />
          </div>
        </div>
      </div>

      <!-- 切换控制 -->
      <div class="gallery-controls">
        <button
          @click="prev"
          :disabled="currentIndex === 0"
          class="nav-btn"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <span class="page-indicator">
          {{ currentIndex + 1 }} / {{ currentImages.length }}
        </span>
        <button
          @click="next"
          :disabled="currentIndex === currentImages.length - 1"
          class="nav-btn"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>

    <!-- 缩略图 -->
    <div class="gallery-thumbs">
      <div
        v-for="(src, index) in currentImages"
        :key="index"
        :class="['thumb', { active: index === currentIndex }]"
        @click="currentIndex = index"
      >
        <img :src="src" :alt="`缩略图 ${index + 1}`" class="thumb-image" @error.stop />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Screenshots {
  phone: string[]
  tablet: string[]
}

const props = defineProps<{
  screenshots: Screenshots
}>()

const deviceType = ref<'phone' | 'tablet'>('phone')
const currentIndex = ref(0)

const currentImages = computed(() => {
  return props.screenshots[deviceType.value]
})

// 切换设备时重置索引
watch(deviceType, () => {
  currentIndex.value = 0
})

function handleImageError(e: Event) {
  // 图片加载失败时显示占位文字
  const target = (e.target as HTMLImageElement)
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

function next() {
  if (currentIndex.value < currentImages.value.length - 1) {
    currentIndex.value++
  }
}

function prev() {
  if (currentIndex.value > 0) {
    currentIndex.value--
  }
}
</script>

<style scoped>
.screen-gallery {
  background: rgba(15, 23, 42, 0.5);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.25rem;
}

/* 设备切换 Tab */
.device-tabs {
  display: inline-flex;
  background: rgba(15, 23, 42, 0.6);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 3px;
  gap: 2px;
  margin-bottom: 1rem;
}

.device-tab {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.9rem;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.device-tab.active {
  background: rgba(139, 92, 246, 0.25);
  color: #e9e0ff;
  box-shadow: 0 2px 8px rgba(139, 92, 246, 0.2);
}

.device-icon-svg {
  width: 16px;
  height: 16px;
}

/* 主展示区 */
.gallery-main {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

/* 设备外框 */
.device-frame {
  display: flex;
  align-items: center;
  justify-content: center;
}

.device-frame.phone {
  width: 200px;
}

.device-frame.tablet {
  width: 320px;
}

.device-frame.phone .device-screen {
  width: 160px;
  height: 320px;
  border-radius: 24px;
  border: 3px solid #2d2b55;
  background: #0a0b14;
  overflow: hidden;
  position: relative;
  box-shadow:
    0 0 0 1px rgba(139, 92, 246, 0.15),
    0 12px 40px rgba(0, 0, 0, 0.4);
}

.device-frame.tablet .device-screen {
  width: 280px;
  height: 200px;
  border-radius: 16px;
  border: 3px solid #2d2b55;
  background: #0a0b14;
  overflow: hidden;
  position: relative;
  box-shadow:
    0 0 0 1px rgba(139, 92, 246, 0.15),
    0 12px 40px rgba(0, 0, 0, 0.4);
}

.device-notch {
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 4px;
  border-radius: 2px;
  background: #1e1b4b;
  z-index: 2;
}

.slide-inner {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.slide-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 切换控制 */
.gallery-controls {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.nav-btn {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid var(--border);
  background: rgba(15, 23, 42, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  color: var(--text-muted);
}

.nav-btn:not(:disabled):hover {
  background: rgba(139, 92, 246, 0.2);
  color: #c4b5fd;
  border-color: rgba(99, 102, 241, 0.3);
}

.nav-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.page-indicator {
  font-size: 0.8rem;
  color: var(--text-muted);
  min-width: 48px;
  text-align: center;
}

/* 缩略图 */
.gallery-thumbs {
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  padding-bottom: 0.25rem;
  justify-content: center;
}

.gallery-thumbs::-webkit-scrollbar {
  height: 3px;
}

.gallery-thumbs::-webkit-scrollbar-thumb {
  background: var(--border);
  border-radius: 2px;
}

.thumb {
  min-width: 48px;
  height: 36px;
  border-radius: 6px;
  border: 1px solid var(--border);
  background: rgba(15, 23, 42, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  opacity: 0.5;
}

.thumb.active {
  border-color: #8b5cf6;
  opacity: 1;
  background: rgba(139, 92, 246, 0.15);
  box-shadow: 0 0 8px rgba(139, 92, 246, 0.3);
}

.thumb-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 5px;
}
</style>
