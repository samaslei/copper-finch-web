<script setup lang="ts">
import { onMounted } from 'vue'

const { initCookieConsent } = useCookieConsent()

onMounted(() => {
  initCookieConsent()
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <CookieNotice />
  <ManageCookiesModal />
</template>
