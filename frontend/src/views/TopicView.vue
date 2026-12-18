<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { api } from '@/api'
import ArticleRow from '@/components/ArticleRow.vue'
import EmptyState from '@/components/EmptyState.vue'
import Pagination from '@/components/Pagination.vue'
import SkeletonList from '@/components/SkeletonList.vue'

const route = useRoute()
const PAGE_SIZE = 20

const topic = ref(null)
const topicLoading = ref(true)
const topicError = ref('')
const notFound = ref(false)

const articles = ref([])
const articlesLoading = ref(false)
const articlesError = ref('')
const page = ref(1)
const total = ref(0)
const totalPages = ref(1)

const listTopRef = ref(null)
const isNotFound = computed(() => notFound.value || !topic.value)

async function loadTopic() {
  topicLoading.value = true
  topicError.value = ''
  notFound.value = false
  try {
    const result = await api.getTopicInfo(route.params.slug)
    if (!result) {
      notFound.value = true
      topic.value = null
      return
    }
    topic.value = result
  } catch (error) {
    topicError.value = error?.message || '专题信息加载失败'
  } finally {
    topicLoading.value = false
  }
}

async function loadArticles(targetPage = page.value) {
  if (!topic.value) return
  articlesLoading.value = true
  articlesError.value = ''
  try {
    const result = await api.getTopicArticles({
      slug: topic.value.slug,
      page: targetPage,
      pageSize: PAGE_SIZE,
    })
    articles.value = result.items
    page.value = result.page
    total.value = result.total
    totalPages.value = result.totalPages
  } catch (error) {
    articlesError.value = error?.message || '文章列表加载失败'
  } finally {
    articlesLoading.value = false
  }
}

async function loadAll() {
  page.value = 1
  articles.value = []
  total.value = 0
  totalPages.value = 1
  await loadTopic()
  if (notFound.value || !topic.value) return
  await loadArticles(1)
}

async function changePage(nextPage) {
  page.value = nextPage
  await loadArticles(nextPage)
  if (listTopRef.value) {
    const top = listTopRef.value.getBoundingClientRect().top + window.scrollY - 130
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
  }
}

watch(
  () => route.params.slug,
  () => {
    loadAll()
  },
)

onMounted(loadAll)
</script>

<template>
  <div class="container topic-page">
    <nav class="breadcrumb" aria-label="面包屑">
      <router-link to="/" class="crumb-link">首页</router-link>
      <span class="crumb-sep">/</span>
      <span class="crumb-current">专题</span>
      <template v-if="topic">
        <span class="crumb-sep">/</span>
        <span class="crumb-current">{{ topic.name }}</span>
      </template>
    </nav>

    <div v-if="topicLoading" class="topic-skeleton">
      <div class="skeleton topic-skeleton-icon"></div>
      <div class="topic-skeleton-body">
        <div class="skeleton topic-skeleton-title"></div>
        <div class="skeleton topic-skeleton-desc"></div>
        <div class="skeleton topic-skeleton-line"></div>
      </div>
    </div>

    <div v-else-if="topicError" class="notice notice-danger section-error">
      <span>{{ topicError }}</span>
      <button type="button" class="btn btn-sm" @click="loadAll">重试</button>
    </div>

    <EmptyState
      v-else-if="isNotFound"
      icon="🧭"
      title="专题不存在"
      description="这个专题可能已被移除或链接有误，可以回到首页继续浏览。"
    >
      <router-link to="/" class="btn btn-primary">返回首页</router-link>
    </EmptyState>

    <template v-else>
      <header class="topic-head">
        <span class="topic-icon" aria-hidden="true">{{ topic.icon || '✨' }}</span>
        <div class="topic-info">
          <h1 class="page-title">{{ topic.name }}</h1>
          <p v-if="topic.description" class="topic-desc">{{ topic.description }}</p>
          <p class="topic-meta">
            {{ topic.empty ? '内容整理中' : `共 ${topic.articleCount} 篇文章` }}
          </p>
        </div>
      </header>

      <section ref="listTopRef" class="article-section">
        <div class="article-head">
          <h2 class="section-title">文章列表</h2>
          <span v-if="total" class="article-head-count">共 {{ total }} 篇 · 第 {{ page }} / {{ totalPages }} 页</span>
        </div>

        <div v-if="articlesError" class="notice notice-danger section-error">
          <span>{{ articlesError }}</span>
          <button type="button" class="btn btn-sm" @click="loadArticles(page)">重试</button>
        </div>

        <div v-else-if="articlesLoading" class="card article-card">
          <SkeletonList :rows="8" />
        </div>

        <EmptyState
          v-else-if="articles.length === 0"
          icon="🗂️"
          :title="topic.empty ? '内容整理中' : '暂无内容'"
          description="这个专题的内容还在整理，可以先去看看其他专题。"
        >
          <router-link to="/" class="btn btn-primary">返回首页</router-link>
        </EmptyState>

        <template v-else>
          <div class="card article-card">
            <ul class="article-list">
              <ArticleRow
                v-for="(article, index) in articles"
                :key="article.id"
                :article="article"
                :index="(page - 1) * PAGE_SIZE + index + 1"
              />
            </ul>
          </div>
          <Pagination :page="page" :total-pages="totalPages" :total="total" @change="changePage" />
        </template>
      </section>
    </template>
  </div>
</template>

<style scoped>
.topic-page {
  padding-top: 22px;
  padding-bottom: 48px;
}

.breadcrumb {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
  color: var(--color-text-secondary);
  font-size: 13px;
}

.crumb-link {
  color: var(--color-text-secondary);
  transition: color var(--duration-fast);
}

.crumb-link:hover {
  color: var(--color-primary);
}

.crumb-sep {
  color: var(--color-border-strong);
  font-size: 12px;
}

.crumb-current {
  color: var(--color-text);
  font-weight: 550;
  max-width: 280px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.topic-head {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding-bottom: 22px;
  border-bottom: 1px solid var(--color-border);
}

.topic-icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-soft);
  font-size: 26px;
}

.topic-info {
  min-width: 0;
}

.topic-desc {
  margin-top: 6px;
  color: var(--color-text-secondary);
  font-size: 14px;
  line-height: 1.7;
}

.topic-meta {
  margin-top: 8px;
  color: var(--color-text-muted);
  font-size: 12.5px;
}

.article-section {
  margin-top: 28px;
  scroll-margin-top: 130px;
}

.article-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.article-head-count {
  color: var(--color-text-muted);
  font-size: 12.5px;
  font-variant-numeric: tabular-nums;
}

.article-card {
  overflow: hidden;
}

.article-list {
  display: block;
}

.section-error {
  justify-content: space-between;
  align-items: center;
}

.topic-skeleton {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding-bottom: 22px;
  border-bottom: 1px solid var(--color-border);
}

.topic-skeleton-icon {
  width: 52px;
  height: 52px;
  flex: none;
  border-radius: var(--radius-md);
}

.topic-skeleton-body {
  flex: 1;
  min-width: 0;
}

.topic-skeleton-title {
  width: 30%;
  height: 30px;
}

.topic-skeleton-desc {
  width: 56%;
  height: 14px;
  margin-top: 14px;
}

.topic-skeleton-line {
  width: 20%;
  height: 12px;
  margin-top: 12px;
}

@media (max-width: 600px) {
  .topic-page {
    padding-top: 16px;
  }

  .breadcrumb {
    margin-bottom: 14px;
    font-size: 12px;
    gap: 6px;
  }

  .topic-icon {
    width: 44px;
    height: 44px;
    font-size: 22px;
  }

  .topic-head {
    gap: 11px;
  }

  .topic-desc {
    font-size: 13px;
  }

  .article-section {
    margin-top: 22px;
  }
}
</style>
