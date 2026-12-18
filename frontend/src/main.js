import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { initAuth } from './composables/useAuth'
import './styles/tokens.css'
import './styles/base.css'

async function bootstrap() {
  // Restore the local mock session before the first navigation guard runs.
  await initAuth()
  const app = createApp(App)
  app.use(router)
  app.mount('#app')
}

bootstrap()
