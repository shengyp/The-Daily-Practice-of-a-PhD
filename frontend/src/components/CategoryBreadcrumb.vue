<script setup>
import { computed } from 'vue'
import { getNodePath } from '@/api/taxonomy'

const props = defineProps({
  nodes: { type: Array, default: () => [] },
  nodeId: { type: String, default: '' },
})

const path = computed(() => {
  if (Array.isArray(props.nodes) && props.nodes.length) return props.nodes
  if (props.nodeId) return getNodePath(props.nodeId)
  return []
})
</script>

<template>
  <nav v-if="path.length" class="category-breadcrumb" aria-label="所属分类">
    <template v-for="(node, index) in path" :key="node.id || node.slug || index">
      <span v-if="index > 0" class="crumb-sep" aria-hidden="true"> / </span>
      <router-link
        :to="`/category/${node.slug || node.id}`"
        class="crumb-link"
        :title="`进入栏目：${node.name}`"
      >
        {{ node.name }}
      </router-link>
    </template>
  </nav>
</template>

<style scoped>
.category-breadcrumb {
  display: inline-flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0 1px;
  color: var(--color-text-muted);
  font-size: 12px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.crumb-link {
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: color var(--duration-fast);
}

.crumb-link:hover,
.crumb-link:focus-visible {
  color: var(--color-primary);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.crumb-sep {
  flex: none;
  margin: 0 4px;
  color: var(--color-text-muted);
}
</style>
