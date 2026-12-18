<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { lockBody, unlockBody } from '@/composables/useBodyLock'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: '' },
  size: { type: String, default: 'md' },
  closeOnOverlay: { type: Boolean, default: true },
  hideClose: { type: Boolean, default: false },
  hideHeader: { type: Boolean, default: false },
})
const emit = defineEmits(['update:modelValue', 'close'])

const panelRef = ref(null)
let locked = false

function close() {
  emit('update:modelValue', false)
  emit('close')
}

function onOverlayClick() {
  if (props.closeOnOverlay) close()
}

function onKeydown(event) {
  if (event.key === 'Escape') {
    event.stopPropagation()
    close()
    return
  }
  if (event.key !== 'Tab' || !panelRef.value) return
  const focusable = [
    ...panelRef.value.querySelectorAll(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ].filter((el) => el.offsetParent !== null || el === document.activeElement)
  if (!focusable.length) {
    event.preventDefault()
    panelRef.value.focus()
    return
  }
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  if (event.shiftKey && (document.activeElement === first || document.activeElement === panelRef.value)) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

watch(
  () => props.modelValue,
  async (open) => {
    if (open && !locked) {
      locked = true
      lockBody()
      document.addEventListener('keydown', onKeydown)
      await nextTick()
      panelRef.value?.focus()
    } else if (!open && locked) {
      locked = false
      unlockBody()
      document.removeEventListener('keydown', onKeydown)
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  if (locked) {
    locked = false
    unlockBody()
    document.removeEventListener('keydown', onKeydown)
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="modelValue" class="modal-root">
        <div class="modal-overlay" @click="onOverlayClick"></div>
        <div
          ref="panelRef"
          class="modal-panel"
          :class="[`modal-${size}`, { 'no-header': hideHeader }]"
          role="dialog"
          aria-modal="true"
          :aria-label="title || '弹窗'"
          tabindex="-1"
        >
          <header v-if="!hideHeader" class="modal-head">
            <h2 class="modal-title">{{ title }}</h2>
            <button
              v-if="!hideClose"
              type="button"
              class="modal-close"
              aria-label="关闭弹窗"
              @click="close"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </header>
          <div class="modal-body">
            <slot />
          </div>
          <footer v-if="$slots.footer" class="modal-foot">
            <slot name="footer" />
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-root {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.modal-overlay {
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.38);
  backdrop-filter: blur(2px);
}

.modal-panel {
  position: relative;
  width: 100%;
  max-width: 520px;
  max-height: calc(100vh - 40px);
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-pop);
  outline: none;
}

.modal-sm {
  max-width: 420px;
}

.modal-lg {
  max-width: 680px;
}

.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 22px 12px;
}

.modal-title {
  font-size: 17px;
  font-weight: 700;
}

.modal-close {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-pill);
  color: var(--color-text-secondary);
  transition: background-color var(--duration-fast), color var(--duration-fast);
}

.modal-close:hover {
  background: var(--color-bg-muted);
  color: var(--color-text);
}

.no-header .modal-body {
  padding-top: 22px;
}

.modal-body {
  padding: 4px 22px 20px;
  overflow-y: auto;
}

.modal-foot {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 10px;
  padding: 14px 22px 18px;
  border-top: 1px solid var(--color-border);
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 180ms var(--ease-out);
}

.modal-enter-active .modal-panel,
.modal-leave-active .modal-panel {
  transition: transform 180ms var(--ease-out), opacity 180ms var(--ease-out);
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-panel,
.modal-leave-to .modal-panel {
  opacity: 0;
  transform: translateY(8px) scale(0.985);
}

@media (max-width: 600px) {
  .modal-root {
    padding: 12px;
    align-items: flex-end;
  }
  .modal-panel {
    max-height: calc(100vh - 24px);
  }
  .modal-head {
    padding: 16px 18px 10px;
  }
  .modal-body {
    padding: 4px 18px 18px;
  }
  .modal-foot {
    padding: 12px 18px 16px;
  }
}
</style>
