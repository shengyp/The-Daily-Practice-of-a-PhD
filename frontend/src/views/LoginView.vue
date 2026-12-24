<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AuthPanel from '@/components/AuthPanel.vue'
import { useAuth } from '@/composables/useAuth'

const route = useRoute()
const router = useRouter()
const { currentUser, isLoggedIn } = useAuth()

const redirect = computed(() => {
  const raw = route.query.redirect
  if (typeof raw === 'string' && raw.startsWith('/') && !raw.startsWith('//')) return raw
  return '/'
})

const pageMessage = computed(() => {
  if (route.query.notice === 'admin') {
    return '后台管理仅管理员可访问，请使用管理员账号登录（admin@example.com）。'
  }
  if (route.query.redirect) return '登录成功后将自动返回你刚才访问的页面。'
  return ''
})
</script>

<template>
  <div class="page login-page">
    <div class="container login-container">
      <div v-if="isLoggedIn" class="notice notice-info login-already">
        <span>你当前已登录为 <strong>{{ currentUser.nickname }}</strong>，可以在下方切换账号，或直接进入个人中心。</span>
        <div class="login-already-actions">
          <router-link :to="{ path: '/me' }" class="btn btn-sm">个人中心</router-link>
          <router-link to="/" class="btn btn-sm btn-ghost">返回首页</router-link>
        </div>
      </div>

      <div class="login-card">
        <aside class="login-aside">
          <div class="aside-brand">
            <span class="aside-mark">PhD</span>
            <span>博士修行</span>
          </div>
          <h2>把读博路上的好文章，<br />收进自己的书架</h2>
          <p class="aside-desc">
            登录后可以收藏值得反复读的文章、订阅关心的栏目、推荐你发现的好内容。所有数据保存在服务器，方便跨设备使用。
          </p>
          <ul class="aside-points">
            <li><span class="aside-point-icon">★</span> 收藏文章，随时回来重读</li>
            <li><span class="aside-point-icon">🔔</span> 订阅栏目，按叶子栏目管理</li>
            <li><span class="aside-point-icon">✍️</span> 投稿推荐，审核后进入栏目</li>
          </ul>
          <div class="aside-quote">
            <p>“好的研究品味，来自长期、耐心地阅读。”</p>
            <span>— doing the PhD</span>
          </div>
        </aside>

        <section class="login-main">
          <div class="login-main-head">
            <h1 class="login-title">欢迎来到 PhD · 博士修行</h1>
            <p class="login-sub">登录或注册一个演示账号，开始收藏与订阅。</p>
          </div>
          <AuthPanel :message="pageMessage" @success="router.replace(redirect)" />
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  background: var(--color-bg-soft);
  padding-top: 36px;
  padding-bottom: 58px;
}

.login-container {
  max-width: 1040px;
}

.login-already {
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.login-already-actions {
  display: flex;
  gap: 6px;
  flex: none;
}

.login-card {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
}

.login-aside {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 32px 30px;
  background: linear-gradient(150deg, #f8faff 0%, #eef2ff 100%);
  border-right: 1px solid var(--color-border);
}

.login-aside::after {
  content: '';
  position: absolute;
  right: -70px;
  bottom: -90px;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(79, 70, 229, 0.12), transparent 68%);
  pointer-events: none;
}

.aside-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--color-text);
  font-size: 14.5px;
  font-weight: 700;
}

.aside-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: var(--color-primary);
  color: #fff;
  font-size: 11.5px;
  font-weight: 800;
}

.login-aside h2 {
  margin-top: 34px;
  font-size: 24px;
  font-weight: 750;
  line-height: 1.45;
  letter-spacing: -0.02em;
}

.aside-desc {
  margin-top: 14px;
  color: var(--color-text-secondary);
  font-size: 13px;
  line-height: 1.8;
}

.aside-points {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 22px;
  color: var(--color-text-secondary);
  font-size: 13px;
}

.aside-points li {
  display: flex;
  align-items: center;
  gap: 8px;
}

.aside-point-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  font-size: 12px;
}

.aside-quote {
  position: relative;
  z-index: 1;
  margin-top: auto;
  padding-top: 32px;
  color: var(--color-text-secondary);
}

.aside-quote p {
  font-size: 13px;
  line-height: 1.7;
}

.aside-quote span {
  display: block;
  margin-top: 4px;
  color: var(--color-text-muted);
  font-size: 11.5px;
}

.login-main {
  padding: 30px 34px 28px;
}

.login-main-head {
  margin-bottom: 18px;
}

.login-title {
  font-size: 21px;
  font-weight: 750;
  letter-spacing: -0.015em;
}

.login-sub {
  margin-top: 5px;
  color: var(--color-text-secondary);
  font-size: 13px;
}

@media (max-width: 860px) {
  .login-card {
    grid-template-columns: 1fr;
  }

  .login-aside {
    padding: 24px 24px 22px;
    border-right: none;
    border-bottom: 1px solid var(--color-border);
  }

  .login-aside h2 {
    margin-top: 20px;
    font-size: 20px;
  }

  .aside-points,
  .aside-quote {
    display: none;
  }

  .login-main {
    padding: 24px 22px;
  }
}

@media (max-width: 600px) {
  .login-page {
    padding-top: 20px;
    padding-bottom: 40px;
  }

  .login-already {
    flex-direction: column;
    align-items: flex-start;
  }

  .login-title {
    font-size: 19px;
  }

  .login-aside h2 br {
    display: none;
  }
}
</style>
