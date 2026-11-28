import { createRouter, createWebHistory } from 'vue-router'
import { refreshUser } from '@/stores/auth'
import DefaultLayout from '@/layouts/DefaultLayout.vue'

const routes = [
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAdmin: true },
    children: [
      { path: '', redirect: '/admin/dashboard' },
      { path: 'dashboard', component: () => import('@/views/StatisticsView.vue'), meta: { title: '数据看板' } },
      { path: 'posts', component: () => import('@/views/AdminView.vue'), props: { section: 'posts' }, meta: { title: '文章管理' } },
      { path: 'projects', component: () => import('@/views/AdminView.vue'), props: { section: 'projects' }, meta: { title: '项目管理' } },
      { path: 'skills', component: () => import('@/views/AdminView.vue'), props: { section: 'skills' }, meta: { title: '技能管理' } },
      { path: 'site', component: () => import('@/views/AdminSiteView.vue'), meta: { title: '介绍与站点设置' } },
      { path: 'account', component: () => import('@/views/AdminAccountView.vue'), meta: { title: '账号设置' } }
    ]
  },
  {
    path: '/',
    component: DefaultLayout,
    children: [
      {
        path: 'statistics',
        component: () => import('@/views/StatisticsView.vue'),
        meta: { title: '数据统计' }
      },
      {
        path: '',
        name: 'home',
        component: () => import('@/views/HomeView.vue'),
        meta: {
          title: '首页'
        }
      },
      {
        path: 'resume',
        name: 'resume',
        component: () => import('@/views/ResumeView.vue'),
        meta: {
          title: '个人简历'
        }
      },
      {
        path: 'projects',
        name: 'projects',
        component: () => import('@/views/ProjectsView.vue'),
        meta: {
          title: '项目经历'
        }
      },
      {
        path: 'skills',
        name: 'skills',
        redirect: { path: '/resume', hash: '#skills' },
        meta: {
          title: '专业技能'
        }
      },
      {
        path: 'blog',
        name: 'blog',
        component: () => import('@/views/BlogView.vue'),
        meta: {
          title: '个人博客文章'
        }
      },
      {
        path: 'ai-assistant',
        name: 'ai-assistant',
        component: () => import('@/views/AIAssistantView.vue'),
        meta: {
          title: 'AI助手'
        }
      },
      {
        path: 'blog/:slug',
        name: 'post-detail',
        component: () => import('@/views/PostDetailView.vue'),
        meta: {
          title: '文章详情'
        }
      },
      {
        path: 'login',
        component: () => import('@/views/AuthView.vue'),
        meta: { title: '登录与注册' }
      },

    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, top: 24 }
    return {
      top: 0
    }
  }
})

router.beforeEach(async (to) => {
  if (!to.matched.some(record => record.meta.requiresAdmin)) return true
  try {
    const user = await refreshUser()
    if (!user) return '/login'
    if (user.role !== 'admin') return '/blog'
  } catch { return '/login' }
})

router.afterEach((to) => {
  document.title = `${to.meta.title || '首页'} | 缘缘小屋`
})

export default router
