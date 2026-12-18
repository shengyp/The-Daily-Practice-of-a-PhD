<script setup>
import BaseModal from './BaseModal.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: '请确认' },
  message: { type: String, default: '' },
  confirmText: { type: String, default: '确认' },
  cancelText: { type: String, default: '取消' },
  tone: { type: String, default: 'primary' },
  loading: { type: Boolean, default: false },
})
const emit = defineEmits(['update:open', 'confirm', 'cancel'])

function cancel() {
  if (props.loading) return
  emit('update:open', false)
  emit('cancel')
}
</script>

<template>
  <BaseModal
    :model-value="open"
    :title="title"
    size="sm"
    :close-on-overlay="!loading"
    @update:model-value="emit('update:open', $event)"
  >
    <p class="confirm-message">{{ message }}</p>
    <template #footer>
      <button type="button" class="btn btn-ghost" :disabled="loading" @click="cancel">
        {{ cancelText }}
      </button>
      <button
        type="button"
        class="btn"
        :class="tone === 'danger' ? 'btn-danger-solid' : 'btn-primary'"
        :disabled="loading"
        @click="emit('confirm')"
      >
        {{ loading ? '处理中…' : confirmText }}
      </button>
    </template>
  </BaseModal>
</template>

<style scoped>
.confirm-message {
  color: var(--color-text-secondary);
  font-size: 14px;
  line-height: 1.7;
  white-space: pre-line;
}
</style>
