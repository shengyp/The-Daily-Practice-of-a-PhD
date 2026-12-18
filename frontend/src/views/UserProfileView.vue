<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { api } from '@/api'
import ArticleRow from '@/components/ArticleRow.vue'
import EmptyState from '@/components/EmptyState.vue'
import SkeletonList from '@/components/SkeletonList.vue'

const route = useRoute()
const loading = ref(true)
const error = ref('')
const profile = ref(null)
const resources = ref([])

const userId = computed(() => String(route.params.id || ''))
const initial = computed(() => (profile.value?.nickname || '投').trim().slice(0, 1))
const roleLabel = computed(() => (profile.value?.role === 'admin' ? '管理员' : '投稿者'))

function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

async function load() {
  loading.value = true
  error.value = ''
  try {
    const data = await api.getUserProfile(userId.value)
    profile.value = data.user
    resources.value = data.resources || []
  } catch (err) {
    profile.value = null
    resources.value = []
    error.value = err?.message || '投稿者信息加载失败'
  } finally {
    loading.value = false
  }
}

watch(userId, load, { immediate: true })
</script>

<template>
  <div class="page user-profile-page">
    <div class="container">
      <div class="user-profile-top">
        <router-link to="/" class="btn btn-sm btn-ghost">← 返回首页</router-link>
      </div>

      <div v-if="loading" class="card user-profile-skeleton" aria-hidden="true">
        <div class="skeleton skeleton-avatar"></div>
        <div class="user-profile-skeleton-lines">
          <div class="skeleton skeleton-line-sm"></div>
          <div class="skeleton skeleton-line"></div>
        </div>
      </div>

      <div v-else-if="error" class="card user-profile-error">
        <span class="user-profile-error-icon" aria-hidden="true">!</span>
        <h1 class="page-title">无法查看该投稿者</h1>
        <p class="user-profile-error-text">{{ error }}</p>
        <router-link to="/" class="btn btn-primary">返回首页</router-link>
      </div>

      <template v-else-if="profile">
        <section class="card user-profile-hero">
          <div class="user-profile-avatar" aria-hidden="true">{{ initial }}</div>
          <div class="user-profile-main">
            <div class="user-profile-name-row">
              <h1 class="user-profile-name">{{ profile.nickname }}</h1>
              <span class="tag" :class="profile.role === 'admin' ? 'tag-primary' : 'tag-gold'">
                {{ roleLabel }}
              </span>
            </div>
            <p class="user-profile-bio">
              共公开 {{ resources.length }} 条投稿资源<template v-if="profile.createdAt"> · 加入于 {{ formatDate(profile.createdAt) }}</template>
            </p>
          </div>
        </section>

        <section class="user-profile-resources" aria-label="公开投稿资源">
          <div class="user-profile-section-head">
            <div>
              <h2 class="user-profile-section-title">公开投稿资源</h2>
              <p class="user-profile-section-desc">这里展示该投稿者通过审核的资源；选择匿名投稿的资源不会出现在此。</p>
            </div>
          </div>

          <div v-if="!resources.length" class="card user-profile-empty">
            <EmptyState
              icon="📄"
              title="暂无可展示的资源"
              description="该投稿者还没有公开的投稿收录，或者全部投稿选择了匿名。"
            >
              <router-link to="/" class="btn btn-primary">去首页看看</router-link>
            </EmptyState>
          </div>

          <div v-else class="card user-profile-list-card">
            <ul class="article-list">
              <ArticleRow v-for="article in resources" :key="article.id" :article="article" />
            </ul>
          </div>
        </section>
      </template>
    </div>
  </div>
</template>

<style scoped>
.user-profile-page {
  padding-top: 24px;
  padding-bottom: 52px;
}

.user-profile-top {
  margin-bottom: 14px;
}

.user-profile-hero {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 22px 24px;
  margin-bottom: 22px;
  background:
    radial-gradient(circle at 92% -20%, rgba(79, 70, 229, 0.08), transparent 44%),
    var(--color-surface);
}

.user-profile-avatar {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border: 1px solid var(--color-primary-border);
  border-radius: 20px;
  background: linear-gradient(145deg, #eef2ff, #e0e7ff);
  color: var(--color-primary);
  font-size: 26px;
  font-weight: 750;
}

.user-profile-main {
  min-width: 0;
}

.user-profile-name-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.user-profile-name {
  font-size: 22px;
  font-weight: 700;
}

.user-profile-bio {
  margin-top: 4px;
  color: var(--color-text-secondary);
  font-size: 13px;
}

.user-profile-section-head {
  margin-bottom: 12px;
}

.user-profile-section-title {
  font-size: 18px;
  font-weight: 700;
}

.user-profile-section-desc {
  margin-top: 4px;
  color: var(--color-text-secondary);
  font-size: 13px;
}

.user-profile-list-card {
  padding: 4px 18px;
}

.user-profile-empty {
  padding: 8px;
}

.user-profile-skeleton {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px;
}

.skeleton-avatar {
  width: 64px;
  height: 64px;
  border-radius: 20px;
  flex: none;
}

.user-profile-skeleton-lines {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.user-profile-error {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 36px 24px;
  text-align: center;
}

.user-profile-error-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--color-danger-soft, #fef2f2);
  color: var(--color-danger, #dc2626);
  font-size: 20px;
  font-weight: 700;
}

.user-profile-error-text {
  color: var(--color-text-secondary);
  font-size: 13.5px;
  margin-bottom: 4px;
}

@media (max-width: 767px) {
  .user-profile-hero {
    padding: 18px 16px;
  }

  .user-profile-list-card {
    padding: 2px 12px;
  }
}
</style>
