<script setup>
import { computed } from 'vue'
import CategoryBreadcrumb from './CategoryBreadcrumb.vue'

const props = defineProps({
  article: { type: Object, required: true },
})

const isTopic = computed(() => props.article?.scope === 'topic')
const topicSlug = computed(() => props.article?.topicSlug || '')
const topicName = computed(
  () => props.article?.topicName || props.article?.topicSlug || '专题',
)
</script>

<template>
  <router-link
    v-if="isTopic && topicSlug"
    :to="`/topic/${topicSlug}`"
    class="article-scope-topic"
    :title="`查看专题：${topicName}`"
  >
    <span class="article-scope-badge">专题</span>
    <span class="article-scope-name">{{ topicName }}</span>
  </router-link>
  <CategoryBreadcrumb v-else :nodes="article.categoryNodes || []" :node-id="article.nodeId" />
</template>

<style scoped>
.article-scope-topic {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #14508c;
  text-decoration: none;
  font-size: 12.5px;
  line-height: 1.5;
}

.article-scope-topic:hover .article-scope-name {
  text-decoration: underline;
}

.article-scope-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 7px;
  border-radius: 999px;
  border: 1px solid #f0c58b;
  background: #fff6e8;
  color: #a45c08;
  font-size: 11.5px;
  font-weight: 600;
  white-space: nowrap;
}

.article-scope-name {
  color: #14508c;
  white-space: nowrap;
}
</style>
