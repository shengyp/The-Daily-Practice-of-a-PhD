<script setup>
defineProps({
  icon: { type: String, default: '🗂️' },
  title: { type: String, default: '暂无内容' },
  description: { type: String, default: '' },
  compact: { type: Boolean, default: false },
})
</script>

<template>
  <div class="empty-state" :class="{ compact }">
    <div class="empty-icon" aria-hidden="true">{{ icon }}</div>
    <h3 class="empty-title">{{ title }}</h3>
    <p v-if="description" class="empty-desc">{{ description }}</p>
    <div v-if="$slots.default" class="empty-action">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 56px 24px;
  border: 1px dashed var(--color-border-strong);
  border-radius: var(--radius-lg);
  background: var(--color-bg-soft);
}

.empty-state.compact {
  padding: 32px 18px;
}

.empty-icon {
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  font-size: 24px;
}

.empty-title {
  font-size: 16px;
  font-weight: 650;
  color: var(--color-text);
}

.empty-desc {
  max-width: 420px;
  margin-top: 6px;
  color: var(--color-text-secondary);
  font-size: 13.5px;
  line-height: 1.7;
}

.empty-action {
  margin-top: 16px;
}
</style>
