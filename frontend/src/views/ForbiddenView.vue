<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const route = useRoute()
const router = useRouter()
const { currentUser, isAdmin, isLoggedIn } = useAuth()

function safeRedirect(value, fallback = '/admin/submissions') {
  const path = typeof value === 'string' ? value : ''
  if (path.startsWith('/') && !path.startsWith('//')) return path
  return fallback
}

const fromPath = computed(() => safeRedirect(route.query.from))
const loggedIn = computed(() => isLoggedIn.value || !!currentUser.value)

const heading = computed(() => {
  if (!loggedIn.value) return '请先登录管理员账号'
  if (!isAdmin.value) return '当前账号没有管理员权限'
  return '暂时无法访问该页面'
})

const description = computed(() => {
  if (!loggedIn.value) {
    return '你访问的是后台管理页面，需要先使用管理员账号登录。登录成功后会自动回到刚才想访问的地址。'
  }
  if (!isAdmin.value) {
    return `账号「${currentUser.value?.nickname || '当前用户'}」不是管理员，无法进入投稿审核后台。可以切换为管理员账号后重试。`
  }
  return '页面可能已被移动或链接有误，请返回站点首页继续浏览。'
})

function goLogin() {
  const redirect = fromPath.value === '/403' ? '/admin/submissions' : fromPath.value
  router.push({ path: '/login', query: { redirect } })
}

function goBack() {
  if (window.history.length > 1) router.back()
  else router.push('/')
}
</script>

<template>
  <div class="page forbidden-page">
    <div class="container">
      <div class="forbidden-card card">
        <div class="forbidden-visual" aria-hidden="true">
          <span class="forbidden-code">403</span>
          <span class="forbidden-lock">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="5" y="10" width="14" height="10" rx="2.5" />
              <path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10" />
              <circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none" />
            </svg>
          </span>
        </div>

        <p class="forbidden-eyebrow">ACCESS DENIED</p>
        <h1 class="forbidden-title">{{ heading }}</h1>
        <p class="forbidden-desc">{{ description }}</p>

        <div class="forbidden-hint">
          <span class="forbidden-hint-label">后台入口</span>
          <span>仅管理员账号可进入投稿审核后台</span>
          <span class="forbidden-hint-sep" aria-hidden="true">·</span>
          <span>演示管理员账号 <code>admin@example.com</code></span>
        </div>

        <div class="forbidden-actions">
          <button v-if="!isAdmin" type="button" class="btn btn-primary" @click="goLogin">
            {{ loggedIn ? '切换管理员账号' : '去登录' }}
          </button>
          <button type="button" class="btn btn-ghost" @click="goBack">返回上一页</button>
          <router-link to="/" class="btn btn-ghost">回到首页</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.forbidden-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 62vh;
  padding-top: 36px;
  padding-bottom: 60px;
  background:
    radial-gradient(circle at 50% 0%, rgba(79, 70, 229, 0.055), transparent 44%),
    var(--color-bg);
}

.forbidden-card {
  max-width: 640px;
  margin: 0 auto;
  padding: 36px 34px 32px;
  text-align: center;
}

.forbidden-visual {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 8px;
}

.forbidden-code {
  background: linear-gradient(135deg, #4f46e5 10%, #818cf8 90%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-size: 64px;
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.06em;
}

.forbidden-lock {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: 1px solid var(--color-primary-border);
  border-radius: 15px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.forbidden-eyebrow {
  color: var(--color-text-muted);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.16em;
}

.forbidden-title {
  margin-top: 7px;
  font-size: 22px;
  font-weight: 750;
  letter-spacing: -0.02em;
  line-height: 1.4;
}

.forbidden-desc {
  max-width: 500px;
  margin: 9px auto 0;
  color: var(--color-text-secondary);
  font-size: 13.5px;
  line-height: 1.75;
}

.forbidden-hint {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px 8px;
  max-width: 100%;
  margin-top: 18px;
  padding: 8px 13px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-soft);
  color: var(--color-text-secondary);
  font-size: 11.5px;
  line-height: 1.6;
}

.forbidden-hint-label {
  color: var(--color-primary);
  font-weight: 600;
}

.forbidden-hint-sep {
  color: var(--color-border-strong);
}

.forbidden-hint code {
  padding: 1px 5px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background: #ffffff;
  color: var(--color-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  overflow-wrap: anywhere;
}

.forbidden-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 22px;
}

@media (max-width: 600px) {
  .forbidden-card {
    padding: 27px 18px 24px;
  }

  .forbidden-code {
    font-size: 52px;
  }

  .forbidden-lock {
    width: 40px;
    height: 40px;
    border-radius: 13px;
  }

  .forbidden-title {
    font-size: 19px;
  }

  .forbidden-desc {
    font-size: 13px;
  }

  .forbidden-actions {
    gap: 6px;
  }

  .forbidden-actions .btn {
    min-height: 36px;
    padding: 6px 13px;
    font-size: 13px;
  }
}
</style>
