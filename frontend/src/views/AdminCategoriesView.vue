<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { api } from '@/api'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import { useAuth } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'

const { currentUser, isAdmin } = useAuth()
const { success: toastSuccess, error: toastError } = useToast()

const tree = ref([])
const loading = ref(false)
const error = ref('')

const editorOpen = ref(false)
const editorMode = ref('create')
const editorTarget = ref(null)
const formError = ref('')
const saving = ref(false)
const form = reactive({
  name: '',
  slug: '',
  icon: '',
  description: '',
  parentId: '',
})

const deleteOpen = ref(false)
const deleteTarget = ref(null)
const deleteBusy = ref(false)

const currentUserInitial = computed(() => (currentUser.value?.nickname || 'A').trim().slice(0, 1))

const LEVEL_LABELS = { 1: '一级栏目', 2: '二级栏目', 3: '三级栏目' }

const flatNodes = computed(() => {
  const out = []
  const walk = (nodes, depth = 0) => {
    for (const node of nodes || []) {
      out.push({ ...node, depth })
      walk(node.children || [], depth + 1)
    }
  }
  walk(tree.value)
  return out
})

const editorParentOptions = computed(() => {
  if (editorMode.value === 'create') {
    return flatNodes.value
  }
  const blocked = new Set()
  const collect = (node) => {
    if (!node) return
    blocked.add(node.id)
    for (const child of node.children || []) collect(child)
  }
  // Collect the subtree of the node being edited from the live tree.
  const findAndBlock = (nodes) => {
    for (const node of nodes || []) {
      if (node.id === editorTarget.value?.id) {
        collect(node)
        return true
      }
      if (findAndBlock(node.children || [])) return true
    }
    return false
  }
  findAndBlock(tree.value)
  return flatNodes.value.filter((node) => !blocked.has(node.id))
})

const editorTitle = computed(() => (editorMode.value === 'create' ? '新增栏目' : '编辑栏目'))
const editorLevelHint = computed(() => {
  if (!form.parentId) return '将作为一级栏目创建'
  const parent = flatNodes.value.find((node) => node.id === form.parentId)
  if (!parent) return ''
  const level = Math.min(3, (parent.level || 1) + 1)
  return `将挂在「${parent.name}」之下，成为${LEVEL_LABELS[level]}`
})

function levelLabel(level) {
  return LEVEL_LABELS[level] || `${level || '?'} 级栏目`
}

function nodePathText(node) {
  const parts = []
  const findPath = (nodes, targetId, trail) => {
    for (const item of nodes || []) {
      const next = [...trail, item.name]
      if (item.id === targetId) {
        parts.push(...next)
        return true
      }
      if (findPath(item.children || [], targetId, next)) return true
    }
    return false
  }
  findPath(tree.value, node.id, [])
  return parts.join(' / ')
}

async function load() {
  if (loading.value) return
  loading.value = true
  error.value = ''
  try {
    const data = await api.adminCategories.list()
    tree.value = Array.isArray(data) ? data : Array.isArray(data?.roots) ? data.roots : []
  } catch (err) {
    error.value = err?.message || '栏目树加载失败'
    tree.value = []
  } finally {
    loading.value = false
  }
}

function openCreate(parent = null) {
  if (parent && (parent.level || 1) >= 3) {
    toastError('当前站点最多支持三级栏目，不能再向下新增')
    return
  }
  editorMode.value = 'create'
  editorTarget.value = parent
  form.name = ''
  form.slug = ''
  form.icon = ''
  form.description = ''
  form.parentId = parent?.id || ''
  formError.value = ''
  editorOpen.value = true
}

function openEdit(node) {
  editorMode.value = 'edit'
  editorTarget.value = node
  form.name = node.name || ''
  form.slug = node.slug || node.id || ''
  form.icon = node.icon || ''
  form.description = node.description || ''
  form.parentId = node.parentId || ''
  formError.value = ''
  editorOpen.value = true
}

function closeEditor() {
  if (saving.value) return
  editorOpen.value = false
  formError.value = ''
}

async function saveEditor() {
  if (saving.value) return
  const name = form.name.trim()
  if (!name) {
    formError.value = '请输入栏目名称'
    return
  }
  if (name.length > 60) {
    formError.value = '栏目名称不能超过 60 个字符'
    return
  }
  const slug = form.slug.trim()
  if (editorMode.value === 'edit' && !slug) {
    formError.value = '栏目路径标识不能为空'
    return
  }
  if (slug && !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(slug)) {
    formError.value = '路径标识仅支持字母、数字、连字符或下划线，且不超过 64 个字符'
    return
  }
  if (form.icon.trim().length > 16) {
    formError.value = '栏目图标不能超过 16 个字符'
    return
  }
  if (form.description.trim().length > 500) {
    formError.value = '栏目简介不能超过 500 个字符'
    return
  }
  const payload = {
    name,
    slug,
    icon: form.icon.trim(),
    description: form.description.trim(),
    parentId: form.parentId || '',
  }
  saving.value = true
  editorOpen.value = true
  formError.value = ''
  try {
    if (editorMode.value === 'create') {
      await api.adminCategories.create(payload)
      toastSuccess(`已新增栏目「${name}」`)
    } else {
      await api.adminCategories.update(editorTarget.value.id, payload)
      toastSuccess(`已保存栏目「${name}」`)
    }
    saving.value = false
    editorOpen.value = false
    await load()
  } catch (err) {
    formError.value = err?.message || '保存失败，请稍后再试'
  } finally {
    saving.value = false
  }
}

function openDelete(node) {
  deleteTarget.value = node
  deleteOpen.value = true
}

function requestDelete(node) {
  if (!node) return
  openDelete(node)
}

async function confirmDelete() {
  if (!deleteTarget.value || deleteBusy.value) return
  deleteBusy.value = true
  try {
    await api.adminCategories.remove(deleteTarget.value.id)
    toastSuccess(`已删除栏目「${deleteTarget.value.name}」`)
    deleteOpen.value = false
    deleteTarget.value = null
    await load()
  } catch (err) {
    toastError(err?.message || '删除栏目失败，请稍后再试')
    deleteOpen.value = false
  } finally {
    deleteBusy.value = false
  }
}

onMounted(load)
</script>

<template>
  <div class="admin-shell">
    <header class="admin-topbar" data-phd-no-edit>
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
          <router-link to="/admin/categories" class="admin-nav-link active">栏目管理</router-link>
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
        </div>
      </div>
    </header>

    <div v-if="!isAdmin" class="admin-denied">
      <div class="admin-container">
        <div class="admin-denied-card card">
          <p class="admin-denied-code">403</p>
          <h1>仅管理员可访问</h1>
          <p>当前账号没有管理栏目树的权限，请使用管理员账号登录后再进入后台。</p>
          <div class="admin-denied-actions">
            <router-link to="/" class="btn btn-primary">返回站点首页</router-link>
            <router-link :to="{ path: '/login', query: { redirect: '/admin/categories' } }" class="btn btn-ghost">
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
            <p class="admin-eyebrow">ADMIN · CATEGORIES</p>
            <h1 class="admin-title">栏目管理</h1>
            <p class="admin-subtitle">
              查看并维护本站的栏目树。可以自由新增、编辑、移动或删除各级栏目；站点最多支持三级，删除前需先处理子栏目与栏目下的资源。
            </p>
          </div>
          <div class="admin-head-actions">
            <button type="button" class="btn btn-sm btn-primary" @click="openCreate(null)">＋ 新增一级栏目</button>
            <button type="button" class="btn btn-sm btn-ghost" :disabled="loading" @click="load">
              {{ loading ? '刷新中…' : '刷新' }}
            </button>
          </div>
        </div>

        <div class="cat-summary">
          <span>共 <strong>{{ flatNodes.length }}</strong> 个栏目</span>
          <span class="cat-legend">
            <span class="level-chip level-1">一级</span>
            <span class="level-chip level-2">二级</span>
            <span class="level-chip level-3">三级</span>
          </span>
        </div>

        <div v-if="loading" class="cat-state">正在加载栏目树…</div>
        <div v-else-if="error" class="cat-state cat-state-error">
          <p>{{ error }}</p>
          <button type="button" class="btn btn-sm" @click="load">重新加载</button>
        </div>
        <div v-else-if="!flatNodes.length" class="cat-state">
          <strong>还没有栏目</strong>
          <p>点击「新增一级栏目」开始搭建站点栏目树。</p>
        </div>

        <div v-else class="cat-tree card" data-phd-no-edit>
          <ul class="tree-level tree-root">
            <li v-for="root in tree" :key="root.id" class="tree-branch">
              <div class="tree-node" :class="`is-level-${root.level || 1}`">
                <div class="node-main">
                  <span class="level-chip" :class="`level-${root.level || 1}`">{{ (root.level || 1) }} 级</span>
                  <span class="node-icon" aria-hidden="true">{{ root.icon || '·' }}</span>
                  <strong class="node-name">{{ root.name }}</strong>
                  <code class="node-slug">{{ root.slug || root.id }}</code>
                  <span class="node-count">{{ root.articleCount ?? 0 }} 篇</span>
                </div>
                <div class="node-actions">
                  <button
                    v-if="(root.level || 1) < 3"
                    type="button"
                    class="btn btn-xs btn-ghost"
                    @click="openCreate(root)"
                  >
                    新增下级
                  </button>
                  <button type="button" class="btn btn-xs btn-ghost" @click="openEdit(root)">编辑</button>
                  <button type="button" class="btn btn-xs btn-danger" @click="requestDelete(root)">删除</button>
                </div>
              </div>
              <p v-if="root.description" class="node-desc">{{ root.description }}</p>
              <ul v-if="root.children?.length" class="tree-level">
                <li v-for="child in root.children" :key="child.id" class="tree-branch">
                  <div class="tree-node" :class="`is-level-${child.level || 2}`">
                    <div class="node-main">
                      <span class="level-chip" :class="`level-${child.level || 2}`">{{ child.level || 2 }} 级</span>
                      <span class="node-icon" aria-hidden="true">{{ child.icon || '·' }}</span>
                      <strong class="node-name">{{ child.name }}</strong>
                      <code class="node-slug">{{ child.slug || child.id }}</code>
                      <span class="node-count">{{ child.articleCount ?? 0 }} 篇</span>
                    </div>
                    <div class="node-actions">
                      <button
                        v-if="(child.level || 2) < 3"
                        type="button"
                        class="btn btn-xs btn-ghost"
                        @click="openCreate(child)"
                      >
                        新增下级
                      </button>
                      <button type="button" class="btn btn-xs btn-ghost" @click="openEdit(child)">编辑</button>
                      <button type="button" class="btn btn-xs btn-danger" @click="requestDelete(child)">删除</button>
                    </div>
                  </div>
                  <p v-if="child.description" class="node-desc">{{ child.description }}</p>
                  <ul v-if="child.children?.length" class="tree-level">
                    <li v-for="grand in child.children" :key="grand.id" class="tree-branch">
                      <div class="tree-node" :class="`is-level-${grand.level || 3}`">
                        <div class="node-main">
                          <span class="level-chip" :class="`level-${grand.level || 3}`">{{ grand.level || 3 }} 级</span>
                          <span class="node-icon" aria-hidden="true">{{ grand.icon || '·' }}</span>
                          <strong class="node-name">{{ grand.name }}</strong>
                          <code class="node-slug">{{ grand.slug || grand.id }}</code>
                          <span class="node-count">{{ grand.articleCount ?? 0 }} 篇</span>
                        </div>
                        <div class="node-actions">
                          <button type="button" class="btn btn-xs btn-ghost" @click="openEdit(grand)">编辑</button>
                          <button type="button" class="btn btn-xs btn-danger" @click="requestDelete(grand)">删除</button>
                        </div>
                      </div>
                      <p v-if="grand.description" class="node-desc">{{ grand.description }}</p>
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </main>

    <Teleport to="body">
      <div v-if="editorOpen" class="cat-modal-mask" @click.self="closeEditor">
        <div class="cat-modal card" role="dialog" aria-modal="true" :aria-label="editorTitle" data-phd-no-edit>
          <div class="cat-modal-head">
            <h2>{{ editorTitle }}</h2>
            <button type="button" class="cat-modal-close" aria-label="关闭" :disabled="saving" @click="closeEditor">×</button>
          </div>
          <form class="cat-form" @submit.prevent="saveEditor">
            <p v-if="editorMode === 'create' && editorTarget && !form.parentId" class="form-note">
              {{ editorLevelHint }}
            </p>
            <label class="form-field">
              <span class="form-label">栏目名称 <em>*</em></span>
              <input v-model="form.name" type="text" maxlength="60" placeholder="例如：科研方法与学术训练" autocomplete="off" />
            </label>
            <label class="form-field">
              <span class="form-label">路径标识（slug）</span>
              <input v-model="form.slug" type="text" maxlength="64" placeholder="留空自动生成，例如 research-methods" autocomplete="off" />
              <span class="form-hint">用于栏目页地址 /category/&lt;标识&gt;；仅支持字母、数字、连字符与下划线。</span>
            </label>
            <div class="form-row">
              <label class="form-field form-field-icon">
                <span class="form-label">图标</span>
                <input v-model="form.icon" type="text" maxlength="16" placeholder="可选，如 🎓" autocomplete="off" />
              </label>
              <label class="form-field">
                <span class="form-label">上级栏目</span>
                <select v-model="form.parentId">
                  <option value="">无（作为一级栏目）</option>
                  <option v-for="item in editorParentOptions" :key="item.id" :value="item.id">
                    {{ '　'.repeat(item.depth) }}{{ item.name }}{{ item.level >= 3 ? '（三级，不能再挂下级）' : '' }}
                  </option>
                </select>
              </label>
            </div>
            <p v-if="editorMode === 'edit' && form.parentId" class="form-hint form-parent-hint">
              {{ editorLevelHint }}
            </p>
            <label class="form-field">
              <span class="form-label">栏目简介</span>
              <textarea v-model="form.description" rows="3" maxlength="500" placeholder="可选，展示在栏目页头部"></textarea>
            </label>
            <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>
            <div class="cat-modal-actions">
              <button type="button" class="btn btn-ghost" :disabled="saving" @click="closeEditor">取消</button>
              <button type="submit" class="btn btn-primary" :disabled="saving">
                {{ saving ? '保存中…' : editorMode === 'create' ? '创建栏目' : '保存修改' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>

    <ConfirmDialog
      :open="deleteOpen"
      title="删除栏目？"
      :message="
        deleteTarget
          ? `将删除${levelLabel(deleteTarget.level)}「${deleteTarget.name}」（${nodePathText(deleteTarget)}）。\n仅当它没有子栏目，且没有资源或关联投稿时才能删除。`
          : ''
      "
      confirm-text="确认删除"
      tone="danger"
      :loading="deleteBusy"
      @update:open="deleteOpen = $event"
      @confirm="confirmDelete"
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
  max-width: 760px;
  margin-top: 8px;
  color: var(--color-text-secondary);
  font-size: 13.5px;
  line-height: 1.7;
}

.admin-head-actions {
  flex: none;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
}

.cat-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
  color: var(--color-text-secondary);
  font-size: 12.5px;
}

.cat-summary strong {
  color: var(--color-text);
  font-weight: 650;
}

.cat-legend {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.level-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1px 7px;
  border-radius: var(--radius-pill);
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
}

.level-1 {
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.level-2 {
  background: var(--color-info-soft);
  color: var(--color-info);
}

.level-3 {
  background: var(--color-bg-muted);
  color: var(--color-text-secondary);
}

.cat-tree {
  padding: 16px;
}

.tree-level {
  margin: 0;
  padding: 0;
  list-style: none;
}

.tree-level .tree-level {
  margin-left: 22px;
  padding-left: 16px;
  border-left: 1px dashed var(--color-border);
}

.tree-branch {
  padding: 5px 0;
}

.tree-node {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 14px;
  padding: 9px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  transition: border-color var(--duration-fast), box-shadow var(--duration-fast);
}

.tree-node:hover {
  border-color: var(--color-primary-border);
  box-shadow: var(--shadow-xs);
}

.tree-node.is-level-1 {
  background: var(--color-bg-soft);
}

.node-main {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  min-width: 0;
}

.node-icon {
  font-size: 14px;
}

.node-name {
  font-size: 13.5px;
  font-weight: 650;
  color: var(--color-text);
}

.node-slug {
  padding: 1px 5px;
  border-radius: var(--radius-xs);
  background: var(--color-bg-muted);
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 11px;
}

.node-count {
  color: var(--color-text-muted);
  font-size: 11.5px;
  white-space: nowrap;
}

.node-desc {
  margin: 4px 0 4px 12px;
  color: var(--color-text-secondary);
  font-size: 12px;
  line-height: 1.6;
}

.node-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
}

.cat-state {
  padding: 42px 24px;
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-size: 13.5px;
  text-align: center;
}

.cat-state strong {
  display: block;
  margin-bottom: 8px;
  color: var(--color-text);
  font-size: 15px;
}

.cat-state-error p {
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

/* modal */
.cat-modal-mask {
  position: fixed;
  inset: 0;
  z-index: 1200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(4px);
}

.cat-modal {
  width: min(560px, 100%);
  max-height: calc(100vh - 40px);
  overflow-y: auto;
  padding: 22px 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-lg);
}

.cat-modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.cat-modal-head h2 {
  font-size: 18px;
  font-weight: 700;
}

.cat-modal-close {
  width: 30px;
  height: 30px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-text-secondary);
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}

.cat-modal-close:hover {
  background: var(--color-bg-muted);
  color: var(--color-text);
}

.cat-form {
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.form-row {
  display: grid;
  grid-template-columns: 130px minmax(0, 1fr);
  gap: 12px;
}

.form-label {
  color: var(--color-text);
  font-size: 12.5px;
  font-weight: 600;
}

.form-label em {
  color: var(--color-danger);
  font-style: normal;
}

.form-field input,
.form-field select,
.form-field textarea {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text);
  font-family: inherit;
  font-size: 13px;
  line-height: 1.5;
  outline: none;
  transition: border-color var(--duration-fast), box-shadow var(--duration-fast);
}

.form-field textarea {
  resize: vertical;
  min-height: 80px;
}

.form-field input:focus,
.form-field select:focus,
.form-field textarea:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-soft);
}

.form-hint {
  color: var(--color-text-muted);
  font-size: 11.5px;
  line-height: 1.55;
}

.form-note {
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 12.5px;
  line-height: 1.5;
}

.form-parent-hint {
  margin-top: -7px;
}

.form-error {
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  background: var(--color-danger-soft);
  color: var(--color-danger);
  font-size: 12.5px;
  line-height: 1.5;
}

.cat-modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 4px;
}

@media (max-width: 1000px) {
  .admin-head {
    flex-direction: column;
  }

  .admin-head-actions {
    justify-content: flex-start;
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

  .admin-title {
    font-size: 22px;
  }

  .tree-level .tree-level {
    margin-left: 8px;
    padding-left: 10px;
  }

  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
