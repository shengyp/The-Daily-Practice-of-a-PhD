<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { api } from '@/api'
import ArticleRow from '@/components/ArticleRow.vue'
import EmptyState from '@/components/EmptyState.vue'
import SkeletonList from '@/components/SkeletonList.vue'

const router = useRouter()

const topics = ref([])
const topicsLoading = ref(true)
const topicsError = ref('')
const stats = ref(null)

const latest = ref([])
const latestLoading = ref(true)
const latestError = ref('')

const keyword = ref('')
const hotKeywords = ['论文写作', '导师', '博士就业', '基金申请']

async function loadTopics() {
  topicsLoading.value = true
  topicsError.value = ''
  try {
    const [list, taxonomy] = await Promise.all([api.getTopics(), api.getTaxonomy()])
    topics.value = list
    stats.value = taxonomy.stats || null
  } catch (error) {
    topicsError.value = error?.message || '专题加载失败'
  } finally {
    topicsLoading.value = false
  }
}

async function loadLatest() {
  latestLoading.value = true
  latestError.value = ''
  try {
    latest.value = await api.getLatestArticles({ limit: 8 })
  } catch (error) {
    latestError.value = error?.message || '最新收录加载失败'
  } finally {
    latestLoading.value = false
  }
}

function submitSearch() {
  const q = keyword.value.trim()
  router.push({ path: '/search', query: q ? { q } : {} })
}

function searchHot(word) {
  keyword.value = word
  router.push({ path: '/search', query: { q: word } })
}

onMounted(() => {
  loadTopics()
  loadLatest()
})
</script>

<template>
  <div class="home">
    <section class="hero">
      <div class="hero-decor" aria-hidden="true"></div>
      <div class="container hero-inner">
        <div class="hero-eyebrow">
          <span class="hero-eyebrow-dot"></span>
          PhD · 博士修行
          <span class="hero-eyebrow-sep">/</span>
          doing the PhD
        </div>
        <h1 class="hero-title">
          读博如修行，<br class="hero-br" />
          <span class="hero-title-accent">日日见功夫。</span>
        </h1>
        <p class="hero-subtitle">
          读博需要沉下心来，面对反复试错和暂时没有结果。每天读文献、做实验、改论文，久而久之，就会变成发现问题、分析问题和解决问题的能力。
        </p>

        <form class="hero-search" role="search" @submit.prevent="submitSearch">
          <svg class="hero-search-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.2-3.2" />
          </svg>
          <label class="sr-only" for="hero-search-input">搜索文章</label>
          <input
            id="hero-search-input"
            v-model="keyword"
            type="search"
            class="hero-search-input"
            placeholder="搜索文章标题、来源或链接，例如「论文写作」"
            autocomplete="off"
          />
          <button type="submit" class="btn btn-primary hero-search-btn">搜索</button>
        </form>

        <div class="hero-hot">
          <span class="hero-hot-label">试试</span>
          <button
            v-for="word in hotKeywords"
            :key="word"
            type="button"
            class="hero-hot-word"
            @click="searchHot(word)"
          >
            {{ word }}
          </button>
        </div>

        <div v-if="stats" class="hero-stats">
          <div class="hero-stat">
            <strong>{{ stats.roots || 8 }}</strong>
            <span>大栏目</span>
          </div>
          <span class="hero-stat-divider" aria-hidden="true"></span>
          <div class="hero-stat">
            <strong>{{ stats.totalNodes || '—' }}</strong>
            <span>细分栏目</span>
          </div>
          <span class="hero-stat-divider" aria-hidden="true"></span>
          <div class="hero-stat">
            <strong>{{ stats.articles || '—' }}</strong>
            <span>精选文章</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section container">
      <div class="section-head">
        <div>
          <h2 class="section-title">专题</h2>
          <p class="section-subtitle">四个精选专题，换一个角度看读博路上的故事与经验。</p>
        </div>
        <span class="section-note">共 {{ topics.length }} 个专题</span>
      </div>

      <div v-if="topicsError" class="notice notice-danger section-error">
        <span>{{ topicsError }}</span>
        <button type="button" class="btn btn-sm" @click="loadTopics">重试</button>
      </div>

      <div v-else-if="topicsLoading" class="root-grid">
        <div v-for="index in 4" :key="index" class="root-card skeleton-card">
          <div class="skeleton skeleton-icon"></div>
          <div class="skeleton skeleton-title"></div>
          <div class="skeleton skeleton-line"></div>
          <div class="skeleton skeleton-line short"></div>
          <div class="skeleton skeleton-foot"></div>
        </div>
      </div>

      <div v-else class="root-grid">
        <router-link
          v-for="topic in topics"
          :key="topic.id"
          :to="`/topic/${topic.slug}`"
          class="root-card"
        >
          <div class="root-card-top">
            <span class="root-icon" aria-hidden="true">{{ topic.icon }}</span>
            <span class="root-arrow" aria-hidden="true">↗</span>
          </div>
          <h3 class="root-name">{{ topic.name }}</h3>
          <p class="root-desc">{{ topic.description }}</p>
          <div class="root-foot">
            <span>{{ topic.empty ? '内容整理中' : `${topic.articleCount} 篇文章` }}</span>
            <span class="root-more">进入专题</span>
          </div>
        </router-link>
      </div>
    </section>

    <section class="section section-latest">
      <div class="container">
        <div class="section-head">
          <div>
            <h2 class="section-title">最新收录</h2>
            <p class="section-subtitle">按文章日期排出的最近收录，点星标可以随手收藏。</p>
          </div>
          <router-link to="/search" class="section-link">去搜索更多 <span aria-hidden="true">→</span></router-link>
        </div>

        <div v-if="latestError" class="notice notice-danger section-error">
          <span>{{ latestError }}</span>
          <button type="button" class="btn btn-sm" @click="loadLatest">重试</button>
        </div>

        <div v-else class="latest-card card">
          <SkeletonList v-if="latestLoading" :rows="6" />
          <template v-else>
            <ul v-if="latest.length" class="latest-list">
              <ArticleRow
                v-for="(article, index) in latest"
                :key="article.id"
                :article="article"
                :index="index + 1"
              />
            </ul>
            <EmptyState v-else icon="📚" title="还没有收录文章" description="数据正在整理中，稍后再来看看。" compact />
          </template>
        </div>
      </div>
    </section>

    <section class="home-cta">
      <div class="container">
        <div class="cta-card">
          <div>
            <h2>读到一篇好文章？推荐给更多人</h2>
            <p>把你觉得值得反复读的文章投递进来，审核通过后会进入对应栏目。</p>
          </div>
          <div class="cta-actions">
            <router-link to="/submit" class="btn btn-primary btn-lg">投稿推荐</router-link>
            <router-link to="/search" class="btn btn-lg">先逛逛</router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {
  flex: 1;
}

.hero {
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid var(--color-border);
  background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
}

.hero-decor {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: radial-gradient(620px 260px at 50% 0%, rgba(79, 70, 229, 0.09), transparent 70%),
    radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.16) 1px, transparent 0);
  background-size: auto, 22px 22px;
  mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.95), rgba(0, 0, 0, 0.15) 85%);
}

.hero-inner {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding-top: 68px;
  padding-bottom: 56px;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 13px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.85);
  color: var(--color-text-secondary);
  font-size: 12px;
  font-weight: 550;
  letter-spacing: 0.02em;
  box-shadow: var(--shadow-xs);
}

.hero-eyebrow-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-primary);
}

.hero-eyebrow-sep {
  color: var(--color-border-strong);
}

.hero-title {
  margin-top: 22px;
  font-size: clamp(32px, 5vw, 52px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.035em;
}

.hero-title-accent {
  background: linear-gradient(100deg, #4f46e5 5%, #2563eb 85%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-subtitle {
  max-width: 660px;
  margin-top: 18px;
  color: var(--color-text-secondary);
  font-size: 15.5px;
  line-height: 1.8;
}

.hero-search {
  position: relative;
  width: min(100%, 680px);
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 30px;
  padding: 6px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  transition: border-color var(--duration-fast), box-shadow var(--duration-fast);
}

.hero-search:focus-within {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
}

.hero-search-icon {
  flex: none;
  margin-left: 12px;
  color: var(--color-text-muted);
}

.hero-search-input {
  flex: 1;
  min-width: 0;
  height: 46px;
  padding: 0 6px;
  border: 0;
  background: transparent;
  font-size: 15px;
  outline: none;
}

.hero-search-input::placeholder {
  color: var(--color-text-muted);
}

.hero-search-input::-webkit-search-cancel-button {
  cursor: pointer;
}

.hero-search-btn {
  flex: none;
  height: 46px;
  padding: 0 26px;
  border-radius: 14px;
  font-size: 14.5px;
}

.hero-hot {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 14px;
}

.hero-hot-label {
  color: var(--color-text-muted);
  font-size: 12px;
}

.hero-hot-word {
  padding: 3px 11px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.75);
  color: var(--color-text-secondary);
  font-size: 12px;
  transition: border-color var(--duration-fast), color var(--duration-fast), background-color var(--duration-fast);
}

.hero-hot-word:hover {
  border-color: var(--color-primary-border);
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.hero-stats {
  display: inline-flex;
  align-items: center;
  gap: 22px;
  margin-top: 30px;
  padding: 11px 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.82);
  box-shadow: var(--shadow-xs);
}

.hero-stat {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.hero-stat strong {
  font-size: 19px;
  font-weight: 750;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
}

.hero-stat span {
  color: var(--color-text-secondary);
  font-size: 12px;
}

.hero-stat-divider {
  width: 1px;
  height: 18px;
  background: var(--color-border);
}

.section {
  padding-top: 48px;
  padding-bottom: 4px;
}

.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 20px;
}

.section-subtitle {
  margin-top: 5px;
  color: var(--color-text-secondary);
  font-size: 13.5px;
}

.section-note {
  flex: none;
  color: var(--color-text-muted);
  font-size: 12.5px;
}

.section-link {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--color-primary);
  font-size: 13.5px;
  font-weight: 600;
}

.section-link:hover {
  color: var(--color-primary-hover);
}

.section-error {
  justify-content: space-between;
  align-items: center;
}

.root-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.root-card {
  display: flex;
  flex-direction: column;
  min-height: 196px;
  padding: 18px 18px 15px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  color: var(--color-text);
  transition: border-color var(--duration-fast), box-shadow var(--duration-fast), transform var(--duration-fast);
}

.root-card:hover {
  border-color: var(--color-primary-border);
  box-shadow: var(--shadow-sm);
  transform: translateY(-2px);
  color: var(--color-text);
}

.root-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.root-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-soft);
  font-size: 20px;
  transition: background-color var(--duration-fast), border-color var(--duration-fast);
}

.root-card:hover .root-icon {
  border-color: var(--color-primary-border);
  background: var(--color-primary-soft);
}

.root-arrow {
  color: var(--color-text-muted);
  font-size: 15px;
  transition: color var(--duration-fast), transform var(--duration-fast);
}

.root-card:hover .root-arrow {
  color: var(--color-primary);
  transform: translate(1px, -1px);
}

.root-name {
  margin-top: 14px;
  font-size: 15.5px;
  font-weight: 700;
  line-height: 1.4;
}

.root-desc {
  flex: 1;
  margin-top: 6px;
  color: var(--color-text-secondary);
  font-size: 12.5px;
  line-height: 1.65;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.root-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 14px;
  padding-top: 10px;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  font-size: 12px;
}

.root-more {
  color: var(--color-primary);
  font-weight: 600;
}

.skeleton-card {
  pointer-events: none;
}

.skeleton-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
}

.skeleton-title {
  width: 58%;
  height: 16px;
  margin-top: 16px;
}

.skeleton-line {
  width: 100%;
  height: 11px;
  margin-top: 10px;
}

.skeleton-line.short {
  width: 74%;
  margin-top: 6px;
}

.skeleton-foot {
  width: 100%;
  height: 12px;
  margin-top: 22px;
}

.section-latest {
  padding-top: 42px;
  padding-bottom: 44px;
}

.latest-card {
  overflow: hidden;
}

.latest-list {
  display: block;
}

.home-cta {
  padding-bottom: 56px;
}

.cta-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 28px 30px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: linear-gradient(120deg, #f8fafc 0%, #eef2ff 100%);
}

.cta-card h2 {
  font-size: 20px;
  font-weight: 750;
}

.cta-card p {
  margin-top: 6px;
  color: var(--color-text-secondary);
  font-size: 13.5px;
}

.cta-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: none;
}

@media (max-width: 1023px) {
  .root-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  .hero-inner {
    padding-top: 44px;
    padding-bottom: 40px;
  }

  .hero-br {
    display: none;
  }

  .hero-stats {
    gap: 14px;
    padding: 9px 16px;
  }

  .hero-stat {
    flex-direction: column;
    align-items: center;
    gap: 0;
  }

  .hero-stat strong {
    font-size: 17px;
  }

  .hero-stat-divider {
    height: 24px;
  }

  .hero-search {
    border-radius: var(--radius-lg);
  }

  .hero-search-input {
    font-size: 14px;
    height: 42px;
  }

  .hero-search-btn {
    height: 42px;
    padding: 0 17px;
    border-radius: var(--radius-md);
  }

  .section {
    padding-top: 36px;
  }

  .section-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .root-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .root-card {
    min-height: 0;
    padding: 16px 16px 13px;
  }

  .root-desc {
    -webkit-line-clamp: 2;
  }

  .cta-card {
    flex-direction: column;
    align-items: flex-start;
    padding: 22px 20px;
  }

  .cta-actions {
    width: 100%;
  }

  .cta-actions .btn {
    flex: 1;
  }
}

@media (max-width: 520px) {
  .root-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .root-card {
    min-height: 182px;
    padding: 14px 13px 12px;
  }

  .root-name {
    font-size: 14px;
    margin-top: 11px;
  }

  .root-desc {
    font-size: 11.5px;
    line-height: 1.55;
    -webkit-line-clamp: 3;
  }

  .root-foot {
    margin-top: 10px;
    font-size: 11px;
  }

  .root-more {
    display: none;
  }

  .root-icon {
    width: 36px;
    height: 36px;
    font-size: 18px;
  }
}
</style>
