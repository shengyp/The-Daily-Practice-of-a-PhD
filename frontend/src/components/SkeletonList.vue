<script setup>
defineProps({
  rows: { type: Number, default: 6 },
})
</script>

<template>
  <div class="skeleton-list" aria-hidden="true">
    <div v-for="index in rows" :key="index" class="skeleton-row">
      <div class="skeleton skeleton-index"></div>
      <div class="skeleton-main">
        <div class="skeleton skeleton-title" :style="{ width: `${52 + ((index * 13) % 34)}%` }"></div>
        <div class="skeleton skeleton-meta"></div>
      </div>
      <div class="skeleton skeleton-star"></div>
    </div>
  </div>
</template>

<style scoped>
.skeleton-list {
  display: flex;
  flex-direction: column;
}

.skeleton-row {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px 18px;
  border-bottom: 1px solid var(--color-border);
}

.skeleton-row:last-child {
  border-bottom: none;
}

.skeleton-index {
  width: 24px;
  height: 18px;
  margin-top: 2px;
  flex: none;
}

.skeleton-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.skeleton-title {
  height: 18px;
}

.skeleton-meta {
  width: 32%;
  height: 12px;
}

.skeleton-star {
  width: 22px;
  height: 22px;
  border-radius: var(--radius-pill);
  flex: none;
}

@media (max-width: 600px) {
  .skeleton-row {
    padding: 13px 14px;
  }
  .skeleton-meta {
    width: 54%;
  }
}
</style>
