<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { api } from '@/api'
import { getNode, getNodePath, isLeaf } from '@/api/taxonomy'
import { TOPICS } from '@/data/topics'
import BaseModal from '@/components/BaseModal.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import EmptyState from '@/components/EmptyState.vue'
import SkeletonList from '@/components/SkeletonList.vue'
import { useAuth } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'

const router = useRouter()
const { currentUser, isAdmin, logout } = useAuth()
const toast = useToast()

const STATUS_META = {
  pending: { label: '待审核', badge: 'badge-warning' },
  approved: { label: '已通过', badge: 'badge-success' },
  rejected: { label: '已驳回', badge: 'badge-danger' },
  withdrawn: { label: '已撤回', badge: 'badge-neutral' },
}
const STATUS_FILTERS = [
  { value: '', label: '全部' },
  { value: 'pending', label: '待审核' },
  { value: 'approved', label: '已通过' },
  { value: 'rejected', label: '已驳回' },
  { value: 'withdrawn', label: '已撤回' },
]
const BATCH_PREVIEW_LIMIT = 6

function statusMetaOf(status) {
  return STATUS_META[status] || { label: status || '未知', badge: 'badge-neutral' }
}

function formatDateTime(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

/* --------------------------------- Listing -------------------------------- */

const submissions = ref([])
const loading = ref(false)
const submissionsError = ref('')
const submissionFilter = ref('')
const selectedIds = ref(new Set())
const categoryTree = ref([])
const treeError = ref('')

const currentUserInitial = computed(() => (currentUser.value?.nickname || 'A').trim().slice(0, 1))

const filteredSubmissions = computed(() => {
  if (!submissionFilter.value) return submissions.value
  return submissions.value.filter((item) => item.status === submissionFilter.value)
})

const selectableSubmissions = computed(() =>
  filteredSubmissions.value.filter((item) => item.status === 'pending'),
)
const selectableIds = computed(() => selectableSubmissions.value.map((item) => item.id))
const selectedPending = computed(() => {
  if (!selectedIds.value.size) return []
  return submissions.value.filter(
    (item) => item.status === 'pending' && selectedIds.value.has(item.id),
  )
})
const selectedCount = computed(() => selectedPending.value.length)
const allSelected = computed(
  () =>
    selectableIds.value.length > 0 &&
    selectableIds.value.every((id) => selectedIds.value.has(id)),
)
const someSelected = computed(
  () => selectableIds.value.some((id) => selectedIds.value.has(id)) && !allSelected.value,
)

const activeFilterLabel = computed(
  () => STATUS_FILTERS.find((filter) => filter.value === submissionFilter.value)?.label || '全部',
)
const emptyTitle = computed(() =>
  submissions.value.length ? `暂无「${activeFilterLabel.value}」投稿` : '还没有投稿记录',
)
const emptyDescription = computed(() =>
  submissions.value.length
    ? '换一个状态筛选看看，或者等待新的投稿进入审核队列。'
    : '用户通过「投稿」提交的文章会出现在这里，通过审核后会自动并入所投栏目。',
)

function statusCount(status) {
  if (!status) return submissions.value.length
  return submissions.value.filter((item) => item.status === status).length
}

function pruneSelection() {
  if (!selectedIds.value.size) return
  const pendingIds = new Set(
    submissions.value.filter((item) => item.status === 'pending').map((item) => item.id),
  )
  const next = new Set([...selectedIds.value].filter((id) => pendingIds.has(id)))
  if (next.size !== selectedIds.value.size) selectedIds.value = next
}

async function loadSubmissions({ silent = false } = {}) {
  if (!silent) {
    loading.value = true
    submissionsError.value = ''
  }
  try {
    const list = await api.submissions.listAll()
    submissions.value = Array.isArray(list) ? list : []
    pruneSelection()
  } catch (error) {
    const message = error?.message || '投稿列表加载失败'
    if (silent) toast.error(message)
    else submissionsError.value = message
  } finally {
    if (!silent) loading.value = false
  }
}

async function loadCategoryTree() {
  treeError.value = ''
  try {
    categoryTree.value = await api.getCategoryTree()
  } catch (error) {
    treeError.value = error?.message || '分类树加载失败'
    categoryTree.value = []
  }
}

async function refresh() {
  if (loading.value) return
  selectedIds.value = new Set()
  await loadSubmissions()
}

function toggleRow(item) {
  if (item.status !== 'pending') return
  const next = new Set(selectedIds.value)
  if (next.has(item.id)) next.delete(item.id)
  else next.add(item.id)
  selectedIds.value = next
}

function toggleSelectAll(event) {
  const next = new Set(selectedIds.value)
  if (event.target.checked) {
    selectableIds.value.forEach((id) => next.add(id))
  } else {
    selectableIds.value.forEach((id) => next.delete(id))
  }
  selectedIds.value = next
}

watch(submissionFilter, () => {
  selectedIds.value = new Set()
})

/* ------------------------------ Review dialog ----------------------------- */

const reviewDialog = reactive({
  open: false,
  mode: 'approve',
  items: [],
  reason: '',
  loading: false,
  error: '',
})

const approveSelection = reactive({
  rootId: '',
  smallId: '',
  leafId: '',
  topicSlug: '',
})

const approveRoot = computed(
  () => categoryTree.value.find((root) => root.id === approveSelection.rootId) || null,
)
const approveSmalls = computed(() => approveRoot.value?.children || [])
const approveSmall = computed(
  () => approveSmalls.value.find((small) => small.id === approveSelection.smallId) || null,
)
const approveLeaves = computed(() => approveSmall.value?.children || [])
const approveFinalNodeId = computed(() =>
  approveLeaves.value.length ? approveSelection.leafId : approveSelection.smallId,
)
const approveFinalNode = computed(() => getNode(approveFinalNodeId.value))
const approveFinalPath = computed(() => {
  if (!approveFinalNode.value) return ''
  return getNodePath(approveFinalNode.value.id)
    .map((node) => node.name)
    .join(' / ')
})

const reviewDialogTitle = computed(() => {
  const count = reviewDialog.items.length
  if (reviewDialog.mode === 'approve') {
    return count > 1 ? `批量通过（${count} 条）` : '通过投稿'
  }
  return count > 1 ? `批量驳回（${count} 条）` : '驳回投稿'
})

const reviewIsTopic = computed(
  () => reviewDialog.items.length === 1 && reviewDialog.items[0]?.scope === 'topic',
)
const approveTopicName = computed(
  () => TOPICS.find((topic) => topic.slug === approveSelection.topicSlug)?.name || '',
)

const reviewTargetPreview = computed(() => reviewDialog.items.slice(0, BATCH_PREVIEW_LIMIT))
const reviewTargetOverflow = computed(() => reviewDialog.items.length - BATCH_PREVIEW_LIMIT)
const reviewActionText = computed(() => (reviewDialog.mode === 'approve' ? '通过' : '驳回'))

function initCascadeFromNode(nodeId) {
  const path = getNodePath(nodeId)
  if (path[0] && path[1]) {
    approveSelection.rootId = path[0].id
    approveSelection.smallId = path[1].id
    approveSelection.leafId = path[2]?.id || path[1].id
    return
  }
  approveSelection.rootId = categoryTree.value[0]?.id || ''
  onApproveRootChange()
}

function onApproveRootChange() {
  const firstSmall = approveRoot.value?.children?.[0]
  approveSelection.smallId = firstSmall?.id || ''
  approveSelection.leafId = firstSmall?.children?.[0]?.id || firstSmall?.id || ''
}

function onApproveSmallChange() {
  const small = approveSmall.value
  approveSelection.leafId = small?.children?.[0]?.id || small?.id || ''
}

function openReview(mode, items) {
  reviewDialog.mode = mode
  reviewDialog.items = items
  reviewDialog.reason = ''
  reviewDialog.error = ''
  reviewDialog.loading = false
  approveSelection.topicSlug = ''
  reviewDialog.open = true
}

async function openApprove(item) {
  openReview('approve', [item])
  if (item.scope === 'topic') {
    approveSelection.topicSlug = item.expectedTopicSlug || TOPICS[0]?.slug || ''
    return
  }
  if (!categoryTree.value.length) await loadCategoryTree()
  if (treeError.value) {
    reviewDialog.error = `分类树加载失败：${treeError.value}，暂时无法选择最终分类`
  } else {
    initCascadeFromNode(item.expectedNodeId)
  }
}

function openReject(item) {
  openReview('reject', [item])
}

function openBatchApprove() {
  if (!selectedPending.value.length) {
    toast.info('请先勾选待审核的投稿')
    return
  }
  openReview('approve', [...selectedPending.value])
}

function openBatchReject() {
  if (!selectedPending.value.length) {
    toast.info('请先勾选待审核的投稿')
    return
  }
  openReview('reject', [...selectedPending.value])
}

function handleDialogOpenChange(value) {
  if (!value && reviewDialog.loading) return
  reviewDialog.open = value
}

function closeReviewDialog() {
  if (reviewDialog.loading) return
  reviewDialog.open = false
}

async function submitReview() {
  if (reviewDialog.loading || !reviewDialog.items.length) return
  const mode = reviewDialog.mode
  const items = reviewDialog.items
  const isBatch = items.length > 1
  let nodeId = ''
  let topicSlug = ''
  const singleTopic = items[0]?.scope === 'topic'

  if (mode === 'reject') {
    if (!reviewDialog.reason.trim()) {
      reviewDialog.error = '请填写驳回原因'
      return
    }
    if (reviewDialog.reason.trim().length > 200) {
      reviewDialog.error = '驳回原因不能超过 200 字'
      return
    }
  } else if (!isBatch) {
    if (singleTopic) {
      topicSlug = approveSelection.topicSlug
      if (!TOPICS.some((topic) => topic.slug === topicSlug)) {
        reviewDialog.error = '请选择最终专题'
        return
      }
    } else {
      nodeId = approveFinalNodeId.value
      const node = getNode(nodeId)
      if (!node || !isLeaf(node)) {
        reviewDialog.error = '请选择最终分类（需选择到最末级栏目）'
        return
      }
    }
  }

  reviewDialog.error = ''
  reviewDialog.loading = true
  try {
    let reviewedCount = 1
    let failed = []
    if (isBatch) {
      const result = await api.submissions.reviewBatch({
        ids: items.map((item) => item.id),
        action: mode,
        ...(mode === 'reject' ? { reason: reviewDialog.reason.trim() } : {}),
      })
      reviewedCount = result?.reviewed?.length || 0
      failed = result?.failed || []
    } else {
      const payload = {
        id: items[0].id,
        action: mode,
        ...(mode === 'approve'
          ? singleTopic
            ? { topicSlug }
            : { nodeId }
          : { reason: reviewDialog.reason.trim() }),
      }
      await api.submissions.review(payload)
    }

    if (reviewedCount === 0) {
      reviewDialog.error = failed[0]?.message || `${reviewActionText.value}失败，请稍后再试`
      return
    }

    reviewDialog.open = false
    selectedIds.value = new Set()
    if (failed.length) {
      toast.error(
        `已${reviewActionText.value} ${reviewedCount} 条，另有 ${failed.length} 条处理失败：${failed[0].message}`,
      )
    } else {
      toast.success(`已${reviewActionText.value} ${reviewedCount} 条投稿`)
    }
    await loadSubmissions({ silent: true })
  } catch (error) {
    reviewDialog.error = error?.message || `${reviewActionText.value}失败，请稍后再试`
  } finally {
    reviewDialog.loading = false
  }
}

/* -------------------------------- Logout ---------------------------------- */

const logoutConfirmOpen = ref(false)
const loggingOut = ref(false)

async function confirmLogout() {
  if (loggingOut.value) return
  loggingOut.value = true
  try {
    await logout()
    logoutConfirmOpen.value = false
    toast.success('已退出登录')
    router.replace('/login')
  } catch (error) {
    toast.error(error?.message || '退出登录失败，请稍后再试')
  } finally {
    loggingOut.value = false
  }
}

onMounted(() => {
  loadCategoryTree()
  loadSubmissions()
})
</script>

<template>
  <div class="admin-shell">
    <header class="admin-topbar">
      <div class="admin-container admin-topbar-inner">
        <router-link to="/admin/submissions" class="admin-brand">
          <span class="admin-brand-mark" aria-hidden="true">P</span>
          <span class="admin-brand-text">
            <strong>PhD · 博士修行</strong>
            <small>管理后台</small>
          </span>
        </router-link>

        <nav class="admin-nav" aria-label="后台导航">
          <router-link to="/admin/submissions" class="admin-nav-link active">投稿审核</router-link>
          <router-link to="/admin/categories" class="admin-nav-link">栏目管理</router-link>
          <router-link to="/admin/edit-logs" class="admin-nav-link">编辑日志</router-link>
          <router-link to="/settings" class="admin-nav-link">设置</router-link>
          <router-link to="/" class="admin-nav-link">返回站点</router-link>
        </nav>

        <div class="admin-topbar-right">
          <div v-if="currentUser" class="admin-identity">
            <span class="admin-avatar" aria-hidden="true">{{ currentUserInitial }}</span>
            <span class="admin-identity-text">
              <strong>{{ currentUser.nickname }}</strong>
              <small>管理员</small>
            </span>
          </div>
          <button type="button" class="admin-logout" @click="logoutConfirmOpen = true">退出登录</button>
        </div>
      </div>
    </header>

    <div v-if="!isAdmin" class="admin-denied">
      <div class="admin-container">
        <div class="admin-denied-card card">
          <p class="admin-denied-code">403</p>
          <h1>仅管理员可访问</h1>
          <p>当前账号没有投稿审核权限，请使用管理员账号登录后再进入后台。</p>
          <div class="admin-denied-actions">
            <router-link to="/" class="btn btn-primary">返回站点首页</router-link>
            <router-link :to="{ path: '/login', query: { redirect: '/admin/submissions' } }" class="btn btn-ghost">
              切换账号
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <main v-else class="admin-content">
      <div class="admin-container">
        <div class="admin-head">
          <div class="admin-head-text">
            <p class="admin-eyebrow">ADMIN · SUBMISSIONS</p>
            <h1 class="admin-title">投稿审核</h1>
            <p class="admin-subtitle">
              审核用户推荐的资源。资源归属栏目或专题，通过后可在所属维度内调整最终位置，并立即在前台展示「投稿收录」。
            </p>
          </div>
          <div class="admin-head-actions">
            <button type="button" class="btn btn-sm btn-ghost" :disabled="loading" @click="refresh">
              {{ loading ? '刷新中…' : '刷新列表' }}
            </button>
          </div>
        </div>

        <div class="admin-stats" aria-label="投稿状态统计">
          <button
            type="button"
            class="admin-stat"
            :class="{ active: submissionFilter === 'pending' }"
            @click="submissionFilter = 'pending'"
          >
            <span class="admin-stat-label">待审核</span>
            <strong class="admin-stat-value admin-stat-pending">{{ statusCount('pending') }}</strong>
            <span class="admin-stat-hint">等待处理</span>
          </button>
          <button
            type="button"
            class="admin-stat"
            :class="{ active: submissionFilter === 'approved' }"
            @click="submissionFilter = 'approved'"
          >
            <span class="admin-stat-label">已通过</span>
            <strong class="admin-stat-value">{{ statusCount('approved') }}</strong>
            <span class="admin-stat-hint">已并入栏目 / 专题</span>
          </button>
          <button
            type="button"
            class="admin-stat"
            :class="{ active: submissionFilter === 'rejected' }"
            @click="submissionFilter = 'rejected'"
          >
            <span class="admin-stat-label">已驳回</span>
            <strong class="admin-stat-value">{{ statusCount('rejected') }}</strong>
            <span class="admin-stat-hint">已填写原因</span>
          </button>
          <button
            type="button"
            class="admin-stat"
            :class="{ active: submissionFilter === 'withdrawn' }"
            @click="submissionFilter = 'withdrawn'"
          >
            <span class="admin-stat-label">已撤回</span>
            <strong class="admin-stat-value">{{ statusCount('withdrawn') }}</strong>
            <span class="admin-stat-hint">投稿人主动撤回</span>
          </button>
        </div>

        <div class="admin-toolbar">
          <div class="admin-filters" role="tablist" aria-label="按状态筛选投稿">
            <button
              v-for="filter in STATUS_FILTERS"
              :key="filter.value || 'all'"
              type="button"
              class="admin-filter"
              :class="{ active: submissionFilter === filter.value }"
              role="tab"
              :aria-selected="submissionFilter === filter.value"
              @click="submissionFilter = filter.value"
            >
              {{ filter.label }}
              <span class="admin-filter-count">{{ statusCount(filter.value) }}</span>
            </button>
          </div>

          <div class="admin-batch">
            <span v-if="selectedCount" class="admin-batch-selected">已选 {{ selectedCount }} 条</span>
            <button
              type="button"
              class="btn btn-sm btn-soft"
              :disabled="!selectedCount"
              @click="openBatchApprove"
            >
              批量通过
            </button>
            <button
              type="button"
              class="btn btn-sm btn-danger"
              :disabled="!selectedCount"
              @click="openBatchReject"
            >
              批量驳回
            </button>
          </div>
        </div>

        <div v-if="submissionsError" class="notice notice-danger admin-error" role="alert">
          <span>{{ submissionsError }}</span>
          <button type="button" class="btn btn-sm" @click="refresh">重试</button>
        </div>

        <div v-else-if="loading" class="card admin-loading" aria-hidden="true">
          <SkeletonList :rows="6" />
        </div>

        <EmptyState
          v-else-if="!filteredSubmissions.length"
          icon="🗂️"
          :title="emptyTitle"
          :description="emptyDescription"
          compact
        >
          <button
            v-if="submissionFilter"
            type="button"
            class="btn btn-sm btn-ghost"
            @click="submissionFilter = ''"
          >
            查看全部投稿
          </button>
        </EmptyState>

        <div v-else class="admin-table card">
          <div class="admin-row admin-row-head">
            <div class="col-check">
              <input
                type="checkbox"
                class="admin-checkbox"
                aria-label="选择当前列表中全部待审核投稿"
                :checked="allSelected"
                :indeterminate.prop="someSelected"
                :disabled="!selectableIds.length"
                @change="toggleSelectAll"
              />
            </div>
            <div class="cell-head">投稿人</div>
            <div class="cell-head">文章</div>
            <div class="cell-head">期望分类</div>
            <div class="cell-head">提交时间</div>
            <div class="cell-head">状态</div>
            <div class="cell-head">操作</div>
          </div>

          <div
            v-for="item in filteredSubmissions"
            :key="item.id"
            class="admin-row"
            :class="{ 'is-selected': selectedIds.has(item.id) }"
          >
            <div class="col-check">
              <input
                type="checkbox"
                class="admin-checkbox"
                :aria-label="`选择投稿：${item.title}`"
                :checked="selectedIds.has(item.id)"
                :disabled="item.status !== 'pending'"
                @change="toggleRow(item)"
              />
            </div>

            <div class="cell cell-submitter" data-label="投稿人">
              <span class="submitter-avatar" aria-hidden="true">
                {{ (item.submitterName || '未').trim().slice(0, 1) }}
              </span>
              <span class="submitter-name">{{ item.submitterName || '未知用户' }}</span>
            </div>

            <div class="cell cell-article" data-label="文章">
              <img
                v-if="item.cover"
                class="admin-cover resource-cover"
                :src="item.cover"
                alt=""
                loading="lazy"
              />
              <div class="admin-article-title-line">
                <span
                  class="resource-tag"
                  :class="item.resourceType === 'video' ? 'is-video' : 'is-article'"
                >
                  {{ item.resourceType === 'video' ? '视频' : '文章' }}
                </span>
                <a
                  :href="item.url"
                  class="admin-article-title"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ item.title }}
                  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
                  </svg>
                </a>
              </div>
              <p class="admin-article-url" :title="item.url">{{ item.url }}</p>
              <p v-if="item.source" class="admin-article-note">
                <span>来源 / 作者</span>{{ item.source }}
              </p>
              <p v-if="item.reason" class="admin-article-note">
                <span>推荐理由</span>{{ item.reason }}
              </p>
              <p v-if="item.status === 'approved'" class="admin-article-result admin-result-approved">
                最终{{ item.scope === 'topic' ? '专题' : '分类' }}：{{
                  item.finalLabel ||
                  (item.scope === 'topic'
                    ? item.finalTopicName
                    : item.finalPath?.join(' / ') || item.finalNodeName) ||
                  '—'
                }}
              </p>
              <p v-if="item.status === 'rejected'" class="admin-article-result admin-result-rejected">
                驳回原因：{{ item.rejectReason || '未填写' }}
              </p>
            </div>

            <div class="cell cell-category" :data-label="item.scope === 'topic' ? '期望专题' : '期望分类'">
              <span class="admin-category-path">
                {{
                  item.expectedLabel ||
                  (item.scope === 'topic'
                    ? item.expectedTopicName
                    : (item.expectedPath || []).join(' / ') || item.expectedNodeName) ||
                  '—'
                }}
              </span>
            </div>

            <div class="cell cell-date" data-label="提交时间">
              <span class="admin-date">{{ formatDateTime(item.createdAt) }}</span>
            </div>

            <div class="cell cell-status" data-label="状态">
              <span class="badge" :class="statusMetaOf(item.status).badge">
                {{ statusMetaOf(item.status).label }}
              </span>
              <span v-if="item.reviewedAt" class="admin-reviewed-at">
                {{ formatDateTime(item.reviewedAt) }}
              </span>
            </div>

            <div class="cell cell-actions" data-label="操作">
              <template v-if="item.status === 'pending'">
                <button type="button" class="btn btn-sm btn-soft" @click="openApprove(item)">
                  通过
                </button>
                <button type="button" class="btn btn-sm btn-danger" @click="openReject(item)">
                  驳回
                </button>
              </template>
              <router-link
                v-else-if="item.status === 'approved'"
                :to="
                  item.scope === 'topic'
                    ? `/topic/${item.finalTopicSlug || item.expectedTopicSlug}`
                    : `/category/${item.finalNodeId || item.expectedNodeId}`
                "
                class="btn btn-sm btn-ghost"
              >
                {{ item.scope === 'topic' ? '查看专题' : '查看栏目' }}
              </router-link>
              <span v-else class="admin-row-done">已处理</span>
            </div>
          </div>
        </div>

        <p class="admin-footnote">
          提示：审核结果会立即保存到服务器；资源并入栏目或专题后可在前台对应页面看到「投稿收录」标记。
        </p>
      </div>
    </main>

    <BaseModal
      :model-value="reviewDialog.open"
      :title="reviewDialogTitle"
      size="lg"
      :close-on-overlay="!reviewDialog.loading"
      :hide-close="reviewDialog.loading"
      @update:model-value="handleDialogOpenChange"
    >
      <div v-if="reviewDialog.error" class="notice notice-danger review-error" role="alert">
        <span>{{ reviewDialog.error }}</span>
      </div>

      <div class="review-targets">
        <p class="review-targets-label">
          {{ reviewDialog.items.length > 1 ? `本次处理 ${reviewDialog.items.length} 条投稿` : '投稿内容' }}
        </p>
        <ul class="review-targets-list">
          <li v-for="item in reviewTargetPreview" :key="item.id">
            <span class="review-target-dot" aria-hidden="true"></span>
            <img
              v-if="item.cover"
              class="review-target-cover resource-cover"
              :src="item.cover"
              alt=""
              loading="lazy"
            />
            <span
              class="resource-tag"
              :class="item.resourceType === 'video' ? 'is-video' : 'is-article'"
            >
              {{ item.resourceType === 'video' ? '视频' : '文章' }}
            </span>
            <span class="review-target-title">{{ item.title }}</span>
            <span class="review-target-submitter">{{ item.submitterName || '未知用户' }}</span>
          </li>
          <li v-if="reviewTargetOverflow > 0" class="review-target-more">
            还有 {{ reviewTargetOverflow }} 条投稿…
          </li>
        </ul>
      </div>

      <template v-if="reviewDialog.mode === 'reject'">
        <div class="field review-field">
          <label class="field-label" for="reject-reason">
            驳回原因 <span class="required-star" aria-hidden="true">*</span>
          </label>
          <textarea
            id="reject-reason"
            v-model="reviewDialog.reason"
            class="textarea"
            rows="4"
            maxlength="200"
            placeholder="请说明驳回原因，投稿人会在「我的投稿」中看到这段说明"
            :disabled="reviewDialog.loading"
          ></textarea>
          <div class="review-reason-foot">
            <span class="field-hint">{{ reviewDialog.items.length > 1 ? '批量驳回时，所有选中的投稿共用这条原因。' : '驳回原因会展示给投稿人。' }}</span>
            <span class="review-char-count">{{ reviewDialog.reason.trim().length }}/200</span>
          </div>
        </div>
      </template>

      <template v-else>
        <template v-if="reviewDialog.items.length === 1">
          <div v-if="reviewIsTopic" class="review-field">
            <p class="field-label">最终专题</p>
            <p class="field-hint review-cascade-hint">
              投稿归属于专题，只能在专题范围内调整；通过后资源会出现在所选专题页，不并入栏目。
            </p>
            <div class="field">
              <label class="review-cascade-label" for="approve-topic">专题</label>
              <select
                id="approve-topic"
                v-model="approveSelection.topicSlug"
                class="select"
                :disabled="reviewDialog.loading"
              >
                <option value="" disabled>请选择最终专题</option>
                <option v-for="topic in TOPICS" :key="topic.slug" :value="topic.slug">
                  {{ topic.icon }} {{ topic.name }}
                </option>
              </select>
            </div>
          </div>

          <div v-else class="review-field">
            <p class="field-label">最终分类</p>
            <p class="field-hint review-cascade-hint">默认使用投稿的期望分类，可以在这里调整；文章将并入所选的末级栏目。</p>
            <div class="review-cascade">
              <div class="review-cascade-col">
                <label class="review-cascade-label" for="approve-root">大类</label>
                <select
                  id="approve-root"
                  v-model="approveSelection.rootId"
                  class="select"
                  :disabled="reviewDialog.loading || !categoryTree.length"
                  @change="onApproveRootChange"
                >
                  <option value="" disabled>请选择大类</option>
                  <option v-for="root in categoryTree" :key="root.id" :value="root.id">
                    {{ root.name }}
                  </option>
                </select>
              </div>
              <div class="review-cascade-col">
                <label class="review-cascade-label" for="approve-small">小类</label>
                <select
                  id="approve-small"
                  v-model="approveSelection.smallId"
                  class="select"
                  :disabled="reviewDialog.loading || !approveSmalls.length"
                  @change="onApproveSmallChange"
                >
                  <option value="" disabled>请选择小类</option>
                  <option v-for="small in approveSmalls" :key="small.id" :value="small.id">
                    {{ small.name }}
                  </option>
                </select>
              </div>
              <div v-if="approveLeaves.length" class="review-cascade-col">
                <label class="review-cascade-label" for="approve-leaf">第三级</label>
                <select
                  id="approve-leaf"
                  v-model="approveSelection.leafId"
                  class="select"
                  :disabled="reviewDialog.loading"
                >
                  <option value="" disabled>请选择第三级</option>
                  <option v-for="leaf in approveLeaves" :key="leaf.id" :value="leaf.id">
                    {{ leaf.name }}
                  </option>
                </select>
              </div>
            </div>
            <p v-if="approveSmall && !approveLeaves.length" class="review-cascade-note">
              「{{ approveSmall.name }}」为无第三级的小类，选中即作为最终分类。
            </p>
            <p v-if="treeError" class="field-error">分类树加载失败，暂时无法调整最终分类。</p>
          </div>

          <div class="review-final">
            <span class="review-final-label">
              {{ reviewIsTopic ? '将并入专题' : '将并入栏目' }}
            </span>
            <span class="review-final-path">
              {{
                reviewIsTopic
                  ? approveTopicName
                    ? `专题 / ${approveTopicName}`
                    : '请选择最终专题'
                  : approveFinalPath || '请选择最终分类'
              }}
            </span>
          </div>
        </template>

        <div v-else class="notice notice-info review-batch-note">
          <span>
            批量通过会按每条投稿的期望分类或期望专题分别并入对应栏目或专题。若需要单独调整某条投稿的最终位置，请逐条审核。
          </span>
        </div>
      </template>

      <template #footer>
        <button
          type="button"
          class="btn btn-ghost"
          :disabled="reviewDialog.loading"
          @click="closeReviewDialog"
        >
          取消
        </button>
        <button
          type="button"
          class="btn"
          :class="reviewDialog.mode === 'reject' ? 'btn-danger-solid' : 'btn-primary'"
          :disabled="reviewDialog.loading"
          @click="submitReview"
        >
          {{
            reviewDialog.loading
              ? '处理中…'
              : reviewDialog.mode === 'reject'
                ? reviewDialog.items.length > 1
                  ? `确认驳回 ${reviewDialog.items.length} 条`
                  : '确认驳回'
                : reviewDialog.items.length > 1
                  ? `确认通过 ${reviewDialog.items.length} 条`
                  : '确认通过'
          }}
        </button>
      </template>
    </BaseModal>

    <ConfirmDialog
      :open="logoutConfirmOpen"
      title="退出登录"
      message="确定要退出管理员账号吗？"
      confirm-text="退出登录"
      tone="danger"
      :loading="loggingOut"
      @update:open="logoutConfirmOpen = $event"
      @confirm="confirmLogout"
    />
  </div>
</template>

<style scoped>
.admin-shell {
  min-height: 100vh;
  background: var(--color-bg-soft);
  color: var(--color-text);
}

.admin-container {
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding-left: 24px;
  padding-right: 24px;
}

/* Topbar */

.admin-topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  border-bottom: 1px solid var(--color-border);
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(10px);
}

.admin-topbar-inner {
  display: flex;
  align-items: center;
  gap: 24px;
  min-height: 64px;
}

.admin-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex: none;
}

.admin-brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: var(--color-primary);
  color: #fff;
  font-size: 17px;
  font-weight: 750;
  letter-spacing: -0.02em;
}

.admin-brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}

.admin-brand-text strong {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.admin-brand-text small {
  margin-top: 2px;
  color: var(--color-text-muted);
  font-size: 11px;
}

.admin-nav {
  display: flex;
  align-items: center;
  gap: 4px;
}

.admin-nav-link {
  padding: 7px 11px;
  border-radius: var(--radius-sm);
  color: var(--color-text-secondary);
  font-size: 13px;
  font-weight: 550;
  transition: background-color var(--duration-fast), color var(--duration-fast);
}

.admin-nav-link:hover {
  background: var(--color-bg-muted);
  color: var(--color-text);
}

.admin-nav-link.active {
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.admin-topbar-right {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: auto;
}

.admin-identity {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.admin-avatar {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 12px;
  font-weight: 700;
}

.admin-identity-text {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
  min-width: 0;
}

.admin-identity-text strong {
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12.5px;
  font-weight: 600;
}

.admin-identity-text small {
  color: var(--color-text-muted);
  font-size: 10.5px;
}

.admin-logout {
  flex: none;
  padding: 6px 9px;
  border-radius: var(--radius-sm);
  color: var(--color-text-secondary);
  font-size: 12.5px;
  transition: background-color var(--duration-fast), color var(--duration-fast);
}

.admin-logout:hover {
  background: var(--color-danger-soft);
  color: var(--color-danger);
}

/* Content header */

.admin-content {
  padding-top: 28px;
  padding-bottom: 48px;
}

.admin-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 20px;
}

.admin-head-text {
  min-width: 0;
}

.admin-eyebrow {
  margin-bottom: 4px;
  color: var(--color-primary);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.14em;
}

.admin-title {
  font-size: 25px;
  font-weight: 750;
  letter-spacing: -0.02em;
}

.admin-subtitle {
  max-width: 720px;
  margin-top: 6px;
  color: var(--color-text-secondary);
  font-size: 13px;
  line-height: 1.7;
}

.admin-head-actions {
  flex: none;
  padding-top: 4px;
}

/* Stats */

.admin-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 18px;
}

.admin-stat {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 2px 12px;
  padding: 14px 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  text-align: left;
  transition: border-color var(--duration-fast), box-shadow var(--duration-fast), background-color var(--duration-fast);
}

.admin-stat:hover {
  border-color: var(--color-border-strong);
}

.admin-stat.active {
  border-color: var(--color-primary-border);
  background: linear-gradient(180deg, #ffffff, #f5f6ff);
  box-shadow: 0 0 0 1px rgba(79, 70, 229, 0.06);
}

.admin-stat-label {
  color: var(--color-text-secondary);
  font-size: 12px;
  font-weight: 550;
}

.admin-stat-value {
  grid-row: 1 / span 2;
  grid-column: 2;
  color: var(--color-text);
  font-size: 24px;
  font-weight: 750;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.03em;
}

.admin-stat-pending {
  color: var(--color-primary);
}

.admin-stat-hint {
  color: var(--color-text-muted);
  font-size: 10.5px;
}

/* Toolbar */

.admin-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px 14px;
  margin-bottom: 12px;
}

.admin-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.admin-filter {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 32px;
  padding: 4px 11px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-size: 12.5px;
  transition: border-color var(--duration-fast), background-color var(--duration-fast), color var(--duration-fast);
}

.admin-filter:hover {
  border-color: var(--color-border-strong);
  color: var(--color-text);
}

.admin-filter.active {
  border-color: var(--color-primary-border);
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-weight: 600;
}

.admin-filter-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 17px;
  height: 17px;
  padding: 0 4px;
  border-radius: var(--radius-pill);
  background: var(--color-bg-muted);
  color: var(--color-text-secondary);
  font-size: 10.5px;
  font-variant-numeric: tabular-nums;
}

.admin-filter.active .admin-filter-count {
  background: #ffffff;
  color: var(--color-primary);
}

.admin-batch {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
}

.admin-batch-selected {
  color: var(--color-text-secondary);
  font-size: 12px;
  font-weight: 550;
  font-variant-numeric: tabular-nums;
}

.admin-error {
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.admin-loading {
  padding: 6px 0;
}

/* Table */

.admin-table {
  overflow: hidden;
}

.admin-row {
  display: grid;
  grid-template-columns: 26px minmax(92px, 0.7fr) minmax(0, 2.6fr) minmax(155px, 1.35fr) 126px 90px 128px;
  align-items: flex-start;
  gap: 14px;
  padding: 15px 18px;
  border-bottom: 1px solid var(--color-border);
  transition: background-color var(--duration-fast);
}

.admin-row:last-child {
  border-bottom: none;
}

.admin-row:not(.admin-row-head):hover {
  background: var(--color-bg-soft);
}

.admin-row.is-selected {
  background: #f7f7ff;
}

.admin-row-head {
  align-items: center;
  padding-top: 11px;
  padding-bottom: 11px;
  background: var(--color-bg-soft);
  color: var(--color-text-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.col-check {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 22px;
}

.admin-checkbox {
  width: 15px;
  height: 15px;
  margin: 0;
  accent-color: var(--color-primary);
  cursor: pointer;
}

.admin-checkbox:disabled {
  cursor: not-allowed;
}

.cell {
  min-width: 0;
  font-size: 12.5px;
  line-height: 1.6;
}

.cell-head {
  color: var(--color-text-muted);
  font-size: 11px;
  font-weight: 600;
}

.cell-submitter {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-top: 1px;
}

.submitter-avatar {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  background: var(--color-bg-soft);
  color: var(--color-text-secondary);
  font-size: 11px;
  font-weight: 650;
}

.submitter-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--color-text);
  font-size: 12.5px;
  font-weight: 550;
}

.cell-article {
  min-width: 0;
}

.admin-cover {
  margin-bottom: 8px;
}

.admin-article-title-line {
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 4px 6px;
}

.admin-article-title-line .resource-tag {
  margin-top: 2px;
}

.admin-article-title {
  display: inline-flex;
  align-items: flex-start;
  gap: 4px;
  color: var(--color-text);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.admin-article-title:hover {
  color: var(--color-primary);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.admin-article-url {
  margin-top: 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--color-text-muted);
  font-size: 11px;
}

.admin-article-note {
  margin-top: 5px;
  color: var(--color-text-secondary);
  font-size: 11.5px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.admin-article-note span {
  margin-right: 5px;
  color: var(--color-text-muted);
  font-size: 10.5px;
}

.admin-article-result {
  margin-top: 6px;
  padding: 5px 8px;
  border-radius: var(--radius-xs);
  font-size: 11.5px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.admin-result-approved {
  background: var(--color-success-soft);
  color: #166534;
}

.admin-result-rejected {
  background: var(--color-danger-soft);
  color: #991b1b;
}

.admin-category-path {
  color: var(--color-text-secondary);
  font-size: 12px;
  line-height: 1.65;
  overflow-wrap: anywhere;
}

.admin-date {
  color: var(--color-text-secondary);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.cell-status {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
}

.admin-reviewed-at {
  color: var(--color-text-muted);
  font-size: 10.5px;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
}

.cell-actions {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 5px;
}

.cell-actions .btn {
  min-width: 0;
  min-height: 28px;
  padding: 3px 8px;
  font-size: 12px;
}

.admin-row-done {
  color: var(--color-text-muted);
  font-size: 11.5px;
}

.admin-footnote {
  margin-top: 14px;
  color: var(--color-text-muted);
  font-size: 11.5px;
  line-height: 1.7;
}

/* Denied fallback */

.admin-denied {
  padding: 70px 0;
}

.admin-denied-card {
  max-width: 520px;
  margin: 0 auto;
  padding: 34px 30px;
  text-align: center;
}

.admin-denied-code {
  margin-bottom: 4px;
  color: var(--color-primary);
  font-size: 60px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.06em;
}

.admin-denied-card h1 {
  font-size: 22px;
}

.admin-denied-card > p:not(.admin-denied-code) {
  margin-top: 9px;
  color: var(--color-text-secondary);
  font-size: 13.5px;
  line-height: 1.7;
}

.admin-denied-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
}

/* Review dialog */

.review-error {
  margin-bottom: 12px;
}

.review-targets {
  margin-bottom: 16px;
  padding: 11px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-soft);
}

.review-targets-label {
  color: var(--color-text-muted);
  font-size: 11px;
  font-weight: 600;
}

.review-targets-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 7px;
}

.review-targets-list li {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  min-width: 0;
}

.review-target-dot {
  flex: none;
  width: 5px;
  height: 5px;
  margin-top: 7px;
  border-radius: 50%;
  background: var(--color-primary);
}

.review-target-cover {
  width: 64px;
  margin-top: 1px;
}

.review-targets-list .resource-tag {
  margin-top: 2px;
}

.review-target-title {
  flex: 1;
  min-width: 0;
  color: var(--color-text);
  font-size: 12.5px;
  font-weight: 550;
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.review-target-submitter {
  flex: none;
  color: var(--color-text-muted);
  font-size: 11px;
  line-height: 1.65;
}

.review-target-more {
  padding-left: 12px;
  color: var(--color-text-muted);
  font-size: 11.5px;
}

.review-field {
  margin-top: 2px;
}

.required-star {
  color: var(--color-danger);
}

.review-reason-foot {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-top: 6px;
}

.review-char-count {
  flex: none;
  color: var(--color-text-muted);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}

.review-cascade-hint {
  margin-top: 3px;
}

.review-cascade {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-top: 10px;
}

.review-cascade-col {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.review-cascade-label {
  color: var(--color-text-secondary);
  font-size: 11px;
  font-weight: 550;
}

.review-cascade .select {
  min-height: 36px;
  padding: 6px 9px;
  font-size: 12.5px;
  text-overflow: ellipsis;
}

.review-cascade-note {
  margin-top: 8px;
  color: var(--color-text-muted);
  font-size: 11.5px;
  line-height: 1.6;
}

.review-final {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin-top: 15px;
  padding: 10px 12px;
  border: 1px solid var(--color-primary-border);
  border-radius: var(--radius-md);
  background: var(--color-primary-soft);
}

.review-final-label {
  flex: none;
  color: var(--color-primary);
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.7;
}

.review-final-path {
  min-width: 0;
  color: var(--color-primary-hover);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.7;
  overflow-wrap: anywhere;
}

.review-batch-note {
  margin-top: 2px;
}

/* Responsive */

@media (max-width: 1100px) {
  .admin-row {
    grid-template-columns: 26px minmax(84px, 0.65fr) minmax(0, 2.2fr) minmax(140px, 1.2fr) 118px 82px 118px;
    gap: 11px;
    padding-left: 15px;
    padding-right: 15px;
  }

  .admin-date {
    white-space: normal;
  }
}

@media (max-width: 1023px) {
  .admin-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .admin-table {
    background: transparent;
    border: none;
    border-radius: 0;
    overflow: visible;
  }

  .admin-row-head {
    display: none;
  }

  .admin-row {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 9px 14px;
    margin-bottom: 10px;
    padding: 14px 15px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    background: var(--color-surface);
  }

  .admin-row:last-child {
    margin-bottom: 0;
  }

  .admin-row.is-selected {
    border-color: var(--color-primary-border);
    background: #fafaff;
  }

  .admin-row:hover {
    background: var(--color-surface);
  }

  .col-check {
    order: 1;
    flex: none;
    min-height: 24px;
    padding-top: 3px;
  }

  .cell-article {
    order: 2;
    flex: 1 1 calc(100% - 40px);
  }

  .cell-submitter,
  .cell-category,
  .cell-date,
  .cell-status {
    order: 3;
    flex: 1 1 44%;
    padding-top: 2px;
  }

  .cell-submitter::before,
  .cell-category::before,
  .cell-date::before,
  .cell-status::before {
    content: attr(data-label) '：';
    color: var(--color-text-muted);
    font-size: 10.5px;
  }

  .cell-submitter {
    align-items: center;
  }

  .cell-actions {
    order: 4;
    flex: 1 1 100%;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-end;
    padding-top: 9px;
    border-top: 1px solid var(--color-border);
  }

  .cell-actions .btn {
    min-width: 84px;
    min-height: 32px;
  }

  .cell-status {
    flex-direction: row;
    align-items: center;
    flex-wrap: wrap;
    gap: 4px 7px;
  }

  .cell-status::before {
    flex-basis: auto;
  }

  .admin-reviewed-at {
    margin-left: 0;
  }
}

@media (max-width: 767px) {
  .admin-container {
    padding-left: 16px;
    padding-right: 16px;
  }

  .admin-topbar-inner {
    flex-wrap: wrap;
    gap: 4px 12px;
    min-height: auto;
    padding-top: 10px;
    padding-bottom: 9px;
  }

  .admin-brand {
    order: 1;
  }

  .admin-brand-text small {
    display: none;
  }

  .admin-topbar-right {
    order: 2;
    gap: 4px;
  }

  .admin-identity-text {
    display: none;
  }

  .admin-nav {
    order: 3;
    flex-basis: 100%;
    gap: 4px;
  }

  .admin-nav-link {
    padding: 5px 10px;
    font-size: 12.5px;
  }

  .admin-content {
    padding-top: 18px;
    padding-bottom: 32px;
  }

  .admin-head {
    flex-direction: column;
    gap: 6px;
    margin-bottom: 15px;
  }

  .admin-title {
    font-size: 22px;
  }

  .admin-head-actions {
    padding-top: 0;
  }

  .admin-stats {
    gap: 8px;
    margin-bottom: 14px;
  }

  .admin-stat {
    padding: 11px 12px;
  }

  .admin-stat-value {
    font-size: 21px;
  }

  .admin-stat-hint {
    display: none;
  }

  .admin-toolbar {
    align-items: flex-start;
    flex-direction: column;
    gap: 9px;
  }

  .admin-filters {
    gap: 5px;
  }

  .admin-filter {
    padding: 3px 9px;
    font-size: 12px;
  }

  .admin-batch {
    width: 100%;
  }

  .admin-batch-selected {
    margin-right: auto;
  }

  .review-cascade {
    grid-template-columns: 1fr;
    gap: 9px;
  }

  .review-target-submitter {
    display: none;
  }

  .review-final {
    flex-direction: column;
    gap: 2px;
  }

  .admin-loading {
    padding: 2px 0;
  }

  .admin-footnote {
    font-size: 11px;
  }
}
</style>
