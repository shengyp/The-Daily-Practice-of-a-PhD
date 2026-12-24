<script setup>
import { computed, onMounted, ref } from 'vue'
import { api } from '@/api'
import { useToast } from '@/composables/useToast'

const toast = useToast()

const loading = ref(true)
const error = ref('')
const tree = ref([])
const record = ref({
  leafIds: [],
  channel: 'email',
  email: '',
  phone: '',
  contact: '',
  updatedAt: '',
})

const selectedSet = ref(new Set())
const channel = ref('email')
const expandedRoots = ref(new Set())
const expandedSmalls = ref(new Set())
const saving = ref(false)
const saveError = ref('')
const savedSnapshot = ref('')
const leafCount = ref(0)

let leafMap = new Map()
let orderedLeaves = []

const selectedLeaves = computed(() =>
  orderedLeaves.filter((leaf) => selectedSet.value.has(leaf.id)),
)
const activeContact = computed(() =>
  channel.value === 'phone' ? record.value.phone || '' : record.value.email || '',
)
const hasEmail = computed(() => !!record.value.email)
const hasPhone = computed(() => !!record.value.phone)

function buildLeafMap(node) {
  if (!node.children || node.children.length === 0) {
    leafMap.set(node.id, [node.id])
    return [node.id]
  }
  const ids = []
  for (const child of node.children) ids.push(...buildLeafMap(child))
  leafMap.set(node.id, ids)
  return ids
}

function leafIdsFor(node) {
  return leafMap.get(node.id) || []
}

function stateFor(node) {
  const ids = leafIdsFor(node)
  let selected = 0
  for (const id of ids) {
    if (selectedSet.value.has(id)) selected += 1
  }
  return {
    total: ids.length,
    selected,
    all: ids.length > 0 && selected === ids.length,
    partial: selected > 0 && selected < ids.length,
  }
}

function snapshotOf(leafIds, nextChannel) {
  return JSON.stringify({ leafIds: [...leafIds].sort(), channel: nextChannel })
}

const dirty = computed(
  () => snapshotOf(selectedSet.value, channel.value) !== savedSnapshot.value,
)

function collapseAll() {
  expandedRoots.value = new Set()
  expandedSmalls.value = new Set()
}

function expandAll() {
  const roots = new Set()
  const smalls = new Set()
  for (const root of tree.value) {
    roots.add(root.id)
    for (const small of root.children || []) {
      if (small.children && small.children.length) smalls.add(small.id)
    }
  }
  expandedRoots.value = roots
  expandedSmalls.value = smalls
}

function toggleRoot(id) {
  const next = new Set(expandedRoots.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  expandedRoots.value = next
}

function toggleSmall(id) {
  const next = new Set(expandedSmalls.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  expandedSmalls.value = next
}

function toggleLeaf(id) {
  const next = new Set(selectedSet.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  selectedSet.value = next
  saveError.value = ''
}

function onNodeCheck(node, targetChecked) {
  const ids = leafIdsFor(node)
  const next = new Set(selectedSet.value)
  if (targetChecked) for (const id of ids) next.add(id)
  else for (const id of ids) next.delete(id)
  selectedSet.value = next
  saveError.value = ''
}

function clearSelection() {
  if (!selectedSet.value.size) return
  selectedSet.value = new Set()
  saveError.value = ''
}

function onChannelChange() {
  saveError.value = ''
}

async function load() {
  loading.value = true
  error.value = ''
  saveError.value = ''
  try {
    const [treeData, snapshot] = await Promise.all([
      api.getCategoryTree(),
      api.subscriptions.get(),
    ])
    tree.value = treeData || []
    leafMap = new Map()
    orderedLeaves = []
    for (const root of tree.value) {
      buildLeafMap(root)
      const collect = (node) => {
        if (!node.children || node.children.length === 0) {
          orderedLeaves.push({ id: node.id, name: node.name })
          return
        }
        for (const child of node.children) collect(child)
      }
      collect(root)
    }

    leafCount.value = orderedLeaves.length
    const knownLeafIds = new Set(orderedLeaves.map((leaf) => leaf.id))
    const initialLeafIds = (snapshot.leafIds || []).filter((id) => knownLeafIds.has(id))
    record.value = {
      leafIds: snapshot.leafIds || [],
      channel: snapshot.channel || 'email',
      email: snapshot.email || '',
      phone: snapshot.phone || '',
      contact: snapshot.contact || '',
      updatedAt: snapshot.updatedAt || '',
    }

    let nextChannel = record.value.channel
    if (nextChannel === 'email' && !record.value.email && record.value.phone) nextChannel = 'phone'
    if (nextChannel === 'phone' && !record.value.phone && record.value.email) nextChannel = 'email'
    channel.value = nextChannel
    selectedSet.value = new Set(initialLeafIds)
    savedSnapshot.value = snapshotOf(initialLeafIds, nextChannel)
    expandAll()
  } catch (err) {
    error.value = err?.message || '订阅设置加载失败'
  } finally {
    loading.value = false
  }
}

async function save() {
  if (saving.value || loading.value) return
  saveError.value = ''
  const knownLeafIds = new Set(orderedLeaves.map((leaf) => leaf.id))
  const leafIds = [...selectedSet.value].filter((id) => knownLeafIds.has(id))
  saving.value = true
  try {
    const saved = await api.subscriptions.save({ leafIds, channel: channel.value })
    record.value = {
      leafIds: saved.leafIds || [],
      channel: saved.channel,
      email: saved.email || '',
      phone: saved.phone || '',
      contact: saved.contact || '',
      updatedAt: saved.updatedAt || '',
    }
    selectedSet.value = new Set(saved.leafIds || [])
    channel.value = saved.channel
    savedSnapshot.value = snapshotOf(saved.leafIds || [], saved.channel)
    toast.success('订阅设置已保存')
  } catch (err) {
    const message = err?.message || '保存失败，请稍后再试'
    saveError.value = message
    toast.error(message)
  } finally {
    saving.value = false
  }
}

function formatDateTime(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

onMounted(load)
</script>

<template>
  <section class="sub-manager">
    <div class="notice notice-warning sub-effective">
      <span aria-hidden="true">⏳</span>
      <span><strong>通知发送尚未启用。</strong>当前订阅偏好会保存到服务器；后续接入邮件/短信通道后按所选方式发送通知。</span>
    </div>

    <div v-if="error" class="notice notice-danger sub-load-error" role="alert">
      <span>{{ error }}</span>
      <button type="button" class="btn btn-sm" @click="load">重试</button>
    </div>

    <div v-else-if="loading" class="sub-layout" aria-hidden="true">
      <div class="card sub-card">
        <div class="skeleton skeleton-title-lg"></div>
        <div v-for="index in 9" :key="index" class="sub-skeleton-row">
          <div class="skeleton skeleton-check"></div>
          <div class="skeleton skeleton-label" :style="{ width: `${28 + ((index * 9) % 34)}%` }"></div>
        </div>
      </div>
      <div class="card sub-card">
        <div class="skeleton skeleton-title-lg"></div>
        <div class="skeleton skeleton-block"></div>
        <div class="skeleton skeleton-block"></div>
        <div class="skeleton skeleton-btn"></div>
      </div>
    </div>

    <div v-else class="sub-layout">
      <div class="card sub-card sub-tree-card">
        <div class="sub-card-head">
          <div>
            <h2 class="sub-card-title">选择订阅栏目</h2>
            <p class="sub-card-desc">订阅单位为末级栏目：有第三级时订阅第三级，否则订阅小类。</p>
          </div>
          <div class="sub-tree-actions">
            <button type="button" class="btn btn-xs btn-ghost" @click="expandAll">全部展开</button>
            <button type="button" class="btn btn-xs btn-ghost" @click="collapseAll">全部收起</button>
          </div>
        </div>

        <div class="sub-selected-bar">
          <div class="sub-selected-info">
            <span class="sub-selected-count">已选 <strong>{{ selectedSet.size }}</strong> / {{ leafCount }} 个末级栏目</span>
            <button
              type="button"
              class="btn btn-xs btn-ghost sub-clear-btn"
              :disabled="!selectedSet.size"
              @click="clearSelection"
            >
              清空已选
            </button>
          </div>
          <div v-if="selectedLeaves.length" class="sub-selected-chips">
            <button
              v-for="leaf in selectedLeaves"
              :key="leaf.id"
              type="button"
              class="sub-selected-chip"
              :title="`取消订阅：${leaf.name}`"
              @click="toggleLeaf(leaf.id)"
            >
              {{ leaf.name }}
              <span aria-hidden="true">×</span>
            </button>
          </div>
        </div>

        <div class="sub-tree" role="tree" aria-label="栏目订阅树">
          <div v-for="root in tree" :key="root.id" class="sub-tree-group">
            <div class="sub-tree-row sub-tree-root" role="treeitem" :aria-expanded="expandedRoots.has(root.id)">
              <button
                type="button"
                class="sub-tree-toggle"
                :aria-label="`${expandedRoots.has(root.id) ? '收起' : '展开'}${root.name}`"
                :aria-expanded="expandedRoots.has(root.id)"
                @click="toggleRoot(root.id)"
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path v-if="expandedRoots.has(root.id)" d="M6 9l6 6 6-6" />
                  <path v-else d="M9 6l6 6-6 6" />
                </svg>
              </button>
              <label class="sub-tree-check">
                <input
                  type="checkbox"
                  :checked="stateFor(root).all"
                  :indeterminate.prop="stateFor(root).partial"
                  @change="onNodeCheck(root, $event.target.checked)"
                />
                <span class="sub-tree-name">{{ root.name }}</span>
              </label>
              <span class="sub-tree-count">{{ stateFor(root).selected }}/{{ stateFor(root).total }}</span>
            </div>

            <div v-if="expandedRoots.has(root.id)" class="sub-tree-children">
              <div v-for="small in root.children || []" :key="small.id" class="sub-tree-group">
                <div class="sub-tree-row sub-tree-small" role="treeitem" :aria-expanded="small.children && small.children.length ? expandedSmalls.has(small.id) : undefined">
                  <button
                    v-if="small.children && small.children.length"
                    type="button"
                    class="sub-tree-toggle"
                    :aria-label="`${expandedSmalls.has(small.id) ? '收起' : '展开'}${small.name}`"
                    :aria-expanded="expandedSmalls.has(small.id)"
                    @click="toggleSmall(small.id)"
                  >
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path v-if="expandedSmalls.has(small.id)" d="M6 9l6 6 6-6" />
                      <path v-else d="M9 6l6 6-6 6" />
                    </svg>
                  </button>
                  <span v-else class="sub-tree-toggle-spacer" aria-hidden="true"></span>
                  <label class="sub-tree-check">
                    <input
                      type="checkbox"
                      :checked="stateFor(small).all"
                      :indeterminate.prop="stateFor(small).partial"
                      @change="onNodeCheck(small, $event.target.checked)"
                    />
                    <span class="sub-tree-name">{{ small.name }}</span>
                    <span v-if="small.children && small.children.length" class="sub-tree-sub-count">{{ stateFor(small).selected }}/{{ stateFor(small).total }}</span>
                  </label>
                </div>

                <div v-if="small.children && small.children.length && expandedSmalls.has(small.id)" class="sub-tree-grandchildren">
                  <label v-for="third in small.children" :key="third.id" class="sub-tree-row sub-tree-leaf" role="treeitem">
                    <input
                      type="checkbox"
                      :checked="selectedSet.has(third.id)"
                      @change="toggleLeaf(third.id)"
                    />
                    <span class="sub-tree-name">{{ third.name }}</span>
                    <span class="sub-tree-count">{{ third.articleCount || 0 }}</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <aside class="sub-side">
        <div class="card sub-card sub-settings-card">
          <h2 class="sub-card-title">通知方式</h2>
          <p class="sub-card-desc">使用你的注册联系方式接收所订阅栏目的更新通知。</p>

          <div class="channel-list" role="radiogroup" aria-label="通知方式">
            <label class="channel-option" :class="{ active: channel === 'email', disabled: !hasEmail }">
              <input
                v-model="channel"
                type="radio"
                name="sub-channel"
                value="email"
                :disabled="!hasEmail"
                @change="onChannelChange"
              />
              <span class="channel-icon" aria-hidden="true">✉️</span>
              <span class="channel-body">
                <span class="channel-name">邮箱</span>
                <span v-if="hasEmail" class="channel-contact">{{ record.email }}</span>
                <span v-else class="channel-missing">未绑定邮箱，请先在「资料」中补充</span>
              </span>
            </label>
            <label class="channel-option" :class="{ active: channel === 'phone', disabled: !hasPhone }">
              <input
                v-model="channel"
                type="radio"
                name="sub-channel"
                value="phone"
                :disabled="!hasPhone"
                @change="onChannelChange"
              />
              <span class="channel-icon" aria-hidden="true">📱</span>
              <span class="channel-body">
                <span class="channel-name">手机号</span>
                <span v-if="hasPhone" class="channel-contact">{{ record.phone }}</span>
                <span v-else class="channel-missing">未绑定手机号，请先在「资料」中补充</span>
              </span>
            </label>
          </div>

          <div class="current-contact">
            <span class="current-contact-label">当前联系方式</span>
            <strong v-if="activeContact">{{ activeContact }}</strong>
            <span v-else class="current-contact-empty">尚未绑定可用联系方式</span>
            <span class="current-contact-channel">{{ channel === 'phone' ? '手机号' : '邮箱' }}</span>
          </div>

          <div v-if="record.updatedAt" class="sub-updated">
            上次保存：{{ formatDateTime(record.updatedAt) }}
          </div>

          <div v-if="saveError" class="notice notice-danger sub-save-error" role="alert">
            <span>{{ saveError }}</span>
          </div>

          <button
            type="button"
            class="btn btn-primary btn-block sub-save-btn"
            :disabled="saving || !dirty"
            @click="save"
          >
            {{ saving ? '保存中…' : dirty ? '保存订阅设置' : '设置已保存' }}
          </button>
          <p class="sub-save-hint">保存后会立即记录到服务器；刷新页面仍会保留。</p>
        </div>

        <div class="card sub-card sub-summary-card">
          <h2 class="sub-card-title">订阅概览</h2>
          <div class="summary-stat">
            <span class="summary-number">{{ selectedSet.size }}</span>
            <span class="summary-unit">个末级栏目已选</span>
          </div>
          <ul class="summary-tips">
            <li>勾选大类或小类，会选中其下全部末级栏目。</li>
            <li>半选状态表示只选中了部分子栏目。</li>
            <li>取消勾选父级，会移除其下全部订阅。</li>
          </ul>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.sub-manager {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sub-effective {
  align-items: flex-start;
}

.sub-load-error {
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.sub-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 330px;
  align-items: start;
  gap: 18px;
}

.sub-card {
  padding: 20px 22px;
}

.sub-tree-card {
  min-width: 0;
}

.sub-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.sub-card-title {
  font-size: 15px;
  font-weight: 650;
}

.sub-card-desc {
  margin-top: 3px;
  color: var(--color-text-secondary);
  font-size: 12.5px;
  line-height: 1.6;
}

.sub-tree-actions {
  flex: none;
  display: flex;
  gap: 2px;
}

.btn-xs {
  min-height: 28px;
  padding: 2px 8px;
  font-size: 12px;
}

.sub-selected-bar {
  padding: 11px 12px;
  margin-bottom: 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-soft);
}

.sub-selected-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.sub-selected-count {
  color: var(--color-text-secondary);
  font-size: 12.5px;
}

.sub-selected-count strong {
  color: var(--color-primary);
  font-weight: 700;
  font-size: 14px;
}

.sub-clear-btn {
  flex: none;
  color: var(--color-text-secondary);
}

.sub-clear-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.sub-selected-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  max-height: 96px;
  margin-top: 9px;
  overflow-y: auto;
}

.sub-selected-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 7px 2px 8px;
  border: 1px solid var(--color-primary-border);
  border-radius: var(--radius-pill);
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 11.5px;
  line-height: 1.55;
}

.sub-selected-chip:hover {
  background: #e0e7ff;
}

.sub-selected-chip span {
  font-size: 13px;
  line-height: 1;
}

.sub-tree {
  max-height: 560px;
  overflow-y: auto;
  padding-right: 5px;
  border-top: 1px solid var(--color-border);
}

.sub-tree-group {
  min-width: 0;
}

.sub-tree-row {
  display: flex;
  align-items: center;
  gap: 7px;
  min-height: 34px;
  border-radius: var(--radius-xs);
  transition: background-color var(--duration-fast);
}

.sub-tree-row:hover {
  background: var(--color-bg-soft);
}

.sub-tree-row input[type='checkbox'] {
  flex: none;
  width: 15px;
  height: 15px;
  margin: 0;
  accent-color: var(--color-primary);
  cursor: pointer;
}

.sub-tree-root {
  border-bottom: 1px solid var(--color-border);
  padding: 3px 4px;
  font-weight: 650;
}

.sub-tree-small {
  padding: 2px 4px 2px 24px;
}

.sub-tree-leaf {
  padding: 2px 4px 2px 9px;
  color: var(--color-text-secondary);
}

.sub-tree-leaf .sub-tree-name {
  font-size: 13px;
}

.sub-tree-toggle {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: 0;
  border-radius: var(--radius-xs);
  background: transparent;
  color: var(--color-text-secondary);
  cursor: pointer;
}

.sub-tree-toggle:hover {
  background: var(--color-bg-muted);
  color: var(--color-text);
}

.sub-tree-toggle-spacer {
  flex: none;
  width: 24px;
}

.sub-tree-check {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  cursor: pointer;
  padding: 4px 0;
}

.sub-tree-name {
  min-width: 0;
  color: var(--color-text);
  font-size: 13.5px;
  line-height: 1.5;
  word-break: break-word;
}

.sub-tree-leaf .sub-tree-name {
  flex: 1;
}

.sub-tree-sub-count {
  flex: none;
  color: var(--color-text-muted);
  font-size: 11.5px;
  font-weight: 400;
  font-variant-numeric: tabular-nums;
}

.sub-tree-count {
  flex: none;
  margin-left: auto;
  padding-right: 4px;
  color: var(--color-text-muted);
  font-size: 11.5px;
  font-weight: 400;
  font-variant-numeric: tabular-nums;
}

.sub-tree-children {
  margin-left: 12px;
  border-left: 1px solid var(--color-border);
}

.sub-tree-grandchildren {
  margin-left: 36px;
  border-left: 1px solid var(--color-border);
}

.sub-side {
  display: flex;
  flex-direction: column;
  gap: 16px;
  position: sticky;
  top: 128px;
}

.sub-settings-card {
  display: flex;
  flex-direction: column;
}

.channel-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 15px;
}

.channel-option {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 10px 11px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  cursor: pointer;
  transition: border-color var(--duration-fast), background-color var(--duration-fast);
}

.channel-option:hover {
  border-color: var(--color-border-strong);
}

.channel-option.active {
  border-color: var(--color-primary-border);
  background: var(--color-primary-soft);
}

.channel-option.disabled {
  cursor: not-allowed;
  opacity: 0.65;
}

.channel-option input[type='radio'] {
  flex: none;
  width: 15px;
  height: 15px;
  margin: 3px 0 0;
  accent-color: var(--color-primary);
}

.channel-icon {
  flex: none;
  font-size: 15px;
  line-height: 1.4;
}

.channel-body {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.channel-name {
  color: var(--color-text);
  font-size: 13px;
  font-weight: 600;
}

.channel-contact {
  color: var(--color-text-secondary);
  font-size: 12px;
  line-height: 1.5;
  word-break: break-all;
}

.channel-missing {
  color: var(--color-warning);
  font-size: 11.5px;
  line-height: 1.5;
}

.current-contact {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px 8px;
  margin-top: 14px;
  padding: 10px 11px;
  border-radius: var(--radius-sm);
  background: var(--color-bg-soft);
  font-size: 12.5px;
}

.current-contact-label {
  color: var(--color-text-muted);
}

.current-contact strong {
  color: var(--color-text);
  font-weight: 650;
  word-break: break-all;
}

.current-contact-empty {
  color: var(--color-warning);
}

.current-contact-channel {
  margin-left: auto;
  padding: 1px 7px;
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  font-size: 11.5px;
}

.sub-updated {
  margin-top: 9px;
  color: var(--color-text-muted);
  font-size: 11.5px;
}

.sub-save-error {
  margin-top: 12px;
  align-items: flex-start;
}

.sub-save-btn {
  margin-top: 16px;
}

.sub-save-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.sub-save-hint {
  margin-top: 8px;
  color: var(--color-text-muted);
  font-size: 11.5px;
  line-height: 1.6;
  text-align: center;
}

.sub-summary-card {
  background: var(--color-bg-soft);
}

.summary-stat {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-top: 10px;
}

.summary-number {
  color: var(--color-primary);
  font-size: 26px;
  font-weight: 750;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.summary-unit {
  color: var(--color-text-secondary);
  font-size: 12.5px;
}

.summary-tips {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 12px;
  color: var(--color-text-secondary);
  font-size: 12px;
  line-height: 1.6;
}

.summary-tips li {
  position: relative;
  padding-left: 11px;
}

.summary-tips li::before {
  content: '·';
  position: absolute;
  left: 1px;
  top: -1px;
  color: var(--color-primary);
  font-weight: 800;
}

.sub-skeleton-row {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 11px 0;
  border-bottom: 1px solid var(--color-border);
}

.skeleton-title-lg {
  width: 150px;
  height: 18px;
  margin-bottom: 16px;
}

.skeleton-check {
  flex: none;
  width: 14px;
  height: 14px;
  border-radius: 3px;
}

.skeleton-label {
  height: 14px;
}

.skeleton-block {
  height: 62px;
  margin-top: 12px;
}

.skeleton-btn {
  height: 40px;
  margin-top: 20px;
}

@media (max-width: 1023px) {
  .sub-layout {
    grid-template-columns: 1fr;
  }

  .sub-side {
    position: static;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: start;
  }

  .sub-tree {
    max-height: 500px;
  }
}

@media (max-width: 767px) {
  .sub-card {
    padding: 16px 14px;
  }

  .sub-card-head {
    flex-direction: column;
    gap: 8px;
  }

  .sub-tree-actions {
    align-self: flex-start;
  }

  .sub-side {
    grid-template-columns: 1fr;
  }

  .sub-tree-small {
    padding-left: 16px;
  }

  .sub-tree-leaf {
    padding-left: 7px;
  }

  .sub-tree-children {
    margin-left: 8px;
  }

  .sub-tree-grandchildren {
    margin-left: 24px;
  }

  .sub-tree {
    max-height: 460px;
  }
}
</style>
