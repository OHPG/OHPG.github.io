<template>
  <footer class="border-t border-purple-500/20 backdrop-blur-sm bg-indigo-950/40">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Brand -->
        <div class="md:col-span-1">
          <div class="flex items-center gap-2 mb-3">
            <div class="w-8 h-8 rounded-lg bg-gradient-accent flex items-center justify-center text-white font-bold text-sm">
              O
            </div>
            <span class="text-lg font-bold text-gradient">OHPG</span>
          </div>
          <p class="text-sm text-text-muted">
            {{ site.companyName }}
          </p>
        </div>

        <!-- 产品 -->
        <div>
          <h4 class="text-sm font-semibold text-gray-300 mb-3">产品</h4>
          <ul class="space-y-2">
            <li v-for="app in apps" :key="app.id">
              <NuxtLink :to="`/apps/${app.id}`" class="text-sm text-text-muted hover:text-brand-300 transition-colors">
                {{ app.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- 法律 -->
        <div>
          <h4 class="text-sm font-semibold text-gray-300 mb-3">法律</h4>
          <ul class="space-y-2">
            <li>
              <NuxtLink to="/privacy" class="text-sm text-text-muted hover:text-brand-300 transition-colors">
                隐私协议
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/terms" class="text-sm text-text-muted hover:text-brand-300 transition-colors">
                服务条款
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- 社交 -->
        <div>
          <h4 class="text-sm font-semibold text-gray-300 mb-3">关注我们</h4>
          <div class="flex gap-3">
            <template v-for="social in site.footer.socialLinks" :key="social.name">
              <a
                v-if="social.type === 'link'"
                :href="social.url"
                target="_blank"
                class="social-btn"
              >
                <span class="text-xs font-bold">{{ social.name[0] }}</span>
              </a>
              <button
                v-else
                @click="currentQr = social"
                class="social-btn social-qr"
              >
                <span class="text-xs">微</span>
              </button>
            </template>
          </div>
        </div>
      </div>

      <div class="mt-8 pt-6 border-t border-purple-500/20 text-center text-sm text-text-muted">
        {{ site.footer.copyright }}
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
            <p class="qr-hint">扫码关注公众号</p>
          </div>
        </div>
      </div>
    </Teleport>
  </footer>
</template>

<script setup lang="ts">
import site from '@/config/site.json'
import apps from '@/config/apps.json'

interface SocialLink {
  name: string
  url: string
  type: 'link' | 'qr'
}

const currentQr = ref<SocialLink | null>(null)
</script>

<style scoped>
.social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: rgba(30, 27, 75, 0.6);
  border: 1px solid rgba(139, 92, 246, 0.2);
  color: #c4b5fd;
  text-decoration: none;
  transition: all 0.2s;
  cursor: pointer;
}

.social-btn:hover {
  background: rgba(139, 92, 246, 0.2);
  border-color: rgba(139, 92, 246, 0.5);
  color: #a78bfa;
}

.social-qr {
  background: linear-gradient(135deg, #10b981, #059669);
  border-color: rgba(16, 185, 129, 0.5);
  color: white;
}

.social-qr:hover {
  background: linear-gradient(135deg, #059669, #047857);
  border-color: rgba(16, 185, 129, 0.7);
}

/* 弹窗 */
.qr-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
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
  max-width: 320px;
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
  width: 200px;
  height: 200px;
  border-radius: 12px;
  object-fit: cover;
  border: 3px solid rgba(16, 185, 129, 0.5);
}

.qr-label {
  font-size: 1rem;
  font-weight: 600;
  color: #f0f0ff;
}

.qr-hint {
  font-size: 0.8125rem;
  color: #c4b5fd;
}
</style>
