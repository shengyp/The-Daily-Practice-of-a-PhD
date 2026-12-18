<script setup>
import { computed } from 'vue'

const props = defineProps({
  submitterId: { type: String, default: '' },
  submitterName: { type: String, default: '' },
  submitterAnonymous: { type: Boolean, default: false },
  submitterClickable: { type: Boolean, default: false },
})

const canLink = computed(
  () => !props.submitterAnonymous && props.submitterClickable && !!props.submitterId,
)
const label = computed(() => (props.submitterAnonymous ? '匿名' : props.submitterName))
</script>

<template>
  <router-link
    v-if="label && canLink"
    :to="{ name: 'user-profile', params: { id: submitterId } }"
    class="submitter-tag"
    :title="`查看投稿者 ${label} 的主页`"
  >
    {{ label }}
  </router-link>
  <span
    v-else-if="label"
    class="submitter-tag is-static"
    :class="{ 'is-anonymous': submitterAnonymous }"
  >
    {{ label }}
  </span>
</template>

<style scoped>
.submitter-tag {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 1px 7px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-size: 12px;
  line-height: 1.6;
  white-space: nowrap;
  text-decoration: none;
  transition: border-color var(--duration-fast), color var(--duration-fast), background-color var(--duration-fast);
}

a.submitter-tag:hover,
a.submitter-tag:focus-visible {
  border-color: var(--color-primary-border);
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.submitter-tag.is-static {
  color: var(--color-text-muted);
}

.submitter-tag.is-anonymous {
  font-style: italic;
}
</style>
