<template>
  <LegalDoc :source="content" />
</template>

<script setup lang="ts">
// 以纯文本形式导入 Markdown 原文（Vite 原生支持 ?raw）
import content from '~~/config/privacy.md?raw'
import site from '~~/config/site.json'

useHead({
  title: `隐私协议 - ${site.name}`
})
</script>
