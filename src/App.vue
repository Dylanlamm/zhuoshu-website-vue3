<template>
  <div class="bg-grid"></div>
  <div class="bg-glow"></div>

  <ScrollProgress />

  <TheNavbar />

  <main>
    <router-view />
  </main>

  <TheFooter />

  <WeChatFloat />
</template>

<script setup>
import TheNavbar from '@/components/layout/TheNavbar.vue'
import TheFooter from '@/components/layout/TheFooter.vue'
import WeChatFloat from '@/components/layout/WeChatFloat.vue'
import ScrollProgress from '@/components/common/ScrollProgress.vue'
</script>
