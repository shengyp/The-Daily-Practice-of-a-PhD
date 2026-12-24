<script setup>
import { computed } from 'vue'
import ArticleScope from './ArticleScope.vue'
import StarButton from './StarButton.vue'
import SubmitterTag from './SubmitterTag.vue'

const props = defineProps({
  article: { type: Object, required: true },
  index: { type: Number, default: null },
  // Kept for backwards compatibility; the category breadcrumb is now always shown.
  showNodeLink: { type: Boolean, default: false },
  selectable: { type: Boolean, default: false },
  selected: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle-select'])

const isVideo = computed(() => props.article.resourceType === 'video')
const typeLabel = computed(() => (isVideo.value ? '视频' : '文章'))
</script>

<template>
  <li class="article-row" :class="{ 'is-selected': selectable && selected }">
    <label v-if="selectable" class="row-select" :title="selected ? '取消选择' : '选择这篇资源'">
      <input
        type="checkbox"
        :checked="selected"
        :aria-label="`选择 ${article.title}`"
        @change="emit('toggle-select', article.id)"
      />
    </label>
    <span v-if="index !== null" class="article-index" aria-hidden="true">
      {{ String(index).padStart(2, '0') }}
    </span>
    <img
      v-if="article.cover"
      class="article-cover resource-cover"
      :src="article.cover"
      alt=""
      loading="lazy"
    />
    <div class="article-main">
      <div class="article-title-line">
        <a
          :href="article.url"
          class="article-title"
          target="_blank"
          rel="noopener noreferrer"
          :title="article.title"
        >
          <span class="article-title-text">{{ article.title }}</span>
          <svg class="ext-icon" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2h4" />
          </svg>
        </a>
        <StarButton :article-id="article.id" :title="article.title" />
      </div>
      <div class="article-meta">
        <span class="resource-tag" :class="isVideo ? 'is-video' : 'is-article'">{{ typeLabel }}</span>
        <span v-if="article.date" class="article-date">{{ article.date }}</span>
        <span v-else class="article-date is-missing">日期未知</span>
        <span v-if="article.isSubmission" class="tag tag-gold">投稿收录</span>
        <SubmitterTag
          :submitter-id="article.submitterId || ''"
          :submitter-name="article.submitterName || ''"
          :submitter-anonymous="!!article.submitterAnonymous"
          :submitter-clickable="!!article.submitterClickable"
        />
        <ArticleScope :article="article" />
        <template v-if="article.extras && article.extras.length">
          <a
            v-for="(extra, extraIndex) in article.extras"
            :key="`${extra.url}-${extraIndex}`"
            :href="extra.url"
            class="extra-link"
            target="_blank"
            rel="noopener noreferrer"
            :title="extra.label || extra.type"
          >
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h4M14 3h7v7M10 14L21 3" />
            </svg>
            {{ extra.type || '附件' }}
          </a>
        </template>
      </div>
    </div>
  </li>
</template>

<style scoped>
.article-row {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 15px 18px;
  border-bottom: 1px solid var(--color-border);
  transition: background-color var(--duration-fast);
}

.article-row:last-child {
  border-bottom: none;
}

.article-row:hover {
  background: var(--color-bg-soft);
}

.article-row.is-selected {
  background: var(--color-primary-soft);
}

.row-select {
  flex: none;
  display: inline-flex;
  align-items: center;
  padding-top: 4px;
  cursor: pointer;
}

.row-select input {
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: var(--color-primary);
  cursor: pointer;
}

.article-index {
  flex: none;
  width: 26px;
  padding-top: 3px;
  color: var(--color-text-muted);
  font-size: 12.5px;
  font-variant-numeric: tabular-nums;
  font-family: var(--font-mono);
}

.article-main {
  flex: 1;
  min-width: 0;
}

.article-title-line {
  display: flex;
  align-items: flex-start;
  gap: 4px;
  margin-left: -4px;
}

.article-title {
  flex: 1;
  min-width: 0;
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  padding: 1px 4px;
  margin-top: -1px;
  color: var(--color-text);
  font-size: 15px;
  font-weight: 550;
  line-height: 1.55;
  word-break: break-word;
}

.article-title:hover {
  color: var(--color-primary);
}

.article-title-text {
  background-image: linear-gradient(transparent 92%, transparent 0);
}

.article-title:hover .article-title-text {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.ext-icon {
  flex: none;
  position: relative;
  top: -1px;
  color: var(--color-text-muted);
}

.article-title:hover .ext-icon {
  color: var(--color-primary);
}

.article-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 8px;
  margin-top: 6px;
  color: var(--color-text-secondary);
  font-size: 12.5px;
}

.article-date {
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
  margin-right: 2px;
}

.article-date.is-missing {
  font-style: italic;
}

.extra-link {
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
  transition: border-color var(--duration-fast), color var(--duration-fast), background-color var(--duration-fast);
}

.extra-link:hover {
  border-color: var(--color-primary-border);
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

@media (max-width: 600px) {
  .article-row {
    padding: 13px 14px;
    gap: 8px;
  }
  .article-index {
    width: 20px;
    font-size: 11.5px;
  }
  .article-title {
    font-size: 14.5px;
  }
}
</style>
