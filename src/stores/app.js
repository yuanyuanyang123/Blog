import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
  state: () => ({
    siteName: '袁媛博客',
    navItems: [
      { label: '首页', path: '/' },
      { label: '个人简历', path: '/resume' },
      { label: '项目经历', path: '/projects' },
      { label: '专业技能', path: '/skills' },
      { label: '个人博客文章', path: '/blog' },
      { label: 'AI助手', path: '/ai-assistant' }
    ]
  })
})
