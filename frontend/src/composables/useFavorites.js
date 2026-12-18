import { computed, ref } from 'vue'
import { api } from '@/api'

const favoriteIds = ref(new Set())
const favoriteEntries = ref([])
const favoritesLoading = ref(false)
const favoritesError = ref('')
let hasLoaded = false

function clearFavorites() {
  favoriteIds.value = new Set()
  favoriteEntries.value = []
  favoritesError.value = ''
  hasLoaded = false
}

async function refreshFavorites({ silent = false } = {}) {
  if (!silent) favoritesLoading.value = true
  favoritesError.value = ''
  try {
    const entries = await api.favorites.list()
    favoriteEntries.value = entries
    favoriteIds.value = new Set(entries.map((item) => item.articleId))
    hasLoaded = true
  } catch (error) {
    if (error?.code === 'UNAUTHORIZED') {
      clearFavorites()
    } else {
      favoritesError.value = error?.message || '加载收藏失败'
    }
  } finally {
    if (!silent) favoritesLoading.value = false
  }
}

async function toggleFavorite(articleId) {
  const result = await api.favorites.toggle(articleId)
  const next = new Set(favoriteIds.value)
  if (result.favorited) next.add(articleId)
  else next.delete(articleId)
  favoriteIds.value = next
  // Refresh details in the background so "我的收藏" stays in sync.
  refreshFavorites({ silent: true })
  return result
}

export function useFavorites() {
  const favoriteCount = computed(() => favoriteIds.value.size)
  return {
    favoriteIds,
    favoriteEntries,
    favoritesLoading,
    favoritesError,
    favoriteCount,
    hasLoaded,
    clearFavorites,
    refreshFavorites,
    toggleFavorite,
    isFavorite: (articleId) => favoriteIds.value.has(articleId),
  }
}

export { clearFavorites, refreshFavorites, toggleFavorite }
