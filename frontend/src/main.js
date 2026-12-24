import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { initAuth } from './composables/useAuth'
import { loadSiteTextOverrides, startSiteTextRuntime } from './composables/siteTexts'
import './styles/tokens.css'
import './styles/base.css'
import './styles/site-edit.css'

async function bootstrap() {
  // Restore the local mock session before the first navigation guard runs.
  await initAuth()
  await loadSiteTextOverrides()
  const app = createApp(App)
  app.use(router)
  startSiteTextRuntime(router)
  app.mount('#app')
}

bootstrap()
