<script setup>
import { computed } from 'vue'

const props = defineProps({
  page: { type: Number, default: 1 },
  totalPages: { type: Number, default: 1 },
  total: { type: Number, default: null },
})
const emit = defineEmits(['change'])

const pages = computed(() => {
  const total = props.totalPages
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const current = props.page
  const wanted = new Set([1, total, current - 1, current, current + 1])
  if (current <= 4) {
    wanted.add(2)
    wanted.add(3)
    wanted.add(4)
    wanted.add(5)
  }
  if (current >= total - 3) {
    wanted.add(total - 1)
    wanted.add(total - 2)
    wanted.add(total - 3)
    wanted.add(total - 4)
  }
  const sorted = [...wanted].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b)
  const result = []
  sorted.forEach((p, index) => {
    if (index > 0 && p - sorted[index - 1] > 1) result.push('ellipsis-' + p)
    result.push(p)
  })
  return result
})

function go(target) {
  if (target < 1 || target > props.totalPages || target === props.page) return
  emit('change', target)
}
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="分页导航">
    <button type="button" class="page-btn page-arrow" :disabled="page <= 1" aria-label="上一页" @click="go(page - 1)">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M15 6l-6 6 6 6" />
      </svg>
      <span class="arrow-text">上一页</span>
    </button>
    <template v-for="item in pages" :key="item">
      <span v-if="typeof item === 'string'" class="page-ellipsis" aria-hidden="true">…</span>
      <button
        v-else
        type="button"
        class="page-btn"
        :class="{ active: item === page }"
        :aria-current="item === page ? 'page' : undefined"
        @click="go(item)"
      >
        {{ item }}
      </button>
    </template>
    <button type="button" class="page-btn page-arrow" :disabled="page >= totalPages" aria-label="下一页" @click="go(page + 1)">
      <span class="arrow-text">下一页</span>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 6l6 6-6 6" />
      </svg>
    </button>
    <span class="page-summary">第 {{ page }} / {{ totalPages }} 页<template v-if="total != null"> · 共 {{ total }} 条</template></span>
  </nav>
</template>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 6px;
  padding: 22px 0 4px;
}

.page-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-width: 34px;
  height: 34px;
  padding: 0 10px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-size: 13.5px;
  font-weight: 550;
  transition: border-color var(--duration-fast), background-color var(--duration-fast), color var(--duration-fast);
}

.page-btn:hover:not(:disabled) {
  border-color: var(--color-border-strong);
  background: var(--color-bg-soft);
  color: var(--color-text);
}

.page-btn.active {
  border-color: var(--color-primary);
  background: var(--color-primary);
  color: #fff;
}

.page-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.page-arrow {
  padding: 0 10px;
}

.page-ellipsis {
  padding: 0 2px;
  color: var(--color-text-muted);
  font-size: 13px;
}

.page-summary {
  width: 100%;
  text-align: center;
  color: var(--color-text-muted);
  font-size: 12.5px;
  margin-top: 2px;
}

@media (max-width: 600px) {
  .arrow-text {
    display: none;
  }
  .page-arrow {
    width: 34px;
    padding: 0;
  }
  .page-btn {
    min-width: 32px;
    height: 32px;
    padding: 0 8px;
  }
}
</style>
