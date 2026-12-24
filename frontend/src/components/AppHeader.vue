<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { api } from '@/api'
import { useAuth } from '@/composables/useAuth'
import { useAuthModal } from '@/composables/useAuthModal'
import { useToast } from '@/composables/useToast'
import ConfirmDialog from './ConfirmDialog.vue'
import HeaderDrawer from './HeaderDrawer.vue'

const route = useRoute()
const router = useRouter()
const toast = useToast()
const { currentUser, isLoggedIn, isAdmin, logout } = useAuth()
const { openAuthModal } = useAuthModal()

const roots = ref([])
const rootsLoading = ref(true)
const drawerOpen = ref(false)
const userMenuOpen = ref(false)
const logoutOpen = ref(false)
const loggingOut = ref(false)

const navWrap = ref(null)
const userMenuWrap = ref(null)

const megaRootId = ref('')
const activeSmallId = ref('')
let closeTimer = null

const megaRoot = computed(() => roots.value.find((root) => root.id === megaRootId.value) || null)
const activeSmall = computed(
  () => megaRoot.value?.children.find((small) => small.id === activeSmallId.value) || null,
)
// Only sub-categories that actually have grandchildren get a third-level panel.
const activeThirdSmall = computed(() => {
  const small = activeSmall.value
  return small && small.children && small.children.length ? small : null
})

function findInTree(node, slug) {
  if (!node) return false
  if (node.slug === slug) return true
  return (node.children || []).some((child) => findInTree(child, slug))
}

const activeRootId = computed(() => {
  const slug = route.params.slug
  if (!slug) return ''
  const root = roots.value.find((item) => findInTree(item, slug))
  return root?.id || ''
})

async function loadRoots() {
  rootsLoading.value = true
  try {
    roots.value = await api.getCategoryTree()
  } catch (error) {
    roots.value = []
  } finally {
    rootsLoading.value = false
  }
}

function cancelClose() {
  if (closeTimer) {
    window.clearTimeout(closeTimer)
    closeTimer = null
  }
}

function openRoot(root) {
  cancelClose()
  if (megaRootId.value === root.id) {
    activeSmallId.value = ''
    return
  }
  megaRootId.value = root.id
  // The third-level panel stays hidden until a small category with children is hovered/focused.
  activeSmallId.value = ''
}

function setActiveSmall(small) {
  cancelClose()
  activeSmallId.value = small && small.children && small.children.length ? small.id : ''
}

function closeMega() {
  cancelClose()
  megaRootId.value = ''
  activeSmallId.value = ''
}

function scheduleClose() {
  cancelClose()
  closeTimer = window.setTimeout(() => {
    megaRootId.value = ''
    activeSmallId.value = ''
    closeTimer = null
  }, 180)
}

function onFocusOut(event) {
  if (!navWrap.value) return
  if (!event.relatedTarget || !navWrap.value.contains(event.relatedTarget)) {
    scheduleClose()
  }
}

function openLogin(initialTab = 'login') {
  userMenuOpen.value = false
  const redirect = route.fullPath === '/login' ? '/' : route.fullPath
  openAuthModal({ redirect, initialTab })
}

function onDocumentClick(event) {
  if (navWrap.value && !navWrap.value.contains(event.target)) closeMega()
  if (userMenuWrap.value && !userMenuWrap.value.contains(event.target)) userMenuOpen.value = false
}

function handleKeydown(event) {
  if (event.key === 'Escape') {
    closeMega()
    userMenuOpen.value = false
  }
}

function toggleUserMenu() {
  userMenuOpen.value = !userMenuOpen.value
}

function askLogout() {
  userMenuOpen.value = false
  logoutOpen.value = true
}

async function confirmLogout() {
  if (loggingOut.value) return
  loggingOut.value = true
  try {
    await logout()
    logoutOpen.value = false
    toast.success('已退出登录')
    if (route.meta.requiresAuth || route.meta.requiresAdmin) router.push('/')
  } catch (error) {
    toast.error(error?.message || '退出登录失败')
  } finally {
    loggingOut.value = false
  }
}

watch(
  () => route.fullPath,
  () => {
    userMenuOpen.value = false
    closeMega()
  },
)

onMounted(() => {
  loadRoots()
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  cancelClose()
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <header class="site-header">
    <div class="header-top">
      <div class="container header-top-inner">
        <router-link to="/" class="brand" aria-label="PhD · 博士修行 首页">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 6L4 12l12 6 12-6-12-6z" />
              <path d="M9 15v6.5c0 2 3.1 3.5 7 3.5s7-1.5 7-3.5V15" />
              <path d="M28 12v8" />
            </svg>
          </span>
          <span class="brand-text">
            <span class="brand-name">PhD<span class="brand-dot">·</span>博士修行</span>
            <span class="brand-sub">doing the PhD</span>
          </span>
        </router-link>

        <div class="header-actions">
          <router-link to="/search" class="header-search" aria-label="搜索文章" title="搜索文章">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.2-3.2" />
            </svg>
            <span>搜索</span>
          </router-link>

          <router-link v-if="isLoggedIn" to="/submit" class="btn btn-sm btn-ghost header-submit">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            投稿
          </router-link>

          <template v-if="isLoggedIn">
            <div ref="userMenuWrap" class="user-menu-wrap">
              <button
                type="button"
                class="user-trigger"
                :aria-expanded="userMenuOpen"
                aria-haspopup="menu"
                @click.stop="toggleUserMenu"
              >
                <span class="user-avatar" aria-hidden="true">{{ currentUser.nickname.slice(0, 1) }}</span>
                <span class="user-nickname">{{ currentUser.nickname }}</span>
                <svg class="user-caret" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <Transition name="menu">
                <div v-if="userMenuOpen" class="user-dropdown" role="menu">
                  <div class="user-dropdown-head">
                    <span class="user-avatar user-avatar-lg" aria-hidden="true">{{ currentUser.nickname.slice(0, 1) }}</span>
                    <div class="user-dropdown-id">
                      <strong>{{ currentUser.nickname }}</strong>
                      <span>{{ currentUser.email || currentUser.phone }}</span>
                    </div>
                    <span v-if="isAdmin" class="badge badge-primary">管理员</span>
                  </div>
                  <router-link to="/me" class="dropdown-item" role="menuitem" @click="userMenuOpen = false">
                    <span class="dropdown-icon">👤</span>个人主页
                  </router-link>
                  <router-link :to="{ path: '/me', query: { tab: 'favorites' } }" class="dropdown-item" role="menuitem" @click="userMenuOpen = false">
                    <span class="dropdown-icon">★</span>我的收藏
                  </router-link>
                  <router-link :to="{ path: '/me', query: { tab: 'submissions' } }" class="dropdown-item" role="menuitem" @click="userMenuOpen = false">
                    <span class="dropdown-icon">📝</span>我的投稿
                  </router-link>
                  <router-link :to="{ path: '/me', query: { tab: 'subscriptions' } }" class="dropdown-item" role="menuitem" @click="userMenuOpen = false">
                    <span class="dropdown-icon">🔔</span>我的订阅
                  </router-link>
                  <router-link to="/settings" class="dropdown-item" role="menuitem" @click="userMenuOpen = false">
                    <span class="dropdown-icon">⚙️</span>设置
                  </router-link>
                  <router-link v-if="isAdmin" to="/admin/submissions" class="dropdown-item" role="menuitem" @click="userMenuOpen = false">
                    <span class="dropdown-icon">🛠️</span>后台管理
                  </router-link>
                  <router-link v-if="isAdmin" to="/admin/categories" class="dropdown-item" role="menuitem" @click="userMenuOpen = false">
                    <span class="dropdown-icon">🗂️</span>栏目管理
                  </router-link>
                  <router-link v-if="isAdmin" to="/admin/edit-logs" class="dropdown-item" role="menuitem" @click="userMenuOpen = false">
                    <span class="dropdown-icon">📜</span>编辑日志
                  </router-link>
                  <div class="dropdown-divider"></div>
                  <button type="button" class="dropdown-item dropdown-logout" role="menuitem" @click="askLogout">
                    <span class="dropdown-icon">↩</span>退出登录
                  </button>
                </div>
              </Transition>
            </div>
          </template>
          <template v-else>
            <div class="header-auth desktop-auth">
              <button type="button" class="btn btn-sm btn-ghost" @click="openLogin()">登录</button>
              <button type="button" class="btn btn-sm btn-primary" @click="openLogin('register')">注册</button>
            </div>
          </template>

          <button
            type="button"
            class="hamburger"
            aria-label="打开导航"
            :aria-expanded="drawerOpen"
            @click="drawerOpen = true"
          >
            <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div class="header-nav-row">
      <div
        ref="navWrap"
        class="container nav-wrap"
        @mouseleave="scheduleClose"
        @focusout="onFocusOut"
        @keydown.esc="closeMega"
      >
        <nav class="root-nav" aria-label="栏目导航">
          <template v-if="roots.length">
            <div v-for="root in roots" :key="root.id" class="root-item">
              <router-link
                :to="`/category/${root.slug}`"
                class="root-link"
                :class="{ active: activeRootId === root.id, open: megaRootId === root.id }"
                @mouseenter="openRoot(root)"
                @focus="openRoot(root)"
                @click="closeMega"
              >
                {{ root.name }}
                <span v-if="megaRootId === root.id" class="root-active-bar" aria-hidden="true"></span>
              </router-link>
            </div>
          </template>
          <template v-else>
            <span v-if="rootsLoading" class="nav-loading">栏目加载中…</span>
          </template>
        </nav>

        <Transition name="mega">
          <div
            v-if="megaRoot"
            class="mega-panel"
            :class="{ 'has-right': !!activeThirdSmall }"
            role="region"
            :aria-label="`${megaRoot.name} 子栏目`"
            @mouseenter="cancelClose"
            @mouseleave="scheduleClose"
          >
            <div class="mega-left">
              <div class="mega-root-head">
                <span class="mega-root-icon" aria-hidden="true">{{ megaRoot.icon }}</span>
                <div class="mega-root-info">
                  <h3>{{ megaRoot.name }}</h3>
                  <p>{{ megaRoot.description }}</p>
                </div>
                <router-link :to="`/category/${megaRoot.slug}`" class="mega-view-all" @click="closeMega">
                  查看全部 <span aria-hidden="true">→</span>
                </router-link>
              </div>
              <ul class="mega-smalls">
                <li v-for="small in megaRoot.children" :key="small.id">
                  <router-link
                    :to="`/category/${small.slug}`"
                    class="mega-small-link"
                    :class="{ active: activeSmallId === small.id }"
                    @mouseenter="setActiveSmall(small)"
                    @focus="setActiveSmall(small)"
                    @click="closeMega"
                  >
                    <span class="mega-small-name">{{ small.name }}</span>
                    <span class="mega-count">{{ small.articleCount }}</span>
                    <svg
                      v-if="small.children && small.children.length"
                      class="mega-chevron"
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </router-link>
                </li>
              </ul>
            </div>
            <div
              v-if="activeThirdSmall"
              class="mega-right"
            >
              <div class="mega-right-head">
                <div>
                  <span class="mega-eyebrow">第三级栏目</span>
                  <h4>{{ activeThirdSmall.name }}</h4>
                </div>
                <router-link
                  :to="`/category/${activeThirdSmall.slug}`"
                  class="mega-view-all"
                  @click="closeMega"
                >
                  进入栏目 <span aria-hidden="true">→</span>
                </router-link>
              </div>
              <ul class="mega-thirds">
                <li v-for="third in activeThirdSmall.children" :key="third.id">
                  <router-link
                    :to="`/category/${third.slug}`"
                    class="mega-third-link"
                    @click="closeMega"
                  >
                    <span class="mega-third-dot" aria-hidden="true"></span>
                    <span class="mega-third-name">{{ third.name }}</span>
                    <span class="mega-count">{{ third.articleCount }}</span>
                  </router-link>
                </li>
              </ul>
            </div>
          </div>
        </Transition>
      </div>
    </div>

    <HeaderDrawer :open="drawerOpen" :roots="roots" @close="drawerOpen = false" />
    <ConfirmDialog
      :open="logoutOpen"
      title="退出登录"
      message="确定要退出当前账号吗？收藏、投稿与订阅数据保存在服务器，下次登录后继续使用。"
      confirm-text="退出登录"
      tone="danger"
      :loading="loggingOut"
      @update:open="logoutOpen = $event"
      @confirm="confirmLogout"
    />
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: var(--z-header);
  background: rgba(255, 255, 255, 0.96);
  border-bottom: 1px solid var(--color-border);
  backdrop-filter: blur(12px);
}

.header-top {
  border-bottom: 1px solid transparent;
}

.header-top-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 64px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex: none;
  color: var(--color-text);
}

.brand:hover {
  color: var(--color-text);
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: var(--color-primary);
  color: #fff;
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.22);
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}

.brand-name {
  font-size: 17px;
  font-weight: 750;
  letter-spacing: -0.02em;
}

.brand-dot {
  margin: 0 5px;
  color: var(--color-primary);
  font-weight: 800;
}

.brand-sub {
  color: var(--color-text-muted);
  font-size: 10.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.header-search {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 12px;
  border: 1px solid transparent;
  border-radius: var(--radius-pill);
  color: var(--color-text-secondary);
  font-size: 13.5px;
  font-weight: 500;
  transition: background-color var(--duration-fast), color var(--duration-fast), border-color var(--duration-fast);
}

.header-search:hover {
  background: var(--color-bg-soft);
  border-color: var(--color-border);
  color: var(--color-text);
}

.header-auth {
  display: flex;
  align-items: center;
  gap: 6px;
}

.user-menu-wrap {
  position: relative;
}

.user-trigger {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 38px;
  padding: 0 9px 0 4px;
  border: 1px solid transparent;
  border-radius: var(--radius-pill);
  transition: background-color var(--duration-fast), border-color var(--duration-fast);
}

.user-trigger:hover,
.user-trigger[aria-expanded='true'] {
  background: var(--color-bg-soft);
  border-color: var(--color-border);
}

.user-avatar {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: var(--radius-pill);
  background: linear-gradient(135deg, #6366f1, #4f46e5);
  color: #fff;
  font-size: 13px;
  font-weight: 700;
}

.user-avatar-lg {
  width: 38px;
  height: 38px;
  font-size: 15px;
}

.user-nickname {
  max-width: 96px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--color-text);
  font-size: 13.5px;
  font-weight: 550;
}

.user-caret {
  color: var(--color-text-muted);
}

.user-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 246px;
  padding: 7px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-pop);
  z-index: calc(var(--z-header) + 2);
}

.user-dropdown-head {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 8px 12px;
  margin-bottom: 4px;
  border-bottom: 1px solid var(--color-border);
}

.user-dropdown-id {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  font-size: 13px;
  line-height: 1.45;
}

.user-dropdown-id strong {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 650;
}

.user-dropdown-id span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--color-text-secondary);
  font-size: 11.5px;
}

.dropdown-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 9px;
  border-radius: var(--radius-sm);
  color: var(--color-text-secondary);
  font-size: 13.5px;
  text-align: left;
  transition: background-color var(--duration-fast), color var(--duration-fast);
}

.dropdown-item:hover {
  background: var(--color-bg-soft);
  color: var(--color-text);
}

.dropdown-icon {
  width: 18px;
  text-align: center;
  font-size: 13px;
  line-height: 1;
}

.dropdown-divider {
  height: 1px;
  margin: 5px 8px;
  background: var(--color-border);
}

.dropdown-logout {
  color: var(--color-danger);
}

.dropdown-logout:hover {
  background: var(--color-danger-soft);
  color: var(--color-danger);
}

.hamburger {
  display: none;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: var(--radius-sm);
  color: var(--color-text);
}

.hamburger:hover {
  background: var(--color-bg-muted);
}

.header-nav-row {
  display: block;
}

.nav-wrap {
  position: relative;
  height: 46px;
}

.root-nav {
  display: flex;
  align-items: stretch;
  gap: 2px;
  height: 46px;
  overflow-x: auto;
  white-space: nowrap;
  scrollbar-width: none;
}

.root-nav::-webkit-scrollbar {
  display: none;
}

.root-item {
  display: flex;
  flex: 0 0 auto;
}

.root-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 12px;
  color: var(--color-text-secondary);
  font-size: 13.5px;
  font-weight: 550;
  letter-spacing: 0.005em;
  transition: color var(--duration-fast);
}

.root-link:hover,
.root-link.active,
.root-link.open {
  color: var(--color-primary);
}

.root-active-bar {
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 0;
  height: 2px;
  border-radius: 2px 2px 0 0;
  background: var(--color-primary);
}

.nav-loading {
  display: inline-flex;
  align-items: center;
  color: var(--color-text-muted);
  font-size: 13px;
}

.mega-panel {
  position: absolute;
  top: 46px;
  left: 0;
  right: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-height: 260px;
  max-height: calc(100vh - 140px);
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-top: none;
  border-radius: 0 0 var(--radius-lg) var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-pop);
  z-index: var(--z-mega);
}

.mega-left,
.mega-right {
  min-width: 0;
  padding: 20px 22px 22px;
  overflow-y: auto;
}

.mega-panel.has-right {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
}

.mega-left {
  border-right: none;
}

.mega-panel.has-right .mega-left {
  border-right: 1px solid var(--color-border);
}

.mega-root-head {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding-bottom: 14px;
  margin-bottom: 10px;
  border-bottom: 1px solid var(--color-border);
}

.mega-root-icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-soft);
  font-size: 19px;
}

.mega-root-info {
  min-width: 0;
  flex: 1;
}

.mega-root-info h3 {
  font-size: 15.5px;
  font-weight: 700;
  margin-bottom: 3px;
}

.mega-root-info p {
  color: var(--color-text-secondary);
  font-size: 12px;
  line-height: 1.55;
}

.mega-view-all {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  margin-top: 2px;
  color: var(--color-primary);
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
}

.mega-view-all:hover {
  color: var(--color-primary-hover);
}

.mega-smalls {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.mega-small-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  color: var(--color-text);
  font-size: 13.5px;
  transition: background-color var(--duration-fast), color var(--duration-fast);
}

.mega-small-link:hover,
.mega-small-link.active,
.mega-small-link:focus-visible {
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.mega-small-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mega-count {
  flex: none;
  padding: 1px 7px;
  border-radius: var(--radius-pill);
  background: var(--color-bg-muted);
  color: var(--color-text-muted);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  font-weight: 500;
}

.mega-small-link.active .mega-count,
.mega-small-link:hover .mega-count {
  background: rgba(79, 70, 229, 0.1);
  color: var(--color-primary);
}

.mega-chevron {
  flex: none;
  color: var(--color-text-muted);
}

.mega-right-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 12px;
  margin-bottom: 10px;
  border-bottom: 1px solid var(--color-border);
}

.mega-eyebrow {
  display: block;
  margin-bottom: 3px;
  color: var(--color-text-muted);
  font-size: 10.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.mega-right-head h4 {
  font-size: 15px;
  font-weight: 700;
}

.mega-thirds {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px 10px;
}

.mega-third-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 8px;
  border-radius: var(--radius-sm);
  color: var(--color-text-secondary);
  font-size: 13px;
  transition: background-color var(--duration-fast), color var(--duration-fast);
}

.mega-third-link:hover,
.mega-third-link:focus-visible {
  background: var(--color-bg-soft);
  color: var(--color-primary);
}

.mega-third-dot {
  flex: none;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--color-border-strong);
}

.mega-third-link:hover .mega-third-dot {
  background: var(--color-primary);
}

.mega-third-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mega-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 180px;
  padding: 18px;
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-soft);
  color: var(--color-text-secondary);
  font-size: 13px;
  text-align: center;
}

.mega-enter-active,
.mega-leave-active {
  transition: opacity 160ms var(--ease-out), transform 160ms var(--ease-out);
}

.mega-enter-from,
.mega-leave-to {
  opacity: 0;
  transform: translateY(-5px);
}

.menu-enter-active,
.menu-leave-active {
  transition: opacity 140ms var(--ease-out), transform 140ms var(--ease-out);
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@media (max-width: 1023px) {
  .header-nav-row {
    display: none;
  }

  .header-top-inner {
    height: 64px;
  }

  .hamburger {
    display: inline-flex;
  }

  .desktop-auth {
    display: none;
  }

  .header-submit {
    display: none;
  }

  .user-nickname,
  .user-caret {
    display: none;
  }

  .user-trigger {
    padding: 0 4px;
  }

  .header-search span {
    display: none;
  }

  .header-search {
    width: 36px;
    padding: 0;
    justify-content: center;
  }
}

@media (max-width: 420px) {
  .brand-sub {
    display: none;
  }

  .brand-name {
    font-size: 15.5px;
  }

  .brand-mark {
    width: 36px;
    height: 36px;
    border-radius: 10px;
  }

  .header-actions {
    gap: 3px;
  }
}
</style>
