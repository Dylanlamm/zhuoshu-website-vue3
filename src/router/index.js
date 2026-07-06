import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: { title: '首页 — 厦门卓数智联' }
  },
  {
    path: '/products',
    name: 'products',
    component: () => import('@/views/ProductsView.vue'),
    meta: { title: '产品服务 — 厦门卓数智联' }
  },
  {
    path: '/solutions',
    name: 'solutions',
    component: () => import('@/views/SolutionsView.vue'),
    meta: { title: '解决方案 — 厦门卓数智联' }
  },
  {
    path: '/cases',
    name: 'cases',
    component: () => import('@/views/CasesView.vue'),
    meta: { title: '客户案例 — 厦门卓数智联' }
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/AboutView.vue'),
    meta: { title: '关于我们 — 厦门卓数智联' }
  },
  {
    path: '/honors',
    name: 'honors',
    component: () => import('@/views/HonorsView.vue'),
    meta: { title: '荣誉资质 — 厦门卓数智联' }
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/views/ContactView.vue'),
    meta: { title: '联系我们 — 厦门卓数智联' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  }
})

router.afterEach((to) => {
  document.title = to.meta.title || '厦门卓数智联科技有限公司'
})

export default router
