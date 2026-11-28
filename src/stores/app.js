import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
  state: () => ({
    siteName: '缘缘小屋',
    navItems: [
      { label: '首页', path: '/', icon: 'home' },
      { label: '简历', path: '/resume', icon: 'resume' },
      { label: '项目', path: '/projects', icon: 'project' },
      { label: '技能', path: '/skills', icon: 'skills' },
      { label: '博客', path: '/blog', icon: 'blog' },
      { label: '统计', path: '/statistics', icon: 'chart' },
      { label: 'AI助手', path: '/ai-assistant', icon: 'ai' }
    ]
  })
})

