<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-hero py-20">
    <div class="text-center">
      <div class="text-8xl mb-6">404</div>
      <h1 class="text-2xl font-bold mb-4">{{ site.notFound404.title }}</h1>
      <p class="text-text-muted mb-8">{{ site.notFound404.message }}</p>
      <NuxtLink to="/" class="btn-primary">
        {{ site.notFound404.cta }}
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import site from '~~/config/site.json'
</script>
