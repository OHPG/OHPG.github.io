<template>
  <div class="screen-gallery">
    <div class="gallery-header">
      <h3 class="text-lg font-semibold">产品截图</h3>
      <div class="gallery-controls">
        <button
          @click="prev"
          :disabled="activeIndex === 0"
          class="gallery-btn"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <span class="text-sm text-text-muted">
          {{ activeIndex + 1 }} / {{ screenshots.length }}
        </span>
        <button
          @click="next"
          :disabled="activeIndex === screenshots.length - 1"
          class="gallery-btn"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>

    <div class="gallery-main">
      <div
        class="gallery-slide"
        :class="{ active: index === activeIndex }"
        v-for="(src, index) in screenshots"
        :key="index"
      >
        <div class="slide-placeholder">
          <span class="text-4xl mb-2">{{ placeholderIcons[index] }}</span>
          <span class="text-xs text-text-muted">截图 {{ index + 1 }}</span>
        </div>
      </div>
    </div>

    <div class="gallery-thumbs">
      <div
        v-for="(src, index) in screenshots"
        :key="index"
        :class="['thumb', { active: index === activeIndex }]"
        @click="activeIndex = index"
      >
        <span class="text-xs">{{ placeholderIcons[index] }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  screenshots: string[]
}>()

const activeIndex = ref(0)

const placeholderIcons = ['🖥️', '📱', '🎬', '🎵', '📋']

function next() {
  if (activeIndex.value < props.screenshots.length - 1) {
    activeIndex.value++
  }
}

function prev() {
  if (activeIndex.value > 0) {
    activeIndex.value--
  }
}
</script>

<style scoped>
.screen-gallery {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
}

.gallery-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.gallery-controls {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.gallery-btn {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid var(--border);
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  color: var(--text-muted);
}

.gallery-btn:not(:disabled):hover {
  background: var(--bg-card-hover);
  color: var(--brand-300);
  border-color: rgba(99, 102, 241, 0.3);
}

.gallery-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.gallery-main {
  border-radius: var(--radius);
  overflow: hidden;
  background: #0a0b14;
  min-height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.gallery-slide {
  display: none;
  width: 100%;
  height: 200px;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

.gallery-slide.active {
  display: flex;
}

.slide-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-muted);
}

.gallery-thumbs {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
  overflow-x: auto;
  padding-bottom: 0.25rem;
}

.gallery-thumbs::-webkit-scrollbar {
  height: 4px;
}

.gallery-thumbs::-webkit-scrollbar-thumb {
  background: var(--border);
  border-radius: 2px;
}

.thumb {
  min-width: 56px;
  height: 40px;
  border-radius: 6px;
  border: 1px solid var(--border);
  background: var(--bg-card-hover);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  opacity: 0.5;
}

.thumb.active {
  border-color: var(--accent);
  opacity: 1;
  background: rgba(99, 102, 241, 0.15);
}
</style>
