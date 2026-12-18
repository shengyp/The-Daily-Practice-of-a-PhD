<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const keyword = ref('')

function submitSearch() {
  const q = keyword.value.trim()
  router.push({ path: '/search', query: q ? { q } : {} })
}

function goBack() {
  if (window.history.length > 1) router.back()
  else router.push('/')
}
</script>

<template>
  <div class="page notfound-page">
    <div class="container">
      <div class="notfound-card card">
        <div class="notfound-visual" aria-hidden="true">
          <span class="notfound-orbit notfound-orbit-a"></span>
          <span class="notfound-orbit notfound-orbit-b"></span>
          <span class="notfound-code">404</span>
        </div>

        <p class="notfound-eyebrow">PAGE NOT FOUND</p>
        <h1 class="notfound-title">这一页，走到了未知的岔路</h1>
        <p class="notfound-desc">
          你访问的页面不存在、已被移动，或者链接地址有误。回到首页继续逛逛，或者直接搜索想读的主题。
        </p>

        <form class="notfound-search" role="search" @submit.prevent="submitSearch">
          <span class="notfound-search-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16l4.5 4.5" />
            </svg>
          </span>
          <input
            v-model="keyword"
            type="search"
            class="notfound-input"
            placeholder="搜索文章、主题或来源"
            aria-label="搜索文章"
          />
          <button type="submit" class="btn btn-primary btn-sm notfound-search-btn">搜索</button>
        </form>

        <div class="notfound-actions">
          <router-link to="/" class="btn btn-primary">回到首页</router-link>
          <button type="button" class="btn btn-ghost" @click="goBack">返回上一页</button>
        </div>

        <p class="notfound-foot">PhD · 博士修行 — 把读博路上的好文章，整理成一条可检索的路径。</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.notfound-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 64vh;
  padding-top: 36px;
  padding-bottom: 60px;
  background:
    radial-gradient(circle at 50% 4%, rgba(79, 70, 229, 0.06), transparent 45%),
    var(--color-bg);
}

.notfound-card {
  max-width: 660px;
  margin: 0 auto;
  padding: 36px 34px 30px;
  text-align: center;
}

.notfound-visual {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 170px;
  height: 104px;
  margin-bottom: 2px;
}

.notfound-orbit {
  position: absolute;
  border: 1px solid rgba(79, 70, 229, 0.16);
  border-radius: 50%;
}

.notfound-orbit-a {
  width: 160px;
  height: 62px;
  transform: rotate(-16deg);
}

.notfound-orbit-b {
  width: 138px;
  height: 88px;
  transform: rotate(27deg);
  border-style: dashed;
}

.notfound-code {
  position: relative;
  background: linear-gradient(135deg, #312e81 8%, #6366f1 65%, #a5b4fc 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-size: 74px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.07em;
}

.notfound-eyebrow {
  margin-top: 10px;
  color: var(--color-text-muted);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.16em;
}

.notfound-title {
  margin-top: 7px;
  font-size: 23px;
  font-weight: 750;
  letter-spacing: -0.02em;
  line-height: 1.4;
}

.notfound-desc {
  max-width: 490px;
  margin: 9px auto 0;
  color: var(--color-text-secondary);
  font-size: 13.5px;
  line-height: 1.75;
}

.notfound-search {
  display: flex;
  align-items: center;
  gap: 7px;
  max-width: 430px;
  margin: 21px auto 0;
  padding: 5px 5px 5px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-xs);
  transition: border-color var(--duration-fast), box-shadow var(--duration-fast);
}

.notfound-search:focus-within {
  border-color: var(--color-primary-border);
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.08);
}

.notfound-search-icon {
  flex: none;
  color: var(--color-text-muted);
}

.notfound-input {
  flex: 1;
  min-width: 0;
  height: 34px;
  border: none;
  outline: none;
  background: transparent;
  color: var(--color-text);
  font-size: 13.5px;
}

.notfound-input::placeholder {
  color: var(--color-text-muted);
}

.notfound-input::-webkit-search-cancel-button {
  opacity: 0.5;
}

.notfound-search-btn {
  flex: none;
  min-height: 34px;
}

.notfound-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
}

.notfound-foot {
  margin-top: 25px;
  padding-top: 15px;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-muted);
  font-size: 11.5px;
  line-height: 1.7;
}

@media (max-width: 600px) {
  .notfound-card {
    padding: 27px 18px 22px;
  }

  .notfound-visual {
    width: 145px;
    height: 88px;
  }

  .notfound-orbit-a {
    width: 136px;
    height: 52px;
  }

  .notfound-orbit-b {
    width: 118px;
    height: 76px;
  }

  .notfound-code {
    font-size: 60px;
  }

  .notfound-title {
    font-size: 19px;
  }

  .notfound-desc {
    font-size: 13px;
  }

  .notfound-search {
    margin-top: 17px;
    padding-left: 10px;
  }

  .notfound-search-btn {
    padding-left: 10px;
    padding-right: 10px;
  }

  .notfound-foot {
    margin-top: 20px;
  }
}
</style>
