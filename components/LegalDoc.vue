<template>
  <div class="py-16">
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <article class="legal-doc" v-html="rendered" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { renderMarkdown } from '@/utils/markdown'

const props = defineProps<{
  /** Markdown 原文（以 ?raw 文本形式导入传入） */
  source: string
}>()

const rendered = computed(() => renderMarkdown(props.source))
</script>

<style scoped>
.legal-doc {
  color: var(--text);
  line-height: 1.8;
}

.legal-doc :deep(h1) {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border);
}

.legal-doc :deep(h2) {
  font-size: 1.4rem;
  font-weight: 600;
  margin-top: 2.5rem;
  margin-bottom: 1rem;
}

.legal-doc :deep(h3) {
  font-size: 1.1rem;
  font-weight: 600;
  margin-top: 1.75rem;
  margin-bottom: 0.75rem;
  color: var(--text);
}

.legal-doc :deep(p) {
  margin-bottom: 1rem;
  color: var(--text-muted);
}

.legal-doc :deep(ul),
.legal-doc :deep(ol) {
  margin: 0.5rem 0 1.25rem;
  padding-left: 1.5rem;
  color: var(--text-muted);
}

.legal-doc :deep(ul) {
  list-style: disc;
}

.legal-doc :deep(ol) {
  list-style: decimal;
}

.legal-doc :deep(li) {
  margin-bottom: 0.4rem;
}

.legal-doc :deep(strong) {
  color: var(--text);
  font-weight: 600;
}

.legal-doc :deep(hr) {
  margin: 2.5rem 0 1.5rem;
  border: none;
  border-top: 1px solid var(--border);
}
</style>
