import { ref } from 'vue'

const visible = ref(false)
const options = ref({ redirect: '', onSuccess: null, message: '', initialTab: 'login' })

function openAuthModal(opts = {}) {
  options.value = {
    redirect: opts.redirect || '',
    onSuccess: typeof opts.onSuccess === 'function' ? opts.onSuccess : null,
    message: opts.message || '',
    initialTab: opts.initialTab === 'register' ? 'register' : 'login',
  }
  visible.value = true
}

function closeAuthModal() {
  visible.value = false
}

function resetAuthModal() {
  visible.value = false
  options.value = { redirect: '', onSuccess: null, message: '', initialTab: 'login' }
}

export function useAuthModal() {
  return { visible, options, openAuthModal, closeAuthModal, resetAuthModal }
}

export { openAuthModal, closeAuthModal, resetAuthModal }
