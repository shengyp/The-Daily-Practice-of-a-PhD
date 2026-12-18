<script setup>
import { computed, ref } from 'vue'
import { useFavorites } from '@/composables/useFavorites'
import { useAuthGate } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'

const props = defineProps({
  articleId: { type: String, required: true },
  title: { type: String, default: '' },
  size: { type: String, default: 'md' },
})

const { favoriteIds, toggleFavorite } = useFavorites()
const { ensureAuth } = useAuthGate()
const toast = useToast()
const busy = ref(false)

const isFavorite = computed(() => favoriteIds.value.has(props.articleId))

async function doToggle() {
  if (busy.value) return
  busy.value = true
  try {
    const result = await toggleFavorite(props.articleId)
    toast.success(result.favorited ? '已加入收藏' : '已取消收藏', 1800)
  } catch (error) {
    if (error?.code !== 'UNAUTHORIZED') {
      toast.error(error?.message || '收藏操作失败，请稍后再试')
    }
  } finally {
    busy.value = false
  }
}

function handleClick(event) {
  event.preventDefault()
  event.stopPropagation()
  ensureAuth(doToggle)
}
</script>

<template>
  <button
    type="button"
    class="star-btn"
    :class="[`star-${size}`, { active: isFavorite, busy }]"
    :aria-pressed="isFavorite"
    :aria-label="isFavorite ? '取消收藏' : '收藏文章'"
    :title="isFavorite ? '取消收藏' : '收藏'"
    :disabled="busy"
    @click="handleClick"
  >
    <svg
      viewBox="0 0 24 24"
      :width="size === 'sm' ? 17 : 19"
      :height="size === 'sm' ? 17 : 19"
      :fill="isFavorite ? 'currentColor' : 'none'"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linejoin="round"
      stroke-linecap="round"
      aria-hidden="true"
    >
      <path d="M12 2.9l2.85 5.78 6.38.93-4.62 4.5 1.09 6.36L12 17.47l-5.7 3 1.09-6.36-4.62-4.5 6.38-.93L12 2.9z" />
    </svg>
  </button>
</template>

<style scoped>
.star-btn {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: var(--radius-pill);
  color: var(--color-text-muted);
  transition: color var(--duration-fast), background-color var(--duration-fast), transform var(--duration-fast);
}

.star-md {
  width: 34px;
  height: 34px;
}

.star-sm {
  width: 30px;
  height: 30px;
}

.star-btn:hover {
  background: var(--color-star-soft);
  color: var(--color-star);
}

.star-btn.active {
  color: var(--color-star);
}

.star-btn:active {
  transform: scale(0.92);
}

.star-btn.busy {
  opacity: 0.6;
}
</style>
