<script setup>
import { onBeforeUnmount, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { useAuthModal } from '@/composables/useAuthModal'
import { lockBody, unlockBody } from '@/composables/useBodyLock'

const props = defineProps({
  open: { type: Boolean, default: false },
  roots: { type: Array, default: () => [] },
})
const emit = defineEmits(['close'])

const route = useRoute()
const { currentUser, isLoggedIn, logout } = useAuth()
const { openAuthModal } = useAuthModal()

const openRootId = ref('')
const openSmallId = ref('')
let locked = false

function toggleRoot(root) {
  if (openRootId.value === root.id) {
    openRootId.value = ''
    openSmallId.value = ''
  } else {
    openRootId.value = root.id
    openSmallId.value = ''
  }
}

function toggleSmall(small) {
  openSmallId.value = openSmallId.value === small.id ? '' : small.id
}

function handleNavigate() {
  emit('close')
}

function handleLogin() {
  emit('close')
  openAuthModal({ redirect: route.fullPath === '/login' ? '/' : route.fullPath })
}

function handleRegister() {
  emit('close')
  openAuthModal({ redirect: route.fullPath === '/login' ? '/' : route.fullPath, initialTab: 'register' })
}

function onKeydown(event) {
  if (event.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  (open) => {
    if (open && !locked) {
      locked = true
      lockBody()
      document.addEventListener('keydown', onKeydown)
    } else if (!open && locked) {
      locked = false
      unlockBody()
      document.removeEventListener('keydown', onKeydown)
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  if (locked) {
    locked = false
    unlockBody()
    document.removeEventListener('keydown', onKeydown)
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="open" class="drawer-root" role="dialog" aria-modal="true" aria-label="站点导航">
        <div class="drawer-overlay" @click="emit('close')"></div>
        <aside class="drawer-panel">
          <div class="drawer-head">
            <router-link to="/" class="drawer-brand" @click="handleNavigate">
              <span class="drawer-brand-mark">PhD</span>
              <span class="drawer-brand-name">博士修行</span>
            </router-link>
            <button type="button" class="drawer-close" aria-label="关闭导航" @click="emit('close')">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div class="drawer-scroll">
            <router-link to="/search" class="drawer-quick-link" @click="handleNavigate">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.2-3.2" />
              </svg>
              搜索文章
            </router-link>
            <router-link to="/submit" class="drawer-quick-link" @click="handleNavigate">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
              投稿推荐
            </router-link>

            <nav class="drawer-nav" aria-label="栏目手风琴导航">
              <div v-for="root in roots" :key="root.id" class="drawer-section">
                <div class="drawer-row drawer-root-row">
                  <router-link
                    :to="`/category/${root.slug}`"
                    class="drawer-node-link drawer-root-link"
                    @click="handleNavigate"
                  >
                    <span class="drawer-root-icon" aria-hidden="true">{{ root.icon }}</span>
                    <span class="drawer-root-name">{{ root.name }}</span>
                    <span class="drawer-count">{{ root.articleCount }}</span>
                  </router-link>
                  <button
                    type="button"
                    class="drawer-toggle"
                    :aria-expanded="openRootId === root.id"
                    :aria-label="`展开 ${root.name} 子栏目`"
                    @click="toggleRoot(root)"
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" :class="{ rotated: openRootId === root.id }">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                </div>

                <div v-if="openRootId === root.id" class="drawer-children">
                  <div v-for="small in root.children" :key="small.id" class="drawer-small-block">
                    <div class="drawer-row drawer-small-row">
                      <router-link
                        :to="`/category/${small.slug}`"
                        class="drawer-node-link drawer-small-link"
                        @click="handleNavigate"
                      >
                        <span>{{ small.name }}</span>
                        <span class="drawer-count">{{ small.articleCount }}</span>
                      </router-link>
                      <button
                        v-if="small.children.length"
                        type="button"
                        class="drawer-toggle"
                        :aria-expanded="openSmallId === small.id"
                        :aria-label="`展开 ${small.name} 第三级栏目`"
                        @click="toggleSmall(small)"
                      >
                        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" :class="{ rotated: openSmallId === small.id }">
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </button>
                    </div>
                    <div v-if="small.children.length && openSmallId === small.id" class="drawer-thirds">
                      <router-link
                        v-for="third in small.children"
                        :key="third.id"
                        :to="`/category/${third.slug}`"
                        class="drawer-node-link drawer-third-link"
                        @click="handleNavigate"
                      >
                        <span class="drawer-third-dot"></span>
                        <span>{{ third.name }}</span>
                        <span class="drawer-count">{{ third.articleCount }}</span>
                      </router-link>
                    </div>
                  </div>
                </div>
              </div>
            </nav>
          </div>

          <div class="drawer-account">
            <template v-if="isLoggedIn">
              <div class="drawer-account-user">
                <span class="drawer-avatar">{{ currentUser.nickname.slice(0, 1) }}</span>
                <div class="drawer-account-text">
                  <strong>{{ currentUser.nickname }}</strong>
                  <span>{{ currentUser.role === 'admin' ? '管理员' : currentUser.email || currentUser.phone }}</span>
                </div>
              </div>
              <div class="drawer-account-actions">
                <router-link to="/me" class="btn btn-sm" @click="handleNavigate">个人主页</router-link>
                <router-link to="/settings" class="btn btn-sm" @click="handleNavigate">设置</router-link>
                <router-link v-if="currentUser.role === 'admin'" to="/admin/submissions" class="btn btn-sm" @click="handleNavigate">后台管理</router-link>
                <router-link v-if="currentUser.role === 'admin'" to="/admin/categories" class="btn btn-sm" @click="handleNavigate">栏目管理</router-link>
                <button type="button" class="btn btn-sm btn-ghost" @click="handleNavigate(); logout()">退出登录</button>
              </div>
            </template>
            <template v-else>
              <div class="drawer-auth-title">登录后可收藏、投稿与订阅栏目</div>
              <div class="drawer-account-actions">
                <button type="button" class="btn btn-primary btn-block" @click="handleLogin">登录</button>
                <button type="button" class="btn btn-block" @click="handleRegister">注册</button>
              </div>
            </template>
          </div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer-root {
  position: fixed;
  inset: 0;
  z-index: var(--z-drawer);
}

.drawer-overlay {
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.4);
}

.drawer-panel {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  width: min(88vw, 360px);
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
  box-shadow: var(--shadow-pop);
  border-right: 1px solid var(--color-border);
}

.drawer-head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid var(--color-border);
}

.drawer-brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
}

.drawer-brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 11px;
  background: var(--color-primary);
  color: #fff;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.drawer-brand-name {
  font-size: 16px;
  font-weight: 750;
  color: var(--color-text);
}

.drawer-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-pill);
  color: var(--color-text-secondary);
}

.drawer-close:hover {
  background: var(--color-bg-muted);
  color: var(--color-text);
}

.drawer-scroll {
  flex: 1;
  overflow-y: auto;
  padding: 10px 10px 16px;
}

.drawer-quick-link {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 10px 10px;
  border-radius: var(--radius-sm);
  color: var(--color-text-secondary);
  font-size: 14px;
  font-weight: 550;
}

.drawer-quick-link:hover {
  background: var(--color-bg-soft);
  color: var(--color-text);
}

.drawer-nav {
  margin-top: 6px;
  border-top: 1px solid var(--color-border);
  padding-top: 6px;
}

.drawer-section {
  border-bottom: 1px solid var(--color-border);
}

.drawer-row {
  display: flex;
  align-items: center;
  gap: 4px;
}

.drawer-node-link {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 10px;
  border-radius: var(--radius-sm);
  color: var(--color-text);
  line-height: 1.45;
}

.drawer-node-link:hover {
  background: var(--color-bg-soft);
  color: var(--color-primary);
}

.drawer-root-link {
  font-size: 14.5px;
  font-weight: 650;
}

.drawer-root-icon {
  font-size: 16px;
}

.drawer-root-name {
  flex: 1;
}

.drawer-count {
  flex: none;
  margin-left: auto;
  padding: 1px 7px;
  border-radius: var(--radius-pill);
  background: var(--color-bg-muted);
  color: var(--color-text-muted);
  font-size: 11.5px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}

.drawer-toggle {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: var(--radius-sm);
  color: var(--color-text-secondary);
}

.drawer-toggle:hover {
  background: var(--color-bg-muted);
  color: var(--color-text);
}

.drawer-toggle svg {
  transition: transform var(--duration-fast);
}

.drawer-toggle svg.rotated {
  transform: rotate(180deg);
}

.drawer-children {
  padding: 0 0 8px 10px;
}

.drawer-small-row .drawer-node-link {
  padding: 8px 10px;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text);
}

.drawer-thirds {
  margin-left: 12px;
  padding-left: 8px;
  border-left: 1px solid var(--color-border);
}

.drawer-third-link {
  padding: 7px 10px;
  font-size: 13px;
  color: var(--color-text-secondary);
}

.drawer-third-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--color-border-strong);
  flex: none;
}

.drawer-account {
  flex: none;
  border-top: 1px solid var(--color-border);
  padding: 14px 16px 16px;
  background: var(--color-bg-soft);
}

.drawer-account-user {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.drawer-avatar {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-pill);
  background: var(--color-primary);
  color: #fff;
  font-size: 14px;
  font-weight: 700;
}

.drawer-account-text {
  min-width: 0;
  display: flex;
  flex-direction: column;
  font-size: 13px;
  line-height: 1.45;
}

.drawer-account-text span {
  color: var(--color-text-secondary);
  font-size: 11.5px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.drawer-account-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.drawer-account-actions .btn {
  flex: 1 1 auto;
}

.drawer-auth-title {
  margin-bottom: 9px;
  color: var(--color-text-secondary);
  font-size: 12.5px;
}

.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 200ms var(--ease-out);
}

.drawer-enter-active .drawer-panel,
.drawer-leave-active .drawer-panel {
  transition: transform 220ms var(--ease-out);
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}

.drawer-enter-from .drawer-panel,
.drawer-leave-to .drawer-panel {
  transform: translateX(-100%);
}
</style>
