import { computed, ref } from 'vue'
import { api } from '@/api'
import { clearFavorites, refreshFavorites } from './useFavorites'
import { openAuthModal } from './useAuthModal'

const currentUser = ref(null)
const initialized = ref(false)
let initPromise = null

async function initAuth() {
  if (!initPromise) {
    initPromise = (async () => {
      try {
        currentUser.value = await api.auth.me()
      } catch (error) {
        currentUser.value = null
      }
      initialized.value = true
      if (currentUser.value) {
        await refreshFavorites()
      }
    })()
  }
  return initPromise
}

async function login(payload) {
  const user = await api.auth.login(payload)
  currentUser.value = user
  initialized.value = true
  await refreshFavorites()
  return user
}

async function register(payload) {
  return api.auth.register(payload)
}

async function logout() {
  await api.auth.logout()
  currentUser.value = null
  clearFavorites()
}

async function updateProfile(payload) {
  const user = await api.profile.update(payload)
  currentUser.value = user
  return user
}

function setCurrentUser(user) {
  currentUser.value = user || null
}

export function useAuth() {
  const isLoggedIn = computed(() => !!currentUser.value)
  const isAdmin = computed(() => currentUser.value?.role === 'admin')
  return {
    currentUser,
    initialized,
    isLoggedIn,
    isAdmin,
    initAuth,
    login,
    register,
    logout,
    updateProfile,
    setCurrentUser,
  }
}

export function useAuthGate() {
  const auth = useAuth()
  function ensureAuth(action, options = {}) {
    if (auth.isLoggedIn.value) return action()
    openAuthModal({ ...options, onSuccess: action })
    return undefined
  }
  return { ensureAuth }
}

export { currentUser, initAuth, login, register, logout, updateProfile, setCurrentUser }
