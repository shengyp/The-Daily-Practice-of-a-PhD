<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import AuthModal from '@/components/AuthModal.vue'
import ToastContainer from '@/components/ToastContainer.vue'

const route = useRoute()
const showSiteChrome = computed(() => !route.meta.adminLayout)
</script>

<template>
  <AppHeader v-if="showSiteChrome" />
  <main class="site-main">
    <router-view />
  </main>
  <AppFooter v-if="showSiteChrome" />
  <AuthModal />
  <ToastContainer />
</template>

<style scoped>
.site-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}
</style>
