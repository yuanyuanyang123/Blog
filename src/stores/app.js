import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
  state: () => ({
    siteName: '缘缘小屋',
    navItems: [
      { label: '首页', path: '/', icon: 'home' },
      { label: '个人简历', path: '/resume', icon: 'resume' },
      { label: '项目经历', path: '/projects', icon: 'project' },
      { label: '专业技能', path: '/skills', icon: 'skills' },
      { label: '个人博客文章', path: '/blog', icon: 'blog' },
      { label: '数据统计', path: '/statistics', icon: 'chart' },
      { label: 'AI助手', path: '/ai-assistant', icon: 'ai' }
    ]
  })
})
