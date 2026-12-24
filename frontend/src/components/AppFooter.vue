<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand-col">
        <router-link to="/" class="footer-brand">
          <span class="footer-mark">PhD</span>
          <span>博士修行</span>
        </router-link>
        <p class="footer-desc">
          把读博路上的好文章整理成一座可以随手翻阅的资源站。科研方法、心态、导师、制度与职业选择，慢慢读。
        </p>
      </div>
      <div class="footer-col">
        <h4>关于内容</h4>
        <p>
          数据整理自
          <a href="https://github.com/shengyp/doing_the_PhD" target="_blank" rel="noopener noreferrer">盛老师 doing_the_PhD</a>
          README，版权归原作者所有。
        </p>
        <p class="footer-meta">updated 2024.01.03</p>
      </div>
      <div class="footer-col">
        <h4>快速入口</h4>
        <ul class="footer-links">
          <li><router-link to="/">首页</router-link></li>
          <li><router-link to="/search">搜索文章</router-link></li>
          <li><router-link to="/submit">投稿推荐</router-link></li>
          <li><router-link to="/me">个人中心</router-link></li>
        </ul>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© 2024 PhD · 博士修行</span>
      <span>前端 + Spring Boot 后端 · 仅供学习与交流</span>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: auto;
  border-top: 1px solid var(--color-border);
  background: var(--color-bg-soft);
  color: var(--color-text-secondary);
}

.footer-inner {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1.1fr) minmax(0, 0.7fr);
  gap: 36px;
  padding-top: 42px;
  padding-bottom: 30px;
}

.footer-brand-col {
  min-width: 0;
}

.footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--color-text);
  font-size: 16px;
  font-weight: 700;
}

.footer-brand:hover {
  color: var(--color-primary);
}

.footer-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: var(--color-primary);
  color: #fff;
  font-size: 11.5px;
  font-weight: 800;
}

.footer-desc {
  max-width: 400px;
  margin-top: 12px;
  font-size: 13px;
  line-height: 1.75;
}

.footer-col {
  min-width: 0;
  font-size: 13px;
  line-height: 1.75;
}

.footer-col h4 {
  margin-bottom: 10px;
  color: var(--color-text);
  font-size: 13.5px;
  font-weight: 650;
}

.footer-col p {
  margin-bottom: 6px;
}

.footer-col a {
  color: var(--color-primary);
}

.footer-col a:hover {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.footer-meta {
  color: var(--color-text-muted);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.footer-links a {
  color: var(--color-text-secondary);
}

.footer-links a:hover {
  color: var(--color-primary);
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 16px;
  padding-top: 16px;
  padding-bottom: 20px;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-muted);
  font-size: 12px;
}

@media (max-width: 900px) {
  .footer-inner {
    grid-template-columns: 1fr 1fr;
    gap: 26px;
  }

  .footer-brand-col {
    grid-column: 1 / -1;
  }
}

@media (max-width: 600px) {
  .footer-inner {
    grid-template-columns: 1fr;
    gap: 22px;
    padding-top: 32px;
  }

  .footer-brand-col {
    grid-column: auto;
  }

  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
