import { createRouter, createWebHistory } from 'vue-router'
import { refreshUser } from '@/stores/auth'
import DefaultLayout from '@/layouts/DefaultLayout.vue'

const routes = [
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
        component: () => import('@/views/SkillsView.vue'),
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
      {
        path: 'admin',
        name: 'admin',
        component: () => import('@/views/AdminView.vue'),
        meta: {
          title: '内容管理中心', requiresAdmin: true
        }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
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
