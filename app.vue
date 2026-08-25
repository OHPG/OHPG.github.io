<template>
  <div class="app-shell min-h-screen font-sans">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<style>
html, body {
  background:
    radial-gradient(circle at 18% 18%, rgba(139, 92, 246, 0.24) 0%, transparent 28%),
    radial-gradient(circle at 82% 14%, rgba(6, 182, 212, 0.18) 0%, transparent 24%),
    radial-gradient(circle at 50% 84%, rgba(244, 114, 182, 0.14) 0%, transparent 30%),
    linear-gradient(135deg, #0f172a 0%, #1e1b4b 48%, #312e81 100%);
  color: #f0f0ff;
  margin: 0;
  padding: 0;
}

.app-shell {
  background:
    radial-gradient(circle at 20% 20%, rgba(139, 92, 246, 0.16) 0%, transparent 26%),
    radial-gradient(circle at 80% 20%, rgba(6, 182, 212, 0.12) 0%, transparent 22%),
    linear-gradient(135deg, rgba(15, 23, 42, 0.98) 0%, rgba(30, 27, 75, 0.9) 50%, rgba(49, 46, 129, 0.96) 100%);
}
</style>
