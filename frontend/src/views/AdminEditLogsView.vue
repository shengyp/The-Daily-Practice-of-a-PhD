<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { api } from '@/api'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import Pagination from '@/components/Pagination.vue'
import { useAuth } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'
import { jumpToTextLocation } from '@/composables/siteTexts'

const route = useRoute()
const router = useRouter()
const { currentUser, isAdmin } = useAuth()
const { success: toastSuccess, error: toastError } = useToast()

const PAGE_SIZE = 20
const logs = ref([])
const page = ref(1)
const total = ref(0)
const totalPages = ref(1)
const loading = ref(false)
const error = ref('')
const restoringId = ref('')
const restoreOpen = ref(false)
const restoreTarget = ref(null)

const currentUserInitial = computed(() => (currentUser.value?.nickname || 'A').trim().slice(0, 1))

const ACTION_META = {
  enter: { label: '进入编辑模式', cls: 'action-enter' },
  edit: { label: '修改文字', cls: 'action-edit' },
  delete: { label: '删除文字', cls: 'action-delete' },
  restore: { label: '恢复原文', cls: 'action-restore' },
  'article-delete': { label: '删除资源', cls: 'action-delete' },
  'article-restore': { label: '还原资源', cls: 'action-restore' },
  'article-purge': { label: '彻底删除资源', cls: 'action-delete' },
}

function isResourceLog(log) {
  return typeof log?.action === 'string' && log.action.startsWith('article-')
}

function resourceStateLabel(log) {
  if (log.action === 'article-restore') return '已还原'
  if (log.action === 'article-purge') return '已彻底删除'
  if (log.resourceState === 'restored') return '已还原'
  if (log.resourceState === 'purged') return '已彻底删除'
  if (log.restorable) return '已删除 · 可还原'
  if (log.restoreDeadline) return '已删除 · 已超过还原期限'
  return '已删除'
}

function resourceArticleId(log) {
  return log?.articleId || log?.targetId || ''
}

function canRestoreResource(log) {
  return log?.action === 'article-delete' && log?.restorable && resourceArticleId(log) && !restoringId.value
}

function requestRestore(log) {
  if (!canRestoreResource(log)) return
  restoreTarget.value = log
  restoreOpen.value = true
}

async function confirmRestoreResource() {
  const log = restoreTarget.value
  if (!log || restoringId.value) return
  const articleId = resourceArticleId(log)
  restoringId.value = articleId
  try {
    await api.adminArticles.restore(articleId)
    toastSuccess('资源已还原')
    restoreOpen.value = false
    restoreTarget.value = null
    await load(page.value)
  } catch (err) {
    toastError(err?.message || '还原资源失败，请稍后再试')
    restoreOpen.value = false
  } finally {
    restoringId.value = ''
  }
}

function actionMeta(action) {
  return ACTION_META[action] || { label: action || '编辑操作', cls: 'action-other' }
}

function displayText(value) {
  const text = String(value ?? '').replace(/\u200B/g, '').trim()
  return text === '' ? '（空）' : text
}

function formatDateTime(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

async function load(targetPage = page.value) {
  if (loading.value) return
  loading.value = true
  error.value = ''
  try {
    const data = await api.siteTexts.logs({ page: targetPage, pageSize: PAGE_SIZE })
    logs.value = Array.isArray(data?.items) ? data.items : []
    page.value = Number(data?.page || targetPage)
    total.value = Number(data?.total || 0)
    totalPages.value = Math.max(1, Number(data?.totalPages || 1))
    if (page.value > totalPages.value) {
      await load(totalPages.value)
    }
  } catch (err) {
    error.value = err?.message || '编辑日志加载失败'
    logs.value = []
  } finally {
    loading.value = false
  }
}

function onPageChange(nextPage) {
  load(nextPage)
}

async function jumpToLog(log) {
  if (!log || !log.textKey) return
  const targetRoute = log.route || '/'
  try {
    if (route.fullPath !== targetRoute) {
      await router.push(targetRoute)
    }
  } catch (err) {
    error.value = err?.message || '无法跳转到对应的页面'
    return
  }
  jumpToTextLocation({
    textKey: log.textKey,
    route: targetRoute,
    location: log.location,
  })
}

onMounted(() => load(1))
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
          <router-link to="/admin/submissions" class="admin-nav-link">投稿审核</router-link>
          <router-link to="/admin/categories" class="admin-nav-link">栏目管理</router-link>
          <router-link to="/admin/edit-logs" class="admin-nav-link active">编辑日志</router-link>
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
        </div>
      </div>
    </header>

    <div v-if="!isAdmin" class="admin-denied">
      <div class="admin-container">
        <div class="admin-denied-card card">
          <p class="admin-denied-code">403</p>
          <h1>仅管理员可访问</h1>
          <p>当前账号没有查看编辑日志的权限，请使用管理员账号登录后再进入后台。</p>
          <div class="admin-denied-actions">
            <router-link to="/" class="btn btn-primary">返回站点首页</router-link>
            <router-link :to="{ path: '/login', query: { redirect: '/admin/edit-logs' } }" class="btn btn-ghost">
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
            <p class="admin-eyebrow">ADMIN · EDIT LOGS</p>
            <h1 class="admin-title">编辑日志</h1>
            <p class="admin-subtitle">
              记录管理员进入文字编辑模式以及每一次修改、删除与恢复操作；批量删除的资源也会保留删除与还原路径，可在 7 天期限内在这里还原。点击带文字位置的日志，可跳转到对应页面并高亮该处文字。
            </p>
          </div>
          <div class="admin-head-actions">
            <button type="button" class="btn btn-sm btn-ghost" :disabled="loading" @click="load(page)">
              {{ loading ? '刷新中…' : '刷新日志' }}
            </button>
          </div>
        </div>

        <div class="logs-summary">
          <span>共 <strong>{{ total }}</strong> 条编辑记录</span>
          <span v-if="totalPages > 1">第 {{ page }} / {{ totalPages }} 页</span>
        </div>

        <div v-if="loading" class="logs-state">正在加载编辑日志…</div>
        <div v-else-if="error" class="logs-state logs-state-error">
          <p>{{ error }}</p>
          <button type="button" class="btn btn-sm" @click="load(page)">重新加载</button>
        </div>
        <div v-else-if="!logs.length" class="logs-state">
          <strong>还没有编辑日志</strong>
          <p>管理员在「设置」中进入文字编辑模式后，进入与修改操作会自动记录在这里。</p>
        </div>

        <template v-else>
          <div class="logs-columns" aria-hidden="true">
            <span>时间</span>
            <span>操作</span>
            <span>位置</span>
            <span>修改内容</span>
            <span>操作人</span>
          </div>
          <div class="logs-list" data-phd-no-edit>
            <div
              v-for="log in logs"
              :key="log.id"
              class="log-card"
              :class="{ 'is-jumpable': !!log.textKey && !isResourceLog(log) }"
              :title="log.textKey && !isResourceLog(log) ? '点击跳转到对应文字位置' : '编辑日志'"
              @click="jumpToLog(log)"
            >
              <time class="log-time">{{ formatDateTime(log.createdAt) }}</time>
              <span class="log-action" :class="actionMeta(log.action).cls">
                {{ actionMeta(log.action).label }}
              </span>
              <span class="log-location">
                <span class="log-route">{{ log.route || '—' }}</span>
                <span class="log-place">{{ log.location || '未记录具体位置' }}</span>
              </span>
              <span class="log-diff">
                <template v-if="log.action === 'enter'">
                  <span class="log-enter-text">开启文字编辑模式</span>
                </template>
                <template v-else-if="isResourceLog(log)">
                  <span class="log-old">{{ displayText(log.oldText) }}</span>
                  <span class="log-arrow" aria-hidden="true">→</span>
                  <span class="log-new" :class="{ 'is-muted': log.resourceState === 'purged' }">
                    {{ resourceStateLabel(log) }}
                  </span>
                  <span class="resource-meta">
                    还原路径：<code>{{ log.restorePath || '—' }}</code>
                  </span>
                  <span v-if="log.restoreDeadline" class="resource-meta">
                    还原截止：{{ formatDateTime(log.restoreDeadline) }}
                  </span>
                </template>
                <template v-else>
                  <span class="log-old">{{ displayText(log.oldText) }}</span>
                  <span class="log-arrow" aria-hidden="true">→</span>
                  <span class="log-new">{{ displayText(log.newText) }}</span>
                </template>
              </span>
              <span class="log-operator">
                <span>{{ log.operatorName || '管理员' }}</span>
                <button
                  v-if="canRestoreResource(log)"
                  type="button"
                  class="btn btn-xs btn-primary restore-btn"
                  :disabled="!!restoringId"
                  @click.stop="requestRestore(log)"
                >
                  {{ restoringId === resourceArticleId(log) ? '还原中…' : '还原资源' }}
                </button>
              </span>
            </div>
          </div>
          <Pagination
            :page="page"
            :total-pages="totalPages"
            :total="total"
            @change="onPageChange"
          />
        </template>
      </div>
    </main>

    <ConfirmDialog
      :open="restoreOpen"
      title="还原资源？"
      :message="
        restoreTarget
          ? `将把「${displayText(restoreTarget.oldText)}」还原回栏目与搜索中。\n还原路径：${restoreTarget.restorePath || ''}`
          : ''
      "
      confirm-text="确认还原"
      :loading="!!restoringId"
      @update:open="restoreOpen = $event"
      @confirm="confirmRestoreResource"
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
}

.admin-brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}

.admin-brand-text strong {
  font-size: 14px;
  font-weight: 700;
}

.admin-brand-text small {
  margin-top: 2px;
  color: var(--color-text-muted);
  font-size: 11px;
}

.admin-nav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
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
  margin-left: auto;
}

.admin-identity {
  display: flex;
  align-items: center;
  gap: 8px;
}

.admin-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: var(--radius-pill);
  background: var(--color-primary);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}

.admin-identity-text {
  display: flex;
  flex-direction: column;
  line-height: 1.3;
}

.admin-identity-text strong {
  font-size: 12.5px;
  font-weight: 650;
}

.admin-identity-text small {
  color: var(--color-text-muted);
  font-size: 10.5px;
}

.admin-content {
  padding: 30px 0 60px;
}

.admin-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 20px;
}

.admin-eyebrow {
  margin-bottom: 6px;
  color: var(--color-primary);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.admin-title {
  font-size: 26px;
  font-weight: 750;
  letter-spacing: -0.02em;
}

.admin-subtitle {
  max-width: 720px;
  margin-top: 8px;
  color: var(--color-text-secondary);
  font-size: 13.5px;
  line-height: 1.7;
}

.admin-head-actions {
  flex: none;
}

.logs-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
  color: var(--color-text-secondary);
  font-size: 12.5px;
}

.logs-summary strong {
  color: var(--color-text);
  font-weight: 650;
}

.logs-columns {
  display: grid;
  grid-template-columns: 160px 112px minmax(170px, 1.05fr) minmax(230px, 1.6fr) 112px;
  gap: 12px;
  padding: 0 16px 8px;
  color: var(--color-text-muted);
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.logs-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.log-card {
  width: 100%;
  display: grid;
  grid-template-columns: 160px 112px minmax(170px, 1.05fr) minmax(230px, 1.6fr) 112px;
  align-items: start;
  gap: 12px;
  padding: 14px 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-text);
  text-align: left;
  box-shadow: var(--shadow-xs);
  transition: border-color var(--duration-fast), box-shadow var(--duration-fast), transform var(--duration-fast);
  cursor: default;
}

.log-card.is-jumpable {
  cursor: pointer;
}

.log-card.is-jumpable:hover {
  border-color: var(--color-primary-border);
  box-shadow: var(--shadow-sm);
  transform: translateY(-1px);
}

.log-card:disabled {
  opacity: 1;
}

.log-time {
  color: var(--color-text-secondary);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  line-height: 1.6;
}

.log-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  justify-self: start;
  padding: 2px 8px;
  border-radius: var(--radius-pill);
  font-size: 11.5px;
  font-weight: 600;
  white-space: nowrap;
}

.action-enter {
  background: var(--color-info-soft);
  color: var(--color-info);
}

.action-edit {
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.action-delete {
  background: var(--color-danger-soft);
  color: var(--color-danger);
}

.action-restore {
  background: var(--color-success-soft);
  color: var(--color-success);
}

.action-other {
  background: var(--color-bg-muted);
  color: var(--color-text-secondary);
}

.log-location {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.log-route {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--color-text);
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 550;
}

.log-place {
  color: var(--color-text-secondary);
  font-size: 12px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.log-diff {
  min-width: 0;
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 12px;
  line-height: 1.6;
}

.log-old {
  max-width: 100%;
  padding: 1px 5px;
  border-radius: var(--radius-xs);
  background: var(--color-danger-soft);
  color: #9f1239;
  overflow-wrap: anywhere;
}

.log-new {
  max-width: 100%;
  padding: 1px 5px;
  border-radius: var(--radius-xs);
  background: var(--color-success-soft);
  color: #166534;
  overflow-wrap: anywhere;
}

.log-arrow {
  color: var(--color-text-muted);
}

.log-enter-text {
  color: var(--color-text-secondary);
}

.log-operator {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 7px;
  min-width: 0;
  color: var(--color-text-secondary);
  font-size: 12px;
  line-height: 1.6;
}

.log-operator > span {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.restore-btn {
  white-space: nowrap;
}

.log-new.is-muted {
  background: var(--color-bg-muted);
  color: var(--color-text-secondary);
}

.resource-meta {
  flex-basis: 100%;
  color: var(--color-text-secondary);
  font-size: 11.5px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.resource-meta code {
  padding: 1px 4px;
  border-radius: var(--radius-xs);
  background: var(--color-bg-muted);
  color: var(--color-text);
  font-family: var(--font-mono);
  font-size: 11px;
}

.logs-state {
  padding: 42px 24px;
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-size: 13.5px;
  text-align: center;
}

.logs-state strong {
  display: block;
  margin-bottom: 8px;
  color: var(--color-text);
  font-size: 15px;
}

.logs-state-error p {
  margin-bottom: 12px;
  color: var(--color-danger);
}

.admin-denied {
  padding: 60px 0;
}

.admin-denied-card {
  padding: 36px 28px;
  text-align: center;
}

.admin-denied-code {
  margin-bottom: 8px;
  color: var(--color-primary);
  font-size: 36px;
  font-weight: 750;
}

.admin-denied-card h1 {
  margin-bottom: 8px;
  font-size: 20px;
}

.admin-denied-card p {
  color: var(--color-text-secondary);
  font-size: 13.5px;
}

.admin-denied-actions {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 18px;
}

@media (max-width: 1000px) {
  .logs-columns {
    display: none;
  }

  .log-card {
    grid-template-columns: 1fr 1fr;
  }

  .log-location,
  .log-diff {
    grid-column: 1 / -1;
  }
}

@media (max-width: 720px) {
  .admin-container {
    padding-left: 16px;
    padding-right: 16px;
  }

  .admin-topbar-inner {
    flex-wrap: wrap;
    gap: 10px;
    padding-top: 10px;
    padding-bottom: 10px;
  }

  .admin-topbar-right {
    margin-left: 0;
  }

  .admin-head {
    flex-direction: column;
  }

  .admin-title {
    font-size: 22px;
  }

  .log-card {
    grid-template-columns: 1fr;
  }
}
</style>
