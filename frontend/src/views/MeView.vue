<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { api } from '@/api'
import ArticleScope from '@/components/ArticleScope.vue'
import CategoryBreadcrumb from '@/components/CategoryBreadcrumb.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import SubmitterTag from '@/components/SubmitterTag.vue'
import EmptyState from '@/components/EmptyState.vue'
import SkeletonList from '@/components/SkeletonList.vue'
import SubscriptionManager from '@/components/SubscriptionManager.vue'
import { useAuth } from '@/composables/useAuth'
import { useFavorites } from '@/composables/useFavorites'
import { useToast } from '@/composables/useToast'

const route = useRoute()
const router = useRouter()
const { currentUser, isAdmin, logout, updateProfile } = useAuth()
const {
  favoriteEntries,
  favoritesLoading,
  favoritesError,
  favoriteCount,
  refreshFavorites,
} = useFavorites()
const toast = useToast()

const TABS = [
  { key: 'profile', label: '资料', icon: '👤' },
  { key: 'favorites', label: '我的收藏', icon: '★' },
  { key: 'submissions', label: '我的投稿', icon: '✍️' },
  { key: 'subscriptions', label: '我的订阅', icon: '🔔' },
]
const TAB_KEYS = TABS.map((tab) => tab.key)

const activeTab = computed(() =>
  TAB_KEYS.includes(route.query.tab) ? route.query.tab : 'profile',
)

function setTab(key) {
  if (key === activeTab.value) return
  router.replace({ path: '/me', query: key === 'profile' ? {} : { tab: key } })
}

/* ------------------------------ Shared helpers ----------------------------- */

function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function formatDateTime(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

/* --------------------------------- Profile -------------------------------- */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^1[3-9]\d{9}$/

const profileForm = reactive({ nickname: '', email: '', phone: '' })
const profileErrors = reactive({ nickname: '', email: '', phone: '', general: '' })
const profileTouched = reactive({ nickname: false, email: false, phone: false })
const profileSaving = ref(false)

const profileDirty = computed(() => {
  const user = currentUser.value
  if (!user) return false
  return (
    profileForm.nickname.trim() !== (user.nickname || '') ||
    profileForm.email.trim().toLowerCase() !== (user.email || '').toLowerCase() ||
    profileForm.phone.trim() !== (user.phone || '')
  )
})
const profileInitial = computed(() => (currentUser.value?.nickname || '博').trim().slice(0, 1))
const profileRoleLabel = computed(() => (isAdmin.value ? '管理员' : '注册用户'))

function fillProfileForm(user) {
  profileForm.nickname = user?.nickname || ''
  profileForm.email = user?.email || ''
  profileForm.phone = user?.phone || ''
  profileTouched.nickname = false
  profileTouched.email = false
  profileTouched.phone = false
  profileErrors.nickname = ''
  profileErrors.email = ''
  profileErrors.phone = ''
  profileErrors.general = ''
}

watch(currentUser, (user) => fillProfileForm(user), { immediate: true })

function validateNickname() {
  const value = profileForm.nickname.trim()
  if (!value) profileErrors.nickname = '请填写昵称'
  else if (value.length < 2 || value.length > 20) profileErrors.nickname = '昵称长度需为 2–20 个字符'
  else profileErrors.nickname = ''
  return !profileErrors.nickname
}

function validateEmailField() {
  const value = profileForm.email.trim()
  if (value && !EMAIL_RE.test(value)) profileErrors.email = '请输入正确的邮箱地址'
  else profileErrors.email = ''
  return !profileErrors.email
}

function validatePhoneField() {
  const value = profileForm.phone.trim()
  if (value && !PHONE_RE.test(value)) profileErrors.phone = '请输入正确的 11 位手机号'
  else profileErrors.phone = ''
  return !profileErrors.phone
}

function validateContactsTogether() {
  if (!profileForm.email.trim() && !profileForm.phone.trim()) {
    profileErrors.general = '邮箱和手机号至少保留一项，用于接收订阅通知'
    return false
  }
  profileErrors.general = ''
  return true
}

function validateProfile() {
  const okNickname = validateNickname()
  const okEmail = validateEmailField()
  const okPhone = validatePhoneField()
  const okContacts = validateContactsTogether()
  return okNickname && okEmail && okPhone && okContacts
}

async function saveProfile() {
  if (profileSaving.value) return
  profileTouched.nickname = true
  profileTouched.email = true
  profileTouched.phone = true
  if (!validateProfile()) return
  profileSaving.value = true
  try {
    await updateProfile({
      nickname: profileForm.nickname.trim(),
      email: profileForm.email.trim(),
      phone: profileForm.phone.trim(),
    })
    toast.success('个人资料已更新')
  } catch (error) {
    const message = error?.message || '资料保存失败，请稍后再试'
    profileErrors.general = message
    toast.error(message)
  } finally {
    profileSaving.value = false
  }
}

const logoutConfirmOpen = ref(false)
const loggingOut = ref(false)

async function confirmLogout() {
  if (loggingOut.value) return
  loggingOut.value = true
  try {
    await logout()
    logoutConfirmOpen.value = false
    toast.success('已退出登录')
    router.replace('/')
  } catch (error) {
    toast.error(error?.message || '退出登录失败，请稍后再试')
  } finally {
    loggingOut.value = false
  }
}

/* -------------------------------- Favorites ------------------------------- */

const favoritesLoaded = ref(false)
const removingFavoriteId = ref('')

async function loadFavorites() {
  const silent = favoritesLoaded.value
  await refreshFavorites({ silent })
  if (!favoritesError.value) favoritesLoaded.value = true
}

async function removeFavorite(entry) {
  if (removingFavoriteId.value) return
  removingFavoriteId.value = entry.articleId
  try {
    const result = await api.favorites.toggle(entry.articleId)
    await refreshFavorites({ silent: true })
    if (result.favorited) toast.info('已重新加入收藏')
    else toast.success('已取消收藏')
  } catch (error) {
    toast.error(error?.message || '取消收藏失败，请稍后再试')
  } finally {
    removingFavoriteId.value = ''
  }
}

/* ------------------------------- Submissions ------------------------------ */

const STATUS_META = {
  pending: { label: '待审核', badge: 'badge-warning' },
  approved: { label: '已通过', badge: 'badge-success' },
  rejected: { label: '已驳回', badge: 'badge-danger' },
  withdrawn: { label: '已撤回', badge: 'badge-neutral' },
}
const STATUS_FILTERS = [
  { value: 'all', label: '全部' },
  { value: 'pending', label: '待审核' },
  { value: 'approved', label: '已通过' },
  { value: 'rejected', label: '已驳回' },
  { value: 'withdrawn', label: '已撤回' },
]

const submissions = ref([])
const submissionsLoading = ref(false)
const submissionsError = ref('')
const submissionFilter = ref('all')
const withdrawTarget = ref(null)
const withdrawing = ref(false)

function statusMetaOf(status) {
  return STATUS_META[status] || { label: status || '未知', badge: 'badge-neutral' }
}

function statusCount(status) {
  if (status === 'all') return submissions.value.length
  return submissions.value.filter((item) => item.status === status).length
}

const filteredSubmissions = computed(() => {
  if (submissionFilter.value === 'all') return submissions.value
  return submissions.value.filter((item) => item.status === submissionFilter.value)
})

async function loadSubmissions() {
  submissionsLoading.value = true
  submissionsError.value = ''
  try {
    submissions.value = await api.submissions.listMine()
  } catch (error) {
    submissionsError.value = error?.message || '投稿记录加载失败'
  } finally {
    submissionsLoading.value = false
  }
}

function openWithdraw(item) {
  withdrawTarget.value = item
}

function closeWithdraw() {
  if (withdrawing.value) return
  withdrawTarget.value = null
}

async function confirmWithdraw() {
  const target = withdrawTarget.value
  if (!target || withdrawing.value) return
  withdrawing.value = true
  try {
    const updated = await api.submissions.withdraw(target.id)
    submissions.value = submissions.value.map((item) =>
      item.id === target.id ? updated : item,
    )
    withdrawTarget.value = null
    toast.success('投稿已撤回')
  } catch (error) {
    toast.error(error?.message || '撤回失败，请稍后再试')
    if (error?.code === 'INVALID_STATE' || error?.code === 'NOT_FOUND') loadSubmissions()
  } finally {
    withdrawing.value = false
  }
}

function categoryLinkOf(item) {
  if (item.scope === 'topic') {
    return `/topic/${item.finalTopicSlug || item.expectedTopicSlug || ''}`
  }
  return `/category/${item.finalNodeId || item.expectedNodeId}`
}

function categoryNameOf(item) {
  if (item.scope === 'topic') {
    const name = item.finalTopicName || item.expectedTopicName || item.finalTopicSlug || item.expectedTopicSlug
    return `专题 / ${name || '专题'}`
  }
  const path = item.finalPath?.length ? item.finalPath : item.expectedPath || []
  return path.length ? path.join(' / ') : item.finalNodeName || item.expectedNodeName || '未分类'
}

/* --------------------------------- Tab loads ------------------------------ */

function loadForActiveTab(tab) {
  if (tab === 'favorites') loadFavorites()
  else if (tab === 'submissions') loadSubmissions()
}

watch(activeTab, loadForActiveTab, { immediate: true })

onMounted(() => {
  // The header's "投稿" flow lands on ?tab=submissions; waiting for auth init is
  // already handled before the app mounts, so nothing else is required here.
})
</script>

<template>
  <div class="page me-page">
    <div class="container">
      <template v-if="currentUser">
        <section class="me-hero card">
          <div class="me-hero-avatar" aria-hidden="true">{{ profileInitial }}</div>
          <div class="me-hero-main">
            <div class="me-hero-name-row">
              <h1 class="me-hero-name">{{ currentUser.nickname }}</h1>
              <span class="badge" :class="isAdmin ? 'badge-primary' : 'badge-neutral'">
                {{ profileRoleLabel }}
              </span>
            </div>
            <p class="me-hero-sub">PhD · 博士修行站内账号</p>
            <div class="me-hero-contact">
              <span v-if="currentUser.email" class="me-contact-chip">
                <span aria-hidden="true">✉️</span>{{ currentUser.email }}
              </span>
              <span v-if="currentUser.phone" class="me-contact-chip">
                <span aria-hidden="true">📱</span>{{ currentUser.phone }}
              </span>
              <span v-if="currentUser.createdAt" class="me-contact-chip me-contact-muted">
                加入于 {{ formatDate(currentUser.createdAt) }}
              </span>
            </div>
          </div>
          <div class="me-hero-actions">
            <router-link v-if="isAdmin" to="/admin/submissions" class="btn btn-sm btn-soft">
              后台管理
            </router-link>
            <router-link to="/" class="btn btn-sm btn-ghost">返回首页</router-link>
          </div>
        </section>

        <nav class="me-tabs" aria-label="个人中心导航">
          <button
            v-for="tab in TABS"
            :key="tab.key"
            type="button"
            class="me-tab"
            :class="{ active: activeTab === tab.key }"
            role="tab"
            :aria-selected="activeTab === tab.key"
            @click="setTab(tab.key)"
          >
            <span class="me-tab-icon" aria-hidden="true">{{ tab.icon }}</span>
            <span>{{ tab.label }}</span>
            <span v-if="tab.key === 'favorites' && favoriteCount" class="me-tab-count">
              {{ favoriteCount }}
            </span>
          </button>
        </nav>

        <!-- Profile -->
        <section v-if="activeTab === 'profile'" class="me-panel" role="tabpanel" aria-label="资料">
          <div class="me-panel-head">
            <div>
              <h2 class="me-panel-title">个人资料</h2>
              <p class="me-panel-desc">昵称和联系方式用于展示与接收订阅通知，修改后会立即保存到服务器。</p>
            </div>
          </div>

          <div class="profile-layout">
            <form class="card profile-form" novalidate @submit.prevent="saveProfile">
              <div v-if="profileErrors.general" class="notice notice-danger profile-alert" role="alert">
                <span>{{ profileErrors.general }}</span>
              </div>

              <div class="field">
                <label class="field-label" for="profile-nickname">昵称</label>
                <input
                  id="profile-nickname"
                  v-model="profileForm.nickname"
                  type="text"
                  class="input"
                  :class="{ 'is-invalid': profileTouched.nickname && profileErrors.nickname }"
                  placeholder="2–20 个字符"
                  maxlength="30"
                  autocomplete="nickname"
                  @blur="profileTouched.nickname = true; validateNickname()"
                  @input="profileTouched.nickname && validateNickname()"
                />
                <p v-if="profileTouched.nickname && profileErrors.nickname" class="field-error">
                  {{ profileErrors.nickname }}
                </p>
                <p v-else class="field-hint">展示在导航与投稿记录中。</p>
              </div>

              <div class="profile-contact-grid">
                <div class="field">
                  <label class="field-label" for="profile-email">邮箱</label>
                  <input
                    id="profile-email"
                    v-model="profileForm.email"
                    type="email"
                    class="input"
                    :class="{ 'is-invalid': profileTouched.email && profileErrors.email }"
                    placeholder="name@example.com"
                    autocomplete="email"
                    @blur="profileTouched.email = true; validateEmailField()"
                    @input="profileTouched.email && validateEmailField()"
                  />
                  <p v-if="profileTouched.email && profileErrors.email" class="field-error">
                    {{ profileErrors.email }}
                  </p>
                  <p v-else class="field-hint">可作为订阅通知方式。</p>
                </div>
                <div class="field">
                  <label class="field-label" for="profile-phone">手机号</label>
                  <input
                    id="profile-phone"
                    v-model="profileForm.phone"
                    type="tel"
                    inputmode="tel"
                    class="input"
                    :class="{ 'is-invalid': profileTouched.phone && profileErrors.phone }"
                    placeholder="11 位手机号"
                    autocomplete="tel"
                    @blur="profileTouched.phone = true; validatePhoneField()"
                    @input="profileTouched.phone && validatePhoneField()"
                  />
                  <p v-if="profileTouched.phone && profileErrors.phone" class="field-error">
                    {{ profileErrors.phone }}
                  </p>
                  <p v-else class="field-hint">可作为订阅通知方式。</p>
                </div>
              </div>
              <p class="profile-contact-note">邮箱和手机号至少保留一项；修改联系方式不会影响已有订阅，但新通知会发送到新的联系方式。</p>

              <div class="profile-actions">
                <button
                  type="submit"
                  class="btn btn-primary"
                  :disabled="profileSaving || !profileDirty"
                >
                  {{ profileSaving ? '保存中…' : '保存资料' }}
                </button>
                <button type="button" class="btn btn-ghost" :disabled="!profileDirty || profileSaving" @click="fillProfileForm(currentUser)">
                  重置
                </button>
              </div>
            </form>

            <aside class="profile-side">
              <div class="card profile-side-card">
                <h3 class="profile-side-title">账号信息</h3>
                <dl class="profile-facts">
                  <div>
                    <dt>账号角色</dt>
                    <dd>{{ profileRoleLabel }}</dd>
                  </div>
                  <div>
                    <dt>登录账号</dt>
                    <dd class="profile-fact-break">{{ currentUser.email || currentUser.phone || '未绑定' }}</dd>
                  </div>
                  <div>
                    <dt>注册时间</dt>
                    <dd>{{ formatDateTime(currentUser.createdAt) || '—' }}</dd>
                  </div>
                </dl>
              </div>

              <div class="card profile-side-card profile-danger">
                <h3 class="profile-side-title">登录状态</h3>
                <p class="profile-danger-text">当前账号已登录。退出后收藏、订阅与投稿记录仍会保留在服务器，下次登录同一账号即可继续使用。</p>
                <button type="button" class="btn btn-danger btn-block" @click="logoutConfirmOpen = true">
                  退出登录
                </button>
              </div>
            </aside>
          </div>
        </section>

        <!-- Favorites -->
        <section v-else-if="activeTab === 'favorites'" class="me-panel" role="tabpanel" aria-label="我的收藏">
          <div class="me-panel-head">
            <div>
              <h2 class="me-panel-title">我的收藏</h2>
              <p class="me-panel-desc">把值得反复读的文章留在这里，共 {{ favoriteEntries.length }} 篇。</p>
            </div>
            <router-link to="/" class="btn btn-sm btn-ghost">继续逛文章</router-link>
          </div>

          <div class="card favorites-card">
            <div v-if="favoritesLoading && !favoritesLoaded" class="favorites-loading">
              <SkeletonList :rows="5" />
            </div>
            <div v-else-if="favoritesError" class="notice notice-danger favorites-error" role="alert">
              <span>{{ favoritesError }}</span>
              <button type="button" class="btn btn-sm" @click="loadFavorites">重试</button>
            </div>
            <EmptyState
              v-else-if="!favoriteEntries.length"
              icon="⭐"
              title="还没有收藏"
              description="在任意文章行点击星标，就能把文章收藏到这里，方便之后继续阅读。"
            >
              <router-link to="/" class="btn btn-primary">去发现好文章</router-link>
            </EmptyState>
            <ul v-else class="favorites-list">
              <li v-for="entry in favoriteEntries" :key="entry.articleId" class="favorite-row">
                <img
                  v-if="entry.cover"
                  class="favorite-cover resource-cover"
                  :src="entry.cover"
                  alt=""
                  loading="lazy"
                />
                <div class="favorite-main">
                  <div class="favorite-title-line">
                    <a
                      :href="entry.url"
                      class="favorite-title"
                      target="_blank"
                      rel="noopener noreferrer"
                      :title="entry.title"
                    >
                      {{ entry.title }}
                      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
                      </svg>
                    </a>
                    <span v-if="entry.isSubmission" class="tag tag-gold">投稿收录</span>
                  </div>
                  <div class="favorite-meta">
                    <span
                      class="resource-tag"
                      :class="entry.resourceType === 'video' ? 'is-video' : 'is-article'"
                    >
                      {{ entry.resourceType === 'video' ? '视频' : '文章' }}
                    </span>
                    <SubmitterTag
                      :submitter-id="entry.submitterId || ''"
                      :submitter-name="entry.submitterName || ''"
                      :submitter-anonymous="!!entry.submitterAnonymous"
                      :submitter-clickable="!!entry.submitterClickable"
                    />
                    <span v-if="entry.date" class="favorite-date">原文日期 {{ entry.date }}</span>
                    <ArticleScope :article="entry" />
                  </div>
                  <div class="favorite-added">收藏时间 {{ formatDateTime(entry.addedAt) || '未知' }}</div>
                </div>
                <button
                  type="button"
                  class="btn btn-sm btn-ghost favorite-remove"
                  :disabled="removingFavoriteId === entry.articleId"
                  @click="removeFavorite(entry)"
                >
                  <span class="favorite-star" aria-hidden="true">★</span>
                  {{ removingFavoriteId === entry.articleId ? '处理中…' : '取消收藏' }}
                </button>
              </li>
            </ul>
          </div>
        </section>

        <!-- Submissions -->
        <section v-else-if="activeTab === 'submissions'" class="me-panel" role="tabpanel" aria-label="我的投稿">
          <div class="me-panel-head">
            <div>
              <h2 class="me-panel-title">我的投稿</h2>
              <p class="me-panel-desc">投稿提交后进入待审核状态；管理员通过后会并入所投栏目或专题，并标注「投稿收录」。</p>
            </div>
            <router-link to="/submit" class="btn btn-sm btn-primary">继续投稿</router-link>
          </div>

          <div class="submission-status-tabs" role="tablist" aria-label="投稿状态筛选">
            <button
              v-for="filter in STATUS_FILTERS"
              :key="filter.value"
              type="button"
              class="submission-filter"
              :class="{ active: submissionFilter === filter.value }"
              role="tab"
              :aria-selected="submissionFilter === filter.value"
              @click="submissionFilter = filter.value"
            >
              {{ filter.label }}
              <span class="submission-filter-count">{{ statusCount(filter.value) }}</span>
            </button>
          </div>

          <div v-if="submissionsError" class="notice notice-danger submissions-error" role="alert">
            <span>{{ submissionsError }}</span>
            <button type="button" class="btn btn-sm" @click="loadSubmissions">重试</button>
          </div>

          <div v-else-if="submissionsLoading" class="submissions-skeleton" aria-hidden="true">
            <div v-for="index in 3" :key="index" class="card submission-skeleton-card">
              <div class="skeleton sk-title" :style="{ width: `${48 + ((index * 13) % 26)}%` }"></div>
              <div class="skeleton sk-url"></div>
              <div class="skeleton sk-meta"></div>
              <div class="skeleton sk-block"></div>
            </div>
          </div>

          <EmptyState
            v-else-if="!submissions.length"
            icon="✍️"
            title="还没有投稿记录"
            description="读到了一篇值得分享的文章？推荐给大家，管理员审核通过后它就会出现在对应栏目或专题中。"
          >
            <router-link to="/submit" class="btn btn-primary">去投稿推荐</router-link>
          </EmptyState>

          <EmptyState
            v-else-if="!filteredSubmissions.length"
            icon="🗂️"
            title="该状态下暂无投稿"
            :description="`当前没有「${STATUS_FILTERS.find((f) => f.value === submissionFilter)?.label || ''}」状态的投稿，切换到其他状态看看。`"
            compact
          >
            <button type="button" class="btn btn-sm" @click="submissionFilter = 'all'">查看全部投稿</button>
          </EmptyState>

          <div v-else class="submissions-list">
            <article v-for="item in filteredSubmissions" :key="item.id" class="card submission-card">
              <img
                v-if="item.cover"
                class="submission-cover resource-cover"
                :src="item.cover"
                alt=""
                loading="lazy"
              />
              <div class="submission-main">
                <div class="submission-title-line">
                  <a
                    :href="item.url"
                    class="submission-title"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {{ item.title }}
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
                    </svg>
                  </a>
                  <span
                    class="resource-tag"
                    :class="item.resourceType === 'video' ? 'is-video' : 'is-article'"
                  >
                    {{ item.resourceType === 'video' ? '视频' : '文章' }}
                  </span>
                  <SubmitterTag
                    :submitter-id="item.submitterId || ''"
                    :submitter-name="item.submitterName || ''"
                    :submitter-anonymous="!!item.submitterAnonymous"
                    :submitter-clickable="!!item.submitterClickable"
                  />
                  <span class="badge" :class="statusMetaOf(item.status).badge">
                    {{ statusMetaOf(item.status).label }}
                  </span>
                </div>
                <p class="submission-url" :title="item.url">{{ item.url }}</p>

                <div class="submission-meta-grid">
                  <div class="submission-meta-item">
                    <span class="submission-meta-label">
                      期望{{ item.scope === 'topic' ? '专题' : '分类' }}
                    </span>
                    <span class="submission-meta-value">
                      <router-link
                        v-if="item.scope === 'topic' && item.expectedTopicSlug"
                        :to="`/topic/${item.expectedTopicSlug}`"
                        class="submission-category-link"
                      >
                        {{ item.expectedLabel || categoryNameOf(item) }}
                      </router-link>
                      <CategoryBreadcrumb
                        v-else-if="(item.expectedPath || []).length"
                        :node-id="item.expectedNodeId"
                      />
                      <template v-else>{{ item.expectedNodeName || item.expectedTopicName || '—' }}</template>
                    </span>
                  </div>
                  <div v-if="item.status === 'approved'" class="submission-meta-item">
                    <span class="submission-meta-label">
                      最终{{ item.scope === 'topic' ? '专题' : '分类' }}
                    </span>
                    <router-link :to="categoryLinkOf(item)" class="submission-meta-value submission-category-link">
                      {{ categoryNameOf(item) }}
                    </router-link>
                  </div>
                  <div class="submission-meta-item">
                    <span class="submission-meta-label">提交时间</span>
                    <span class="submission-meta-value">{{ formatDateTime(item.createdAt) }}</span>
                  </div>
                </div>

                <div v-if="item.source" class="submission-extra-line">
                  <span class="submission-extra-label">来源 / 作者</span>{{ item.source }}
                </div>
                <div v-if="item.reason" class="submission-extra-line">
                  <span class="submission-extra-label">推荐理由</span>{{ item.reason }}
                </div>

                <div v-if="item.status === 'rejected'" class="submission-reject">
                  <span class="submission-reject-icon" aria-hidden="true">!</span>
                  <div>
                    <strong>驳回原因</strong>
                    <p>{{ item.rejectReason || '管理员未填写驳回原因' }}</p>
                  </div>
                </div>

                <div v-if="item.status === 'approved'" class="submission-approved">
                  <span aria-hidden="true">✓</span>
                  <span>
                    已通过审核并并入「{{
                      item.scope === 'topic'
                        ? item.finalTopicName || item.expectedTopicName || '目标专题'
                        : item.finalNodeName || item.expectedNodeName || '目标'
                    }}」{{ item.scope === 'topic' ? '专题' : '栏目' }}。
                  </span>
                  <router-link :to="categoryLinkOf(item)" class="submission-approved-link">
                    {{ item.scope === 'topic' ? '去专题查看 →' : '去栏目查看 →' }}
                  </router-link>
                </div>

                <div v-if="item.status === 'withdrawn'" class="submission-withdrawn">
                  投稿已由你撤回，管理员不会再处理此条记录；如仍想推荐，可重新提交。
                </div>
              </div>

              <div v-if="item.status === 'pending'" class="submission-actions">
                <button type="button" class="btn btn-sm btn-ghost" @click="openWithdraw(item)">
                  撤回投稿
                </button>
              </div>
            </article>
          </div>
        </section>

        <!-- Subscriptions -->
        <section v-else-if="activeTab === 'subscriptions'" class="me-panel" role="tabpanel" aria-label="我的订阅">
          <div class="me-panel-head">
            <div>
              <h2 class="me-panel-title">我的订阅</h2>
              <p class="me-panel-desc">按末级栏目订阅更新，勾选大类或小类会自动选中其下所有末级栏目。</p>
            </div>
          </div>
          <SubscriptionManager v-show="activeTab === 'subscriptions'" />
        </section>

        <ConfirmDialog
          :open="logoutConfirmOpen"
          title="退出登录"
          message="确定要退出当前账号吗？收藏、投稿与订阅记录会保留在服务器，下次登录同一账号可继续使用。"
          confirm-text="退出登录"
          tone="danger"
          :loading="loggingOut"
          @update:open="logoutConfirmOpen = $event"
          @confirm="confirmLogout"
        />

        <ConfirmDialog
          :open="!!withdrawTarget"
          title="撤回投稿"
          :message="withdrawTarget ? `确定要撤回《${withdrawTarget.title}》这篇投稿吗？撤回后管理员将无法审核，之后可以重新提交。` : ''"
          confirm-text="撤回投稿"
          tone="danger"
          :loading="withdrawing"
          @update:open="closeWithdraw"
          @confirm="confirmWithdraw"
        />
      </template>

      <div v-else class="me-guest">
        <div class="me-guest-spinner" aria-hidden="true"></div>
        <p>正在确认登录状态…</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.me-page {
  padding-top: 26px;
  padding-bottom: 50px;
  background: linear-gradient(180deg, #f8fafc 0, #ffffff 250px);
}

.me-hero {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 22px 24px;
  background:
    radial-gradient(circle at 92% -20%, rgba(79, 70, 229, 0.08), transparent 44%),
    var(--color-surface);
}

.me-hero-avatar {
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

.me-hero-main {
  flex: 1;
  min-width: 0;
}

.me-hero-name-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.me-hero-name {
  font-size: 21px;
  font-weight: 750;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}

.me-hero-sub {
  margin-top: 3px;
  color: var(--color-text-secondary);
  font-size: 12.5px;
}

.me-hero-contact {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 8px;
  margin-top: 10px;
}

.me-contact-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: var(--color-bg-soft);
  color: var(--color-text-secondary);
  font-size: 12px;
  line-height: 1.6;
  max-width: 100%;
  overflow-wrap: anywhere;
}

.me-contact-muted {
  color: var(--color-text-muted);
}

.me-hero-actions {
  flex: none;
  display: flex;
  gap: 6px;
}

.me-tabs {
  display: flex;
  gap: 4px;
  margin-top: 18px;
  padding: 4px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-bg-soft);
  overflow-x: auto;
}

.me-tab {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-width: max-content;
  min-height: 40px;
  padding: 8px 14px;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--color-text-secondary);
  font-size: 13.5px;
  font-weight: 550;
  transition: background-color var(--duration-fast), color var(--duration-fast), border-color var(--duration-fast);
}

.me-tab:hover {
  color: var(--color-text);
  background: rgba(255, 255, 255, 0.65);
}

.me-tab.active {
  border-color: var(--color-border);
  background: var(--color-surface);
  color: var(--color-text);
  box-shadow: var(--shadow-xs);
  font-weight: 650;
}

.me-tab-icon {
  font-size: 14px;
  line-height: 1;
}

.me-tab-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 19px;
  height: 19px;
  padding: 0 5px;
  border-radius: var(--radius-pill);
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 11px;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}

.me-panel {
  margin-top: 20px;
}

.me-panel-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 13px;
}

.me-panel-title {
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.me-panel-desc {
  max-width: 680px;
  margin-top: 4px;
  color: var(--color-text-secondary);
  font-size: 13px;
  line-height: 1.65;
}

/* Profile */

.profile-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 310px;
  align-items: start;
  gap: 18px;
}

.profile-form {
  display: flex;
  flex-direction: column;
  gap: 17px;
  padding: 22px 24px;
}

.profile-alert {
  align-items: flex-start;
}

.profile-contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.profile-contact-note {
  margin-top: -4px;
  color: var(--color-text-muted);
  font-size: 12px;
  line-height: 1.65;
}

.profile-actions {
  display: flex;
  gap: 8px;
  margin-top: 2px;
  padding-top: 17px;
  border-top: 1px solid var(--color-border);
}

.profile-actions .btn {
  min-width: 108px;
}

.profile-side {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.profile-side-card {
  padding: 18px;
}

.profile-side-title {
  font-size: 14px;
  font-weight: 650;
}

.profile-facts {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 13px;
}

.profile-facts dt {
  color: var(--color-text-muted);
  font-size: 11.5px;
}

.profile-facts dd {
  margin-top: 2px;
  color: var(--color-text);
  font-size: 13px;
  line-height: 1.5;
}

.profile-fact-break {
  overflow-wrap: anywhere;
}

.profile-danger {
  background: var(--color-bg-soft);
}

.profile-danger-text {
  margin: 8px 0 13px;
  color: var(--color-text-secondary);
  font-size: 12.5px;
  line-height: 1.7;
}

/* Favorites */

.favorites-card {
  overflow: hidden;
}

.favorites-loading {
  padding: 4px 0;
}

.favorites-error,
.favorites-error.notice {
  margin: 14px;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.favorites-list {
  display: block;
}

.favorite-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--color-border);
  transition: background-color var(--duration-fast);
}

.favorite-row:last-child {
  border-bottom: none;
}

.favorite-row:hover {
  background: var(--color-bg-soft);
}

.favorite-main {
  flex: 1;
  min-width: 0;
}

.favorite-title-line {
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 6px;
}

.favorite-title {
  display: inline-flex;
  align-items: flex-start;
  gap: 4px;
  color: var(--color-text);
  font-size: 15px;
  font-weight: 600;
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.favorite-title:hover {
  color: var(--color-primary);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.favorite-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 8px;
  margin-top: 8px;
  font-size: 12px;
}

.favorite-path {
  color: var(--color-text-muted);
  font-size: 11.5px;
  overflow-wrap: anywhere;
}

.favorite-date {
  color: var(--color-text-muted);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
}

.favorite-added {
  margin-top: 7px;
  color: var(--color-text-muted);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
}

.favorite-remove {
  flex: none;
  color: var(--color-text-secondary);
}

.favorite-star {
  color: var(--color-star);
  font-size: 14px;
}

/* Submissions */

.submission-status-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 13px;
}

.submission-filter {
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

.submission-filter:hover {
  border-color: var(--color-border-strong);
  color: var(--color-text);
}

.submission-filter.active {
  border-color: var(--color-primary-border);
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-weight: 600;
}

.submission-filter-count {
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

.submission-filter.active .submission-filter-count {
  background: #ffffff;
  color: var(--color-primary);
}

.submissions-error {
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.submissions-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.submission-card {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 20px;
}

.submission-main {
  flex: 1;
  min-width: 0;
}

.submission-title-line {
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 7px 9px;
}

.submission-title {
  display: inline-flex;
  align-items: flex-start;
  gap: 4px;
  color: var(--color-text);
  font-size: 15px;
  font-weight: 600;
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.submission-title:hover {
  color: var(--color-primary);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.submission-url {
  margin-top: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--color-text-muted);
  font-size: 11.5px;
}

.submission-meta-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 22px;
  margin-top: 11px;
}

.submission-meta-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-width: 100%;
}

.submission-meta-label {
  color: var(--color-text-muted);
  font-size: 11px;
}

.submission-meta-value {
  color: var(--color-text-secondary);
  font-size: 12.5px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.submission-category-link {
  color: var(--color-primary);
}

.submission-category-link:hover {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.submission-extra-line {
  margin-top: 8px;
  color: var(--color-text-secondary);
  font-size: 12.5px;
  line-height: 1.65;
  overflow-wrap: anywhere;
}

.submission-extra-label {
  margin-right: 7px;
  color: var(--color-text-muted);
  font-size: 11.5px;
}

.submission-reject {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 11px;
  padding: 9px 11px;
  border: 1px solid #fecaca;
  border-radius: var(--radius-sm);
  background: var(--color-danger-soft);
  color: #991b1b;
  font-size: 12.5px;
  line-height: 1.6;
}

.submission-reject-icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 17px;
  height: 17px;
  margin-top: 1px;
  border-radius: 50%;
  background: #dc2626;
  color: #fff;
  font-size: 11px;
  font-weight: 700;
}

.submission-reject strong {
  display: block;
  font-size: 12px;
  font-weight: 650;
}

.submission-reject p {
  margin-top: 1px;
  overflow-wrap: anywhere;
}

.submission-approved {
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 4px 6px;
  margin-top: 11px;
  padding: 8px 11px;
  border: 1px solid #bbf7d0;
  border-radius: var(--radius-sm);
  background: var(--color-success-soft);
  color: #166534;
  font-size: 12.5px;
  line-height: 1.6;
}

.submission-approved-link {
  color: #15803d;
  font-weight: 600;
  white-space: nowrap;
}

.submission-approved-link:hover {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.submission-withdrawn {
  margin-top: 11px;
  padding: 8px 11px;
  border: 1px dashed var(--color-border-strong);
  border-radius: var(--radius-sm);
  background: var(--color-bg-soft);
  color: var(--color-text-muted);
  font-size: 12px;
  line-height: 1.65;
}

.submission-actions {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.submissions-skeleton {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.submission-skeleton-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 19px 20px;
}

.sk-title {
  height: 18px;
}

.sk-url {
  width: 62%;
  height: 11px;
}

.sk-meta {
  width: 48%;
  height: 11px;
}

.sk-block {
  width: 78%;
  height: 32px;
  margin-top: 3px;
}

.me-guest {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 50vh;
  color: var(--color-text-secondary);
  font-size: 13px;
}

.me-guest-spinner {
  width: 22px;
  height: 22px;
  border: 2px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: me-spin 0.8s linear infinite;
}

@keyframes me-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 1023px) {
  .profile-layout {
    grid-template-columns: 1fr;
  }

  .profile-side {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: start;
  }
}

@media (max-width: 767px) {
  .me-page {
    padding-top: 18px;
    padding-bottom: 36px;
  }

  .me-hero {
    align-items: flex-start;
    flex-wrap: wrap;
    padding: 17px 16px;
    gap: 12px;
  }

  .me-hero-avatar {
    width: 50px;
    height: 50px;
    border-radius: 15px;
    font-size: 21px;
  }

  .me-hero-main {
    flex: 1 1 180px;
  }

  .me-hero-name {
    font-size: 18px;
  }

  .me-hero-actions {
    flex-basis: 100%;
    margin-top: 2px;
  }

  .me-tabs {
    margin-top: 13px;
  }

  .me-tab {
    flex: 1 0 auto;
    padding: 8px 11px;
    font-size: 13px;
  }

  .me-panel {
    margin-top: 16px;
  }

  .me-panel-head {
    align-items: flex-start;
    flex-direction: column;
    gap: 9px;
  }

  .me-panel-desc {
    font-size: 12.5px;
  }

  .profile-form {
    padding: 17px 15px;
  }

  .profile-contact-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .profile-side {
    grid-template-columns: 1fr;
  }

  .profile-actions {
    flex-wrap: wrap;
  }

  .profile-actions .btn {
    flex: 1;
  }

  .favorite-row {
    flex-direction: column;
    gap: 9px;
    padding: 14px 15px;
  }

  .favorite-title {
    font-size: 14.5px;
  }

  .favorite-remove {
    align-self: flex-start;
  }

  .submission-card {
    flex-direction: column;
    gap: 11px;
    padding: 15px 15px;
  }

  .submission-actions {
    flex-direction: row;
  }

  .submission-filter {
    font-size: 12px;
    padding: 4px 9px;
  }

  .submissions-skeleton .submission-skeleton-card {
    padding: 16px 15px;
  }
}
</style>
