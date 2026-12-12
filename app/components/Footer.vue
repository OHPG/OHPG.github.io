<template>
  <footer class="border-t border-purple-500/20 backdrop-blur-sm bg-indigo-950/40">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Brand -->
        <div class="md:col-span-1">
          <div class="flex items-center gap-2 mb-3">
            <img
              :src="site.logo"
              alt="OHPG"
              class="h-8 w-8 rounded-lg object-contain"
            />
            <span class="text-lg font-bold text-gradient">{{ site.name }}</span>
          </div>
          <p class="text-sm text-text-muted">
            {{ site.companyName }}
          </p>
        </div>

        <!-- 产品 -->
        <div>
          <h4 class="text-sm font-semibold text-gray-300 mb-3">{{ site.footer.columns.productsTitle }}</h4>
          <div v-if="apps.length <= 5" class="space-y-2">
            <NuxtLink v-for="app in apps" :key="app.id" :to="`/apps/${app.id}`" class="text-sm text-text-muted hover:text-brand-300 transition-colors">
              {{ app.name }}
            </NuxtLink>
          </div>
          <div v-else class="grid grid-cols-2 gap-x-4 gap-y-2">
            <NuxtLink v-for="app in apps" :key="app.id" :to="`/apps/${app.id}`" class="text-sm text-text-muted hover:text-brand-300 transition-colors">
              {{ app.name }}
            </NuxtLink>
          </div>
        </div>

        <!-- 法律 -->
        <div>
          <h4 class="text-sm font-semibold text-gray-300 mb-3">{{ site.footer.columns.legalTitle }}</h4>
          <ul class="space-y-2">
            <li v-for="link in site.footer.legalLinks" :key="link.label">
              <a :href="link.url" class="text-sm text-text-muted hover:text-brand-300 transition-colors">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- 社交 -->
        <div>
          <h4 class="text-sm font-semibold text-gray-300 mb-3">{{ site.footer.columns.socialTitle }}</h4>

          <!-- 二维码：横向排列 -->
          <div class="qr-row">
            <div
              class="qr-item"
              v-for="qr in qrs"
              :key="qr.name"
              @click="currentQr = qr"
              @mouseenter="showPopover(qr, $event)"
              @mouseleave="hoverQr = null"
            >
              <img :src="qr.url" :alt="qr.name" class="qr-thumb" />
              <span class="qr-caption">{{ qr.name }}</span>
            </div>
          </div>

          <!-- 社交链接图标 -->
          <div class="link-row">
            <a
              v-for="link in links"
              :key="link.name"
              :href="link.url"
              target="_blank"
              class="link-btn"
            >
              <svg v-if="link.name === 'GitHub'" class="link-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.093.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.59 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
              <svg v-if="link.name === 'Discord'" class="link-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
              <span class="link-label">{{ link.name }}</span>
            </a>
          </div>
        </div>
      </div>

      <div class="mt-8 pt-6 border-t border-purple-500/20 text-center text-sm text-text-muted">
        <p>{{ site.footer.copyright }}</p>
        <p class="mt-2">
          <a
            href="https://beian.miit.gov.cn"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-brand-300 transition-colors"
          >
            豫ICP备2026053550号
          </a>
        </p>
      </div>
    </div>

    <!-- 二维码弹窗 -->
    <Teleport to="body">
      <div
        v-if="currentQr"
        class="qr-overlay"
        @click.self="currentQr = null"
      >
        <div class="qr-modal">
          <button class="qr-close" @click="currentQr = null">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div class="qr-content">
            <img :src="currentQr.url" :alt="currentQr.name" class="qr-image" />
            <p class="qr-label">{{ currentQr.name }}</p>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- 悬停气泡：Teleport 到 body，避免被页脚层叠上下文裁剪/遮挡 -->
    <Teleport to="body">
      <div
        v-if="hoverQr"
        class="qr-hover-popover"
        :style="{ left: popoverPos.x + 'px', top: popoverPos.y + 'px' }"
      >
        <img :src="hoverQr.url" :alt="hoverQr.name" class="qr-popover-img" />
        <span class="qr-popover-caption">{{ hoverQr.name }}</span>
        <span class="qr-popover-arrow"></span>
      </div>
    </Teleport>
  </footer>
</template>

<script setup lang="ts">
import site from '~~/config/site.json'
import apps from '~~/config/apps.json'

const socialLinks = site.footer.socialLinks as Array<{ name: string; url: string; type: 'link' | 'qr' }>
const qrs = socialLinks.filter((s) => s.type === 'qr')
const links = socialLinks.filter((s) => s.type === 'link')

const currentQr = ref<{ name: string; url: string } | null>(null)

// 悬停气泡状态与定位（固定定位，相对视口）
const hoverQr = ref<{ name: string; url: string } | null>(null)
const popoverPos = ref({ x: 0, y: 0 })

function showPopover(qr: { name: string; url: string }, e: MouseEvent) {
  const el = e.currentTarget as HTMLElement
  const rect = el.getBoundingClientRect()
  // 水平居中于缩略图，垂直落在缩略图上方（气泡自身用 translate 向上偏移）
  popoverPos.value = {
    x: rect.left + rect.width / 2,
    y: rect.top,
  }
  hoverQr.value = qr
}
</script>

<style scoped>
/* 二维码横向排列 */
.qr-row {
  display: flex;
  gap: 0.75rem;
  justify-content: flex-start;
  flex-wrap: wrap;
  margin-bottom: 0.75rem;
}

@media (max-width: 767px) {
  .qr-row {
    justify-content: center;
  }
  .link-row {
    justify-content: center;
  }
}

.qr-item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  cursor: pointer;
}

/* 悬停气泡：Teleport 到 body，fixed 定位相对视口，坐标由 JS 给出 */
.qr-hover-popover {
  position: fixed;
  /* left/top 由内联 style 提供（缩略图上边缘中点）；
     再用 translate 水平居中、并整体上移到缩略图上方 */
  transform: translate(-50%, calc(-100% - 12px));
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  width: max-content;
  padding: 0.75rem;
  box-sizing: border-box;
  background: #1e1b4b;
  border: 1px solid rgba(139, 92, 246, 0.35);
  border-radius: 14px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
  pointer-events: none;
  z-index: 1000;
  animation: qr-pop-in 0.2s ease;
}

@keyframes qr-pop-in {
  from {
    opacity: 0;
    transform: translate(-50%, calc(-100% - 6px));
  }
  to {
    opacity: 1;
    transform: translate(-50%, calc(-100% - 12px));
  }
}

.qr-popover-img {
  width: 280px;
  height: 280px;
  border-radius: 12px;
  object-fit: cover;
  border: 3px solid rgba(139, 92, 246, 0.5);
}

.qr-popover-caption {
  font-size: 0.8rem;
  font-weight: 600;
  color: #f0f0ff;
}

/* 小箭头 */
.qr-popover-arrow {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 7px solid transparent;
  border-right: 7px solid transparent;
  border-top: 7px solid #1e1b4b;
}

/* 触屏设备无悬停，保留点击弹窗，隐藏气泡 */
@media (hover: none) {
  .qr-hover-popover {
    display: none !important;
  }
}

.qr-thumb {
  width: 80px;
  height: 80px;
  border-radius: 10px;
  object-fit: contain;
  background: #fff;
  border: 2px solid rgba(139, 92, 246, 0.3);
  transition: border-color 0.2s, transform 0.2s;
}

.qr-thumb:hover {
  border-color: rgba(139, 92, 246, 0.7);
  transform: scale(1.05);
}

.qr-caption {
  font-size: 0.7rem;
  color: #c4b5fd;
  font-weight: 500;
}

/* 链接图标行 */
.link-row {
  display: flex;
  gap: 0.5rem;
}

.link-btn {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 0.7rem;
  border-radius: 10px;
  background: rgba(30, 27, 75, 0.6);
  border: 1px solid rgba(139, 92, 246, 0.2);
  color: #c4b5fd;
  text-decoration: none;
  transition: all 0.2s;
  font-size: 0.75rem;
  font-weight: 500;
}

.link-btn:hover {
  background: rgba(139, 92, 246, 0.2);
  border-color: rgba(139, 92, 246, 0.5);
  color: #a78bfa;
}

.link-icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

/* 二维码弹窗 */
.qr-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.qr-modal {
  position: relative;
  background: #1e1b4b;
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 20px;
  padding: 2rem;
  max-width: 360px;
  width: 100%;
  animation: qr-in 0.3s ease;
}

@keyframes qr-in {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(10px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.qr-close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: none;
  background: rgba(139, 92, 246, 0.15);
  color: #a78bfa;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.qr-close:hover {
  background: rgba(139, 92, 246, 0.3);
  color: white;
}

.qr-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.qr-image {
  width: 280px;
  height: 280px;
  border-radius: 12px;
  object-fit: cover;
  border: 3px solid rgba(139, 92, 246, 0.5);
}

.qr-label {
  font-size: 1.05rem;
  font-weight: 600;
  color: #f0f0ff;
}
</style>
