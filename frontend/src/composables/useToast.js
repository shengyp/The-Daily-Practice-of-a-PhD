import { ref } from 'vue'

const toasts = ref([])
let seq = 0

function remove(id) {
  const index = toasts.value.findIndex((item) => item.id === id)
  if (index >= 0) toasts.value.splice(index, 1)
}

function show(message, type = 'info', duration = 2800) {
  const id = ++seq
  toasts.value.push({ id, message, type })
  if (duration > 0) {
    window.setTimeout(() => remove(id), duration)
  }
  return id
}

export function useToast() {
  return {
    toasts,
    remove,
    toast: show,
    info: (message, duration) => show(message, 'info', duration),
    success: (message, duration) => show(message, 'success', duration),
    error: (message, duration) => show(message, 'error', duration || 3600),
  }
}
