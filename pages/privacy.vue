<template>
  <div class="py-16">
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="mb-12">
        <h1 class="text-3xl sm:text-4xl font-bold mb-3">隐私协议</h1>
        <p class="text-text-muted">
          我们非常重视您的隐私。本隐私协议说明我们如何收集、使用和存储您的信息。
        </p>
      </div>

      <div class="prose prose-invert max-w-none" v-html="renderedContent"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import privacyContent from '@/config/privacy.md?raw'

const renderedContent = computed(() => {
  return privacyContent
    .replace(/^##\s+(.+)$/gm, '<h2 class="section-heading">$1</h2>')
    .replace(/^###\s+(.+)$/gm, '<h3 class="subsection-heading">$1</h3>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
})
</script>

<style scoped>
.prose {
  color: var(--text-primary);
  font-size: 0.9375rem;
  line-height: 1.8;
}

.prose h2 {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-top: 2rem;
  margin-bottom: 0.75rem;
}

.prose h3 {
  font-size: 1.0625rem;
  font-weight: 500;
  color: var(--text-primary);
  margin-top: 1.25rem;
  margin-bottom: 0.5rem;
}

.prose p {
  margin-bottom: 1rem;
  color: var(--text-muted);
}

.prose li {
  margin-bottom: 0.5rem;
  color: var(--text-muted);
  padding-left: 1.5rem;
  position: relative;
}

.prose li::before {
  content: '•';
  color: var(--accent);
  position: absolute;
  left: 0;
}

.prose strong {
  color: var(--text-primary);
  font-weight: 500;
}
</style>
