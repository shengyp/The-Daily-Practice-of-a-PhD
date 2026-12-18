<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { api } from '@/api'
import ArticleRow from '@/components/ArticleRow.vue'
import EmptyState from '@/components/EmptyState.vue'
import Pagination from '@/components/Pagination.vue'
import SkeletonList from '@/components/SkeletonList.vue'
import { useAuth } from '@/composables/useAuth'
import { useAuthGate } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'

const route = useRoute()
const { currentUser } = useAuth()
const { ensureAuth } = useAuthGate()
const toast = useToast()

const PAGE_SIZE = 20

const info = ref(null)
const infoLoading = ref(true)
const infoError = ref('')
const notFound = ref(false)

const articles = ref([])
const articlesLoading = ref(false)
const articlesError = ref('')
const page = ref(1)
const total = ref(0)
const totalPages = ref(1)

const subscription = ref({
  authenticated: false,
  leafIds: [],
  channel: 'email',
  email: '',
  phone: '',
  contact: '',
})
const subBusy = ref(false)

const listTopRef = ref(null)

const node = computed(() => info.value?.node || null)
const leafIds = computed(() => info.value?.leafIds || [])
const currentLeafSet = computed(() => new Set(subscription.value.leafIds || []))
const subscribedCount = computed(
  () => leafIds.value.filter((id) => currentLeafSet.value.has(id)).length,
)
const allSubscribed = computed(
  () => leafIds.value.length > 0 && subscribedCount.value === leafIds.value.length,
)
const isPartial = computed(
  () => subscribedCount.value > 0 && subscribedCount.value < leafIds.value.length,
)
const subscribeLabel = computed(() => {
  if (allSubscribed.value) return '已订阅本栏目'
  if (!currentUser.value) return '订阅本栏目'
  return '订阅本栏目'
})
const subscribeHint = computed(() => {
  if (!currentUser.value) return '登录后可订阅栏目；后台接入后，栏目更新会按你选择的方式通知。'
  if (allSubscribed.value) {
    return `已订阅本栏目全部 ${leafIds.value.length} 个末级栏目，可在「我的订阅」中调整。`
  }
  if (isPartial.value) {
    return `已订阅 ${subscribedCount.value} / ${leafIds.value.length} 个末级栏目，点击补全订阅。后台接入后生效。`
  }
  return '订阅后会按末级栏目记录，可在「我的订阅」中调整通知方式。后台接入后生效。'
})

async function loadInfo() {
  infoLoading.value = true
  infoError.value = ''
  notFound.value = false
  const slug = route.params.slug
  try {
    const result = await api.getCategoryInfo(slug)
    if (!result) {
      notFound.value = true
      info.value = null
      return
    }
    info.value = result
  } catch (error) {
    infoError.value = error?.message || '栏目信息加载失败'
  } finally {
    infoLoading.value = false
  }
}

async function loadArticles(targetPage = page.value) {
  if (!info.value) return
  articlesLoading.value = true
  articlesError.value = ''
  try {
    const result = await api.getArticles({
      nodeId: info.value.node.id,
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

async function loadSubscription() {
  if (!currentUser.value) {
    subscription.value = {
      authenticated: false,
      leafIds: [],
      channel: 'email',
      email: '',
      phone: '',
      contact: '',
    }
    return
  }
  try {
    subscription.value = await api.subscriptions.get()
  } catch (error) {
    // Keep the local snapshot; the subscribe action will surface real errors.
  }
}

async function loadAll() {
  page.value = 1
  articles.value = []
  total.value = 0
  totalPages.value = 1
  await loadInfo()
  if (notFound.value || !info.value) return
  await Promise.all([loadArticles(1), loadSubscription()])
}

async function toggleSubscription() {
  if (!info.value || subBusy.value) return
  subBusy.value = true
  try {
    const current = await api.subscriptions.get()
    const selected = new Set(current.leafIds || [])
    const all = leafIds.value
    const allCurrently = all.every((id) => selected.has(id))
    if (allCurrently) {
      all.forEach((id) => selected.delete(id))
    } else {
      all.forEach((id) => selected.add(id))
    }
    // If the saved channel has no contact (e.g. phone-only account), fall back gracefully.
    let channel = current.channel
    if (!current.contact) {
      channel = current.email ? 'email' : current.phone ? 'phone' : channel
    }
    const saved = await api.subscriptions.save({ leafIds: [...selected], channel })
    subscription.value = saved
    if (allCurrently) {
      toast.success('已取消本栏目订阅')
    } else if (isPartial.value) {
      toast.success(`已订阅本栏目（${subscribedCount.value}/${leafIds.value.length} 个末级栏目）`)
    } else {
      toast.success('已订阅本栏目')
    }
  } catch (error) {
    toast.error(error?.message || '订阅操作失败，请稍后再试')
  } finally {
    subBusy.value = false
  }
}

function handleSubscribe() {
  ensureAuth(toggleSubscription)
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

watch(
  () => currentUser.value?.id,
  async (id) => {
    if (id) await loadSubscription()
    else {
      subscription.value = {
        authenticated: false,
        leafIds: [],
        channel: 'email',
        email: '',
        phone: '',
        contact: '',
      }
    }
  },
)

onMounted(loadAll)
</script>

<template>
  <div class="page category-page">
    <div class="container">
      <nav class="breadcrumb" aria-label="面包屑导航">
        <router-link to="/" class="crumb-link">首页</router-link>
        <template v-if="info?.path?.length">
          <template v-for="(item, index) in info.path" :key="item.id">
            <span class="crumb-sep" aria-hidden="true">/</span>
            <span v-if="index === info.path.length - 1" class="crumb-current" aria-current="page">
              {{ item.name }}
            </span>
            <router-link v-else :to="`/category/${item.slug}`" class="crumb-link">
              {{ item.name }}
            </router-link>
          </template>
        </template>
      </nav>

      <div v-if="infoLoading" class="cat-skeleton">
        <div class="skeleton cat-skeleton-title"></div>
        <div class="skeleton cat-skeleton-desc"></div>
        <div class="skeleton cat-skeleton-line"></div>
      </div>

      <div v-else-if="infoError" class="notice notice-danger cat-error">
        <span>{{ infoError }}</span>
        <button type="button" class="btn btn-sm" @click="loadAll">重试</button>
      </div>

      <EmptyState
        v-else-if="notFound || !node"
        icon="🧭"
        title="栏目不存在"
        description="这个栏目可能已被移动或链接有误，可以回到首页从大栏目继续浏览。"
      >
        <router-link to="/" class="btn btn-primary">返回首页</router-link>
      </EmptyState>

      <template v-else>
        <header class="cat-head">
          <div class="cat-head-main">
            <span class="cat-icon" aria-hidden="true">{{ node.icon || '📁' }}</span>
            <div class="cat-info">
              <div class="cat-title-row">
                <h1 class="page-title">{{ node.name }}</h1>
                <span class="badge badge-neutral">{{ node.articleCount }} 篇文章</span>
              </div>
              <p v-if="node.description" class="cat-desc">{{ node.description }}</p>
              <p class="cat-path">
                <template v-for="(item, index) in info.path" :key="item.id">
                  <span v-if="index > 0" class="cat-path-sep">·</span>{{ item.name }}
                </template>
              </p>
            </div>
          </div>
          <div class="cat-subscribe">
            <button
              type="button"
              class="btn subscribe-btn"
              :class="allSubscribed ? 'btn-soft' : 'btn-primary'"
              :aria-pressed="allSubscribed"
              :disabled="subBusy"
              @click="handleSubscribe"
            >
              <svg v-if="allSubscribed" viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path d="M12 22a2.2 2.2 0 002.1-1.6h-4.2A2.2 2.2 0 0012 22zm7-6v-5a7 7 0 10-14 0v5l-1.8 1.8v.7h17.6v-.7L19 16z" />
              </svg>
              <svg v-else viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M18 8a6 6 0 00-12 0c0 7-3 8-3 8h18s-3-1-3-8M13.7 21a2 2 0 01-3.4 0" />
              </svg>
              {{ subBusy ? '处理中…' : subscribeLabel }}
            </button>
            <p class="sub-hint">{{ subscribeHint }}</p>
          </div>
        </header>

        <section v-if="node.children && node.children.length" class="children-section">
          <div class="children-head">
            <h2 class="children-title">子栏目</h2>
            <span class="children-note">{{ node.children.length }} 个</span>
          </div>
          <div class="child-chips">
            <router-link
              v-for="child in node.children"
              :key="child.id"
              :to="`/category/${child.slug}`"
              class="child-chip"
            >
              <span class="child-chip-name">{{ child.name }}</span>
              <span class="child-chip-count">{{ child.articleCount }}</span>
            </router-link>
          </div>
        </section>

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
            icon="📭"
            title="暂无内容"
            description="这个栏目暂时还没有收录文章，去看看其他栏目吧。"
          >
            <router-link to="/" class="btn btn-primary">浏览其他栏目</router-link>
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
  </div>
</template>

<style scoped>
.category-page {
  padding-top: 22px;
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

.cat-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 22px;
  border-bottom: 1px solid var(--color-border);
}

.cat-head-main {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  min-width: 0;
}

.cat-icon {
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

.cat-info {
  min-width: 0;
}

.cat-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.cat-desc {
  margin-top: 6px;
  color: var(--color-text-secondary);
  font-size: 14px;
  line-height: 1.7;
}

.cat-path {
  margin-top: 6px;
  color: var(--color-text-muted);
  font-size: 12px;
}

.cat-path-sep {
  margin: 0 6px;
}

.cat-subscribe {
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 7px;
  max-width: 280px;
}

.subscribe-btn {
  gap: 7px;
}

.sub-hint {
  color: var(--color-text-secondary);
  font-size: 11.5px;
  line-height: 1.55;
  text-align: right;
}

.children-section {
  margin-top: 22px;
}

.children-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 9px;
}

.children-title {
  font-size: 13.5px;
  font-weight: 650;
  color: var(--color-text-secondary);
}

.children-note {
  color: var(--color-text-muted);
  font-size: 12px;
}

.child-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.child-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 11px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-size: 13px;
  transition: border-color var(--duration-fast), background-color var(--duration-fast), color var(--duration-fast);
}

.child-chip:hover {
  border-color: var(--color-primary-border);
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.child-chip-count {
  padding: 0 6px;
  border-radius: var(--radius-pill);
  background: var(--color-bg-muted);
  color: var(--color-text-muted);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}

.child-chip:hover .child-chip-count {
  background: rgba(79, 70, 229, 0.1);
  color: var(--color-primary);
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

.cat-skeleton {
  padding-bottom: 22px;
  border-bottom: 1px solid var(--color-border);
}

.cat-skeleton-title {
  width: 34%;
  height: 30px;
}

.cat-skeleton-desc {
  width: 62%;
  height: 14px;
  margin-top: 14px;
}

.cat-skeleton-line {
  width: 28%;
  height: 12px;
  margin-top: 12px;
}

@media (max-width: 900px) {
  .cat-head {
    flex-direction: column;
    gap: 16px;
  }

  .cat-subscribe {
    align-items: flex-start;
    max-width: none;
  }

  .sub-hint {
    text-align: left;
  }
}

@media (max-width: 600px) {
  .category-page {
    padding-top: 16px;
  }

  .breadcrumb {
    margin-bottom: 14px;
    font-size: 12px;
    gap: 6px;
  }

  .cat-icon {
    width: 44px;
    height: 44px;
    font-size: 22px;
  }

  .cat-head-main {
    gap: 11px;
  }

  .cat-desc {
    font-size: 13px;
  }

  .article-section {
    margin-top: 22px;
  }

  .child-chip {
    padding: 6px 10px;
    font-size: 12.5px;
  }
}
</style>
