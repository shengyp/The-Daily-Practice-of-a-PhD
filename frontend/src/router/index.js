import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import CategoryView from '@/views/CategoryView.vue'
import TopicView from '@/views/TopicView.vue'
import SearchView from '@/views/SearchView.vue'
import LoginView from '@/views/LoginView.vue'
import SubmitView from '@/views/SubmitView.vue'
import MeView from '@/views/MeView.vue'
import UserProfileView from '@/views/UserProfileView.vue'
import AdminSubmissionsView from '@/views/AdminSubmissionsView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import ForbiddenView from '@/views/ForbiddenView.vue'
import { currentUser } from '@/composables/useAuth'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: '首页' },
  },
  {
    path: '/category/:slug',
    name: 'category',
    component: CategoryView,
    meta: { title: '栏目' },
  },
  {
    path: '/topic/:slug',
    name: 'topic',
    component: TopicView,
    meta: { title: '专题' },
  },
  {
    path: '/search',
    name: 'search',
    component: SearchView,
    meta: { title: '搜索' },
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: { title: '登录 / 注册' },
  },
  {
    path: '/submit',
    name: 'submit',
    component: SubmitView,
    meta: { title: '投稿', requiresAuth: true },
  },
  {
    path: '/me',
    name: 'me',
    component: MeView,
    meta: { title: '个人中心', requiresAuth: true },
  },
  {
    path: '/user/:id',
    name: 'user-profile',
    component: UserProfileView,
    meta: { title: '投稿者主页' },
  },
  {
    path: '/admin/submissions',
    name: 'admin-submissions',
    component: AdminSubmissionsView,
    meta: { title: '投稿审核', requiresAuth: true, requiresAdmin: true, adminLayout: true },
  },
  {
    path: '/403',
    name: 'forbidden',
    component: ForbiddenView,
    meta: { title: '无权访问' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundView,
    meta: { title: '页面不存在' },
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !currentUser.value) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }
  if (to.meta.requiresAdmin && currentUser.value?.role !== 'admin') {
    return { path: '/403', query: { from: to.fullPath } }
  }
  return true
})

router.afterEach((to) => {
  const title = to.meta.title
  document.title = title && to.name !== 'home' ? `${title} · PhD 博士修行` : 'PhD · 博士修行'
})

export default router
