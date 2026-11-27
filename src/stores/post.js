import { defineStore } from 'pinia'
import { getPostList } from '@/api/post'

const blogSeedPosts = [
  {
    id: 1,
    title: 'ai构建个人博客的那些事',
    summary: '最近重新整理了这个博客项目的结构和内容，想把它变成一个更适合记录日常灵感和生活切面的空间，而不是单纯的技术博客了。',
    category: '生活随笔',
    date: '2026-04-18',
    readTime: '5 分钟',
    views: 286,
    tags: ['博客搭建', '日常记录'],
    articleUrl: '/blog'
  },
  {
    id: 2,
    title: '全网最全：小乌龟（TortoiseSVN/TortoiseGit）工具使用方法总结',
    summary: '全网最全：小乌龟（TortoiseSVN/TortoiseGit）工具使用方法总结，包含安装、基本操作、常见问题解决等内容，适合初学者和有经验的用户参考。',
    category: '设计笔记',
    date: '2026-04-15',
    readTime: '7 分钟',
    views: 412,
    tags: ['TortoiseSVN', 'TortoiseGit'],
    articleUrl: 'https://blog.csdn.net/qq_67639015/article/details/156462322?spm=1001.2014.3001.5501'
  },
  {
    id: 3,
    title: '将业务逻辑封装在独立的 TypeScript 类中，然后在 Vue 组件中创建实例的好处',
    summary: '职责分离，降低耦合：将业务逻辑封装在独立的 TypeScript 类中，可以让 Vue 组件专注于视图层的渲染和交互，减少组件内部的复杂度，提高代码的可维护性和可测试性。',
    category: '前端开发',
    date: '2026-04-12',
    readTime: '6 分钟',
    views: 368,
    tags: ['TypeScript', 'Vue3'],
    articleUrl: 'https://blog.csdn.net/qq_67639015/article/details/158919398?spm=1001.2014.3001.5501'
  },
  {
    id: 4,
    title: '在git上修改代码后发现master已经更新怎么办？（Sourcetree）',
    summary: '在使用 Git 进行协作开发时，有时会遇到修改代码后发现 master 分支已经更新的情况。本文将介绍如何在 Sourcetree 中处理这种情况。',
    category: '写作感想',
    date: '2025-04-08',
    readTime: '4 分钟',
    views: 251,
    tags: ['Sourcetree', '成长'],
    articleUrl: 'https://blog.csdn.net/qq_67639015/article/details/145174339?spm=1001.2014.3001.5501'
  },
  {
    id: 4,
    title: '在git上修改代码后发现master已经更新怎么办？（Sourcetree）',
    summary: '在使用 Git 进行协作开发时，有时会遇到修改代码后发现 master 分支已经更新的情况。本文将介绍如何在 Sourcetree 中处理这种情况。',
    category: '写作感想',
    date: '2025-04-08',
    readTime: '4 分钟',
    views: 251,
    tags: ['Sourcetree', '成长'],
    articleUrl: 'https://blog.csdn.net/qq_67639015/article/details/145174339?spm=1001.2014.3001.5501'
  },
  {
    id: 4,
    title: '在git上修改代码后发现master已经更新怎么办？（Sourcetree）',
    summary: '在使用 Git 进行协作开发时，有时会遇到修改代码后发现 master 分支已经更新的情况。本文将介绍如何在 Sourcetree 中处理这种情况。',
    category: '写作感想',
    date: '2025-04-08',
    readTime: '4 分钟',
    views: 251,
    tags: ['Sourcetree', '成长'],
    articleUrl: 'https://blog.csdn.net/qq_67639015/article/details/145174339?spm=1001.2014.3001.5501'
  },
  {
    id: 4,
    title: '在git上修改代码后发现master已经更新怎么办？（Sourcetree）',
    summary: '在使用 Git 进行协作开发时，有时会遇到修改代码后发现 master 分支已经更新的情况。本文将介绍如何在 Sourcetree 中处理这种情况。',
    category: '写作感想',
    date: '2025-04-08',
    readTime: '4 分钟',
    views: 251,
    tags: ['Sourcetree', '成长'],
    articleUrl: 'https://blog.csdn.net/qq_67639015/article/details/145174339?spm=1001.2014.3001.5501'
  },
  {
    id: 4,
    title: '在git上修改代码后发现master已经更新怎么办？（Sourcetree）',
    summary: '在使用 Git 进行协作开发时，有时会遇到修改代码后发现 master 分支已经更新的情况。本文将介绍如何在 Sourcetree 中处理这种情况。',
    category: '写作感想',
    date: '2025-04-08',
    readTime: '4 分钟',
    views: 251,
    tags: ['Sourcetree', '成长'],
    articleUrl: 'https://blog.csdn.net/qq_67639015/article/details/145174339?spm=1001.2014.3001.5501'
  },
  {
    id: 4,
    title: '在git上修改代码后发现master已经更新怎么办？（Sourcetree）',
    summary: '在使用 Git 进行协作开发时，有时会遇到修改代码后发现 master 分支已经更新的情况。本文将介绍如何在 Sourcetree 中处理这种情况。',
    category: '写作感想',
    date: '2025-04-08',
    readTime: '4 分钟',
    views: 251,
    tags: ['Sourcetree', '成长'],
    articleUrl: 'https://blog.csdn.net/qq_67639015/article/details/145174339?spm=1001.2014.3001.5501'
  },
  {
    id: 4,
    title: '在git上修改代码后发现master已经更新怎么办？（Sourcetree）',
    summary: '在使用 Git 进行协作开发时，有时会遇到修改代码后发现 master 分支已经更新的情况。本文将介绍如何在 Sourcetree 中处理这种情况。',
    category: '写作感想',
    date: '2025-04-08',
    readTime: '4 分钟',
    views: 251,
    tags: ['Sourcetree', '成长'],
    articleUrl: 'https://blog.csdn.net/qq_67639015/article/details/145174339?spm=1001.2014.3001.5501'
  },
  {
    id: 4,
    title: '在git上修改代码后发现master已经更新怎么办？（Sourcetree）',
    summary: '在使用 Git 进行协作开发时，有时会遇到修改代码后发现 master 分支已经更新的情况。本文将介绍如何在 Sourcetree 中处理这种情况。',
    category: '写作感想',
    date: '2025-04-08',
    readTime: '4 分钟',
    views: 251,
    tags: ['Sourcetree', '成长'],
    articleUrl: 'https://blog.csdn.net/qq_67639015/article/details/145174339?spm=1001.2014.3001.5501'
  },
  {
    id: 4,
    title: '在git上修改代码后发现master已经更新怎么办？（Sourcetree）',
    summary: '在使用 Git 进行协作开发时，有时会遇到修改代码后发现 master 分支已经更新的情况。本文将介绍如何在 Sourcetree 中处理这种情况。',
    category: '写作感想',
    date: '2025-04-08',
    readTime: '4 分钟',
    views: 251,
    tags: ['Sourcetree', '成长'],
    articleUrl: 'https://blog.csdn.net/qq_67639015/article/details/145174339?spm=1001.2014.3001.5501'
  },
  {
    id: 4,
    title: '在git上修改代码后发现master已经更新怎么办？（Sourcetree）',
    summary: '在使用 Git 进行协作开发时，有时会遇到修改代码后发现 master 分支已经更新的情况。本文将介绍如何在 Sourcetree 中处理这种情况。',
    category: '写作感想',
    date: '2025-04-08',
    readTime: '4 分钟',
    views: 251,
    tags: ['Sourcetree', '成长'],
    articleUrl: 'https://blog.csdn.net/qq_67639015/article/details/145174339?spm=1001.2014.3001.5501'
  },
  {
    id: 4,
    title: '在git上修改代码后发现master已经更新怎么办？（Sourcetree）',
    summary: '在使用 Git 进行协作开发时，有时会遇到修改代码后发现 master 分支已经更新的情况。本文将介绍如何在 Sourcetree 中处理这种情况。',
    category: '写作感想',
    date: '2025-04-08',
    readTime: '4 分钟',
    views: 251,
    tags: ['Sourcetree', '成长'],
    articleUrl: 'https://blog.csdn.net/qq_67639015/article/details/145174339?spm=1001.2014.3001.5501'
  },
  {
    id: 4,
    title: '在git上修改代码后发现master已经更新怎么办？（Sourcetree）',
    summary: '在使用 Git 进行协作开发时，有时会遇到修改代码后发现 master 分支已经更新的情况。本文将介绍如何在 Sourcetree 中处理这种情况。',
    category: '写作感想',
    date: '2025-04-08',
    readTime: '4 分钟',
    views: 251,
    tags: ['Sourcetree', '成长'],
    articleUrl: 'https://blog.csdn.net/qq_67639015/article/details/145174339?spm=1001.2014.3001.5501'
  },
  {
    id: 4,
    title: '在git上修改代码后发现master已经更新怎么办？（Sourcetree）',
    summary: '在使用 Git 进行协作开发时，有时会遇到修改代码后发现 master 分支已经更新的情况。本文将介绍如何在 Sourcetree 中处理这种情况。',
    category: '写作感想',
    date: '2025-04-08',
    readTime: '4 分钟',
    views: 251,
    tags: ['Sourcetree', '成长'],
    articleUrl: 'https://blog.csdn.net/qq_67639015/article/details/145174339?spm=1001.2014.3001.5501'
  }
]

function createBlogPosts() {
  return blogSeedPosts.map((post, index) => ({
    ...post,
    renderId: `post-${post.id}-${index + 1}`,
    tags: [...post.tags]
  }))
}

export const usePostStore = defineStore('post', {
  state: () => ({
    welcomeMessage: '欢迎来到缘缘的中文博客，这里记录前端、写作和日常灵感。',
    heroQuote: '慢慢写，认真生活，也认真记录。',
    featuredPost: {
      title: '最近在做什么',
      description: '这几天在把原本的 Vue 脚手架整理成更像个人博客的样子，让首页拥有文章流、分类、归档和作者信息。',
      tag: '站点更新'
    },
    posts: [],
    categories: [
      { name: '前端开发', count: 12 },
      { name: '生活随笔', count: 8 },
      { name: '写作感想', count: 6 },
      { name: '设计笔记', count: 5 }
    ],
    archives: [
      { label: '2026 年 4 月', count: 6 },
      { label: '2026 年 3 月', count: 4 },
      { label: '2026 年 2 月', count: 3 }
    ],
    notices: [
      '欢迎来到新的中文博客首页。',
      '后续可以继续接入真实文章接口。',
      '当前示例内容已全部切换为中文。'
    ],
    profile: {
      name: '缘缘',
      role: '前端开发者',
      intro: '求职意向:前端开发|随时到岗',
      year:'工作年限:2年前端经验',
      star:'Vue工程化与业务',
      city: '北京',
      email: '3135192405@qq.com'
    },
    loading: false,
    lastLoadedAt: '',
    page: 0,
    pageSize: 4,
    totalPages: 0,
    totalElements: 0
  }),
  getters: {
    articleCount: (state) => state.totalElements || state.posts.length,
    categories: (state) => {
      const counts = new Map()
      state.posts.forEach((post) => {
        const name = post.category || '未分类'
        counts.set(name, (counts.get(name) || 0) + 1)
      })
      return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([name, count]) => ({ name, count }))
    },
    archives: (state) => {
      const counts = new Map()
      state.posts.forEach((post) => {
        const month = post.date ? post.date.slice(0, 7) : ''
        if (month) counts.set(month, (counts.get(month) || 0) + 1)
      })
      return [...counts.entries()].sort((a, b) => b[0].localeCompare(a[0])).map(([month, count]) => ({ label: month.slice(0, 4) + " 年 " + Number(month.slice(5)) + " 月", count }))
    },
    totalViews: (state) => state.posts.reduce((total, post) => total + post.views, 0)
  },
  actions: {
    async fetchPosts(page = 0) {
      this.loading = true

      try {
        const result = await getPostList(page, this.pageSize)
        const rows = result?.content || []
        this.page = result?.number ?? page
        this.totalPages = result?.totalPages || 0
        this.totalElements = result?.totalElements || rows.length
        this.posts = rows.map((post) => ({
          ...post,
          renderId: `post-${post.id}`,
          date: post.publishedAt ? post.publishedAt.slice(0, 10) : '',
          readTime: `${Math.max(1, Math.ceil((post.contentMd?.length || 300) / 500))} 分钟`,
          views: post.viewCount || 0,
          tags: post.tags ? post.tags.split(',').map((tag) => tag.trim()).filter(Boolean) : [],
          articleUrl: post.slug ? `/blog/${post.slug}` : '#'
        }))
      } catch (error) {
        this.posts = createBlogPosts()
        this.page = 0
        this.totalPages = Math.ceil(this.posts.length / this.pageSize)
        this.totalElements = this.posts.length
      } finally {
        this.loading = false
        this.lastLoadedAt = new Date().toLocaleString('zh-CN', {
          hour12: false
        })
      }
    }
  }
})





