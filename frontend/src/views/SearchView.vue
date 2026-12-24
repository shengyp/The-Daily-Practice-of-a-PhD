<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { api } from '@/api'
import ArticleScope from '@/components/ArticleScope.vue'
import EmptyState from '@/components/EmptyState.vue'
import HighlightText from '@/components/HighlightText.vue'
import Pagination from '@/components/Pagination.vue'
import StarButton from '@/components/StarButton.vue'
import SubmitterTag from '@/components/SubmitterTag.vue'

const route = useRoute()
const router = useRouter()

const PAGE_SIZE = 10
const quickKeywords = ['论文写作', '导师', '博士就业', '基金申请', '读博心态']

const keyword = ref('')
const keywordInput = ref('')
const rootId = ref('')
const year = ref('')
const source = ref('')
const page = ref(1)

const facets = ref({ roots: [], years: [], sources: [] })
const facetsLoading = ref(true)

const results = ref([])
const total = ref(0)
const totalPages = ref(1)
const loading = ref(false)
const error = ref('')
const searched = ref(false)

const recent = ref(api.getRecentSearches())

let requestSeq = 0

const activeQuery = computed(() => keyword.value.trim())
const hasCriteria = computed(
  () => !!activeQuery.value || !!rootId.value || !!year.value || !!source.value,
)
const sourceOptions = computed(() => {
  const list = facets.value.sources || []
  if (source.value && !list.some((item) => item.value === source.value)) {
    return [{ value: source.value, count: 0 }, ...list]
  }
  return list
})

async function loadFacets() {
  facetsLoading.value = true
  try {
    facets.value = await api.getSearchFacets()
  } catch (error) {
    facets.value = { roots: [], years: [], sources: [] }
  } finally {
    facetsLoading.value = false
  }
}

function readQueryString(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function syncFromRoute() {
  keyword.value = readQueryString(route.query.q)
  keywordInput.value = keyword.value
  rootId.value = readQueryString(route.query.root)
  year.value = readQueryString(route.query.year)
  source.value = readQueryString(route.query.source)
  page.value = Math.max(1, Number(route.query.page) || 1)
  if (keyword.value) {
    recent.value = api.addRecentSearch(keyword.value)
  }
  loadResults()
}

async function loadResults() {
  if (!hasCriteria.value) {
    requestSeq += 1
    searched.value = false
    loading.value = false
    error.value = ''
    results.value = []
    total.value = 0
    totalPages.value = 1
    return
  }
  const seq = ++requestSeq
  searched.value = true
  loading.value = true
  error.value = ''
  try {
    const result = await api.searchArticles({
      q: keyword.value.trim(),
      rootId: rootId.value,
      year: year.value,
      source: source.value,
      page: page.value,
      pageSize: PAGE_SIZE,
      sort: 'relevance',
    })
    if (seq !== requestSeq) return
    results.value = result.items
    total.value = result.total
    totalPages.value = result.totalPages
    page.value = result.page
  } catch (err) {
    if (seq !== requestSeq) return
    error.value = err?.message || '搜索失败，请稍后再试'
    results.value = []
  } finally {
    if (seq === requestSeq) loading.value = false
  }
}

function buildQuery(extra = {}) {
  const query = {}
  if (keyword.value.trim()) query.q = keyword.value.trim()
  if (rootId.value) query.root = rootId.value
  if (year.value) query.year = year.value
  if (source.value) query.source = source.value
  if (extra.page && extra.page > 1) query.page = String(extra.page)
  return { ...query, ...(extra.overrides || {}) }
}

function pushQuery(query) {
  router.push({ path: '/search', query })
}

function submitSearch() {
  keyword.value = keywordInput.value.trim()
  keywordInput.value = keyword.value
  if (keyword.value) recent.value = api.addRecentSearch(keyword.value)
  pushQuery(buildQuery({ page: 1 }))
}

function applyFilters() {
  pushQuery(buildQuery({ page: 1 }))
}

function resetFilters() {
  keyword.value = ''
  keywordInput.value = ''
  rootId.value = ''
  year.value = ''
  source.value = ''
  page.value = 1
  pushQuery({})
}

function quickSearch(word) {
  keywordInput.value = word
  submitSearch()
}

function changePage(nextPage) {
  pushQuery(buildQuery({ page: nextPage }))
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function clearRecent() {
  recent.value = api.clearRecentSearches()
}

watch(() => route.query, syncFromRoute, { immediate: true })
onMounted(loadFacets)
</script>

<template>
  <div class="page search-page">
    <div class="container">
      <header class="search-head">
        <h1 class="page-title">搜索文章</h1>
        <p class="search-subtitle">在标题、栏目、专题与投稿者中检索，找到此刻最需要的那一篇。</p>
      </header>

      <div class="notice notice-warning search-demo">
        <span aria-hidden="true">🧪</span>
        <span>检索由服务器执行，匹配标题、栏目路径、专题名称与投稿者显示名，支持词内最多跨 2 个字符的模糊匹配。</span>
      </div>

      <form class="search-box" role="search" @submit.prevent="submitSearch">
        <svg class="search-box-icon" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.2-3.2" />
        </svg>
        <label class="sr-only" for="search-page-input">搜索关键词</label>
        <input
          id="search-page-input"
          v-model="keywordInput"
          class="search-box-input"
          type="search"
          placeholder="输入关键词，例如「论文写作」「导师」"
          autocomplete="off"
        />
        <button type="submit" class="btn btn-primary search-box-btn">搜索</button>
      </form>

      <div class="filter-row">
        <div class="filter-item">
          <label class="filter-label" for="filter-root">大类</label>
          <select id="filter-root" v-model="rootId" class="select input-sm" @change="applyFilters">
            <option value="">全部大类</option>
            <option v-for="item in facets.roots" :key="item.id" :value="item.id">
              {{ item.name }}（{{ item.count }}）
            </option>
          </select>
        </div>
        <div class="filter-item">
          <label class="filter-label" for="filter-year">年份</label>
          <select id="filter-year" v-model="year" class="select input-sm" @change="applyFilters">
            <option value="">全部年份</option>
            <option v-for="item in facets.years" :key="item.value" :value="item.value">
              {{ item.value }}（{{ item.count }}）
            </option>
          </select>
        </div>
        <div class="filter-item filter-source">
          <label class="filter-label" for="filter-source">来源域名</label>
          <select id="filter-source" v-model="source" class="select input-sm" @change="applyFilters">
            <option value="">全部来源</option>
            <option v-for="item in sourceOptions" :key="item.value" :value="item.value">
              {{ item.value }}<template v-if="item.count">（{{ item.count }}）</template>
            </option>
          </select>
        </div>
        <div class="filter-item filter-sort">
          <label class="filter-label" for="filter-sort">排序</label>
          <select id="filter-sort" class="select input-sm" disabled title="排序方式将在后续版本支持">
            <option>相关度优先（演示）</option>
          </select>
        </div>
        <button
          v-if="hasCriteria"
          type="button"
          class="btn btn-sm btn-ghost filter-clear"
          @click="resetFilters"
        >
          清空筛选
        </button>
      </div>

      <div v-if="!hasCriteria" class="search-start">
        <div v-if="recent.length" class="recent-block">
          <div class="recent-head">
            <h2 class="recent-title">最近搜索</h2>
            <button type="button" class="btn btn-xs btn-ghost recent-clear" @click="clearRecent">清除记录</button>
          </div>
          <div class="recent-chips">
            <button
              v-for="word in recent"
              :key="word"
              type="button"
              class="recent-chip"
              @click="quickSearch(word)"
            >
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7.5V12l3 2" />
              </svg>
              {{ word }}
            </button>
          </div>
        </div>

        <div class="quick-block">
          <h2 class="recent-title">热门搜索</h2>
          <div class="recent-chips">
            <button
              v-for="word in quickKeywords"
              :key="word"
              type="button"
              class="recent-chip quick-chip"
              @click="quickSearch(word)"
            >
              {{ word }}
            </button>
          </div>
        </div>

        <div class="search-tips card">
          <div class="search-tips-icon" aria-hidden="true">🔎</div>
          <div>
            <h3>从哪开始？</h3>
            <p>输入你关心的主题，或用上方筛选按大类、年份和来源域名缩小范围。关键词匹配标题、栏目、专题与投稿者，并支持跳过最多 2 个字的模糊检索（例如输入「你的」可找到「你是我的…」）。</p>
          </div>
        </div>
      </div>

      <template v-else>
        <div class="result-summary">
          <div>
            <h2 class="result-title">搜索结果</h2>
            <p class="result-meta-line">
              <template v-if="activeQuery">
                关键词「<strong>{{ activeQuery }}</strong>」
              </template>
              <template v-else>全部文章</template>
              <template v-if="!loading && !error">
                · 共找到 <strong>{{ total }}</strong> 条
              </template>
            </p>
          </div>
          <span class="badge badge-neutral">每页 {{ PAGE_SIZE }} 条</span>
        </div>

        <div v-if="error" class="notice notice-danger result-error">
          <span>{{ error }}</span>
          <button type="button" class="btn btn-sm" @click="loadResults">重试</button>
        </div>

        <div v-else-if="loading" class="result-list card">
          <div v-for="index in 5" :key="index" class="result-skeleton">
            <div class="skeleton result-skeleton-title" :style="{ width: `${45 + ((index * 11) % 30)}%` }"></div>
            <div class="skeleton result-skeleton-url"></div>
            <div class="skeleton result-skeleton-meta"></div>
          </div>
        </div>

        <EmptyState
          v-else-if="results.length === 0"
          icon="🔍"
          title="没有找到相关文章"
          description="试试更换关键词，或者放宽筛选条件。当前为本地演示数据，结果尚未命中时可以清空筛选重新探索。"
        >
          <button type="button" class="btn btn-primary" @click="resetFilters">清空筛选</button>
        </EmptyState>

        <template v-else>
          <div class="result-list card">
            <ul>
              <li v-for="(article, index) in results" :key="article.id" class="result-row">
                <span class="result-index" aria-hidden="true">
                  {{ String((page - 1) * PAGE_SIZE + index + 1).padStart(2, '0') }}
                </span>
                <img
                  v-if="article.cover"
                  class="result-cover resource-cover"
                  :src="article.cover"
                  alt=""
                  loading="lazy"
                />
                <div class="result-main">
                  <div class="result-title-line">
                    <a
                      :href="article.url"
                      class="result-link-title"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <HighlightText :text="article.title" :query="activeQuery" />
                    </a>
                    <StarButton :article-id="article.id" :title="article.title" />
                  </div>
                  <p class="result-url" :title="article.url">
                    <span class="result-source">{{ article.source || '未知来源' }}</span>
                    <span class="result-url-text">
                      <HighlightText :text="article.url" :query="activeQuery" />
                    </span>
                  </p>
                  <div class="result-meta">
                    <span
                      class="resource-tag"
                      :class="article.resourceType === 'video' ? 'is-video' : 'is-article'"
                    >
                      {{ article.resourceType === 'video' ? '视频' : '文章' }}
                    </span>
                    <span v-if="article.date" class="result-date">{{ article.date }}</span>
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
                        class="result-extra"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {{ extra.type || '附件' }}
                      </a>
                    </template>
                  </div>
                </div>
              </li>
            </ul>
          </div>
          <Pagination
            :page="page"
            :total-pages="totalPages"
            :total="total"
            @change="changePage"
          />
        </template>
      </template>
    </div>
  </div>
</template>

<style scoped>
.search-page {
  padding-top: 28px;
}

.search-subtitle {
  margin-top: 6px;
  color: var(--color-text-secondary);
  font-size: 14px;
}

.search-demo {
  margin-top: 18px;
  align-items: center;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 16px;
  padding: 5px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-xs);
  transition: border-color var(--duration-fast), box-shadow var(--duration-fast);
}

.search-box:focus-within {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
}

.search-box-icon {
  flex: none;
  margin-left: 10px;
  color: var(--color-text-muted);
}

.search-box-input {
  flex: 1;
  min-width: 0;
  height: 42px;
  padding: 0 4px;
  border: 0;
  background: transparent;
  font-size: 15px;
  outline: none;
}

.search-box-input::placeholder {
  color: var(--color-text-muted);
}

.search-box-btn {
  flex: none;
  height: 42px;
  padding: 0 24px;
  border-radius: var(--radius-md);
}

.filter-row {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 14px;
}

.filter-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 150px;
}

.filter-source {
  flex: 1;
  min-width: 190px;
  max-width: 280px;
}

.filter-sort {
  min-width: 180px;
}

.filter-label {
  color: var(--color-text-secondary);
  font-size: 12px;
  font-weight: 550;
}

.filter-source .select {
  max-width: 100%;
}

.filter-clear {
  margin-bottom: 2px;
}

.search-start {
  margin-top: 34px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.recent-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 9px;
}

.recent-title {
  font-size: 14px;
  font-weight: 650;
  color: var(--color-text);
}

.quick-block .recent-title {
  margin-bottom: 9px;
}

.recent-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.recent-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-size: 13px;
  transition: border-color var(--duration-fast), background-color var(--duration-fast), color var(--duration-fast);
}

.recent-chip:hover {
  border-color: var(--color-primary-border);
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.quick-chip {
  border-style: dashed;
}

.recent-clear {
  color: var(--color-text-muted);
  font-size: 12px;
}

.btn-xs {
  min-height: 26px;
  padding: 2px 8px;
  font-size: 12px;
}

.search-tips {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 18px 20px;
  background: var(--color-bg-soft);
}

.search-tips-icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  font-size: 19px;
}

.search-tips h3 {
  font-size: 14px;
  font-weight: 650;
}

.search-tips p {
  margin-top: 4px;
  color: var(--color-text-secondary);
  font-size: 13px;
  line-height: 1.7;
}

.result-summary {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-top: 28px;
  margin-bottom: 12px;
}

.result-title {
  font-size: 18px;
  font-weight: 700;
}

.result-meta-line {
  margin-top: 4px;
  color: var(--color-text-secondary);
  font-size: 13px;
}

.result-meta-line strong {
  color: var(--color-text);
  font-weight: 650;
}

.result-error {
  justify-content: space-between;
  align-items: center;
}

.result-list {
  overflow: hidden;
}

.result-row {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px 18px;
  border-bottom: 1px solid var(--color-border);
  transition: background-color var(--duration-fast);
}

.result-row:last-child {
  border-bottom: none;
}

.result-row:hover {
  background: var(--color-bg-soft);
}

.result-index {
  flex: none;
  width: 26px;
  padding-top: 2px;
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.result-main {
  flex: 1;
  min-width: 0;
}

.result-title-line {
  display: flex;
  align-items: flex-start;
  gap: 4px;
  margin-left: -4px;
}

.result-link-title {
  flex: 1;
  min-width: 0;
  padding: 0 4px;
  color: var(--color-text);
  font-size: 15px;
  font-weight: 600;
  line-height: 1.55;
  word-break: break-word;
}

.result-link-title:hover {
  color: var(--color-primary);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.result-url {
  display: flex;
  align-items: baseline;
  gap: 7px;
  margin-top: 5px;
  color: var(--color-text-secondary);
  font-size: 12px;
  line-height: 1.5;
  min-width: 0;
}

.result-source {
  flex: none;
  color: var(--color-primary);
  font-weight: 600;
}

.result-url-text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--color-text-muted);
}

.result-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 7px;
  margin-top: 7px;
  font-size: 12px;
}

.result-date {
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
}

.result-path {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--color-text-muted);
  font-size: 11.5px;
}

.result-extra {
  padding: 1px 7px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-size: 11.5px;
}

.result-extra:hover {
  border-color: var(--color-primary-border);
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.result-skeleton {
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding: 17px 18px;
  border-bottom: 1px solid var(--color-border);
}

.result-skeleton:last-child {
  border-bottom: none;
}

.result-skeleton-title {
  height: 18px;
}

.result-skeleton-url {
  width: 68%;
  height: 11px;
}

.result-skeleton-meta {
  width: 44%;
  height: 11px;
}

@media (max-width: 767px) {
  .search-page {
    padding-top: 20px;
  }

  .search-box-btn {
    padding: 0 17px;
  }

  .filter-item {
    flex: 1 1 calc(50% - 6px);
    min-width: 0;
  }

  .filter-source,
  .filter-sort {
    flex: 1 1 100%;
    max-width: none;
    min-width: 0;
  }

  .filter-clear {
    width: 100%;
  }

  .result-row {
    padding: 14px 14px;
    gap: 8px;
  }

  .result-index {
    width: 20px;
    font-size: 11px;
  }

  .result-link-title {
    font-size: 14.5px;
  }

  .result-url {
    flex-direction: column;
    gap: 2px;
    align-items: flex-start;
  }

  .result-url-text {
    max-width: 100%;
  }

  .search-tips {
    padding: 15px;
  }

  .result-title-line {
    margin-left: -4px;
  }
}
</style>
