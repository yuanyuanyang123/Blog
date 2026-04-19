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
    yuqueUrl: 'https://yuan3135192405.yuque.com/org-wiki-yuan3135192405-rfp6nk/tosbt7/lu7lgpr56xk5f3zp'
  },
  {
    id: 2,
    title: '全网最全：小乌龟（TortoiseSVN/TortoiseGit）工具使用方法总结',
    summary: '全网最全：小乌龟（TortoiseSVN/TortoiseGit）工具使用方法总结，包含安装、基本操作、常见问题解决等内容，适合初学者和有经验的用户参考。',
    category: '设计笔记',
    date: '2026-04-15',
    readTime: '7 分钟',
    views: 412,
    tags: ['界面设计', '博客风格'],
    yuqueUrl: 'https://blog.csdn.net/qq_67639015/article/details/156462322?spm=1001.2014.3001.5501'
  },
  {
    id: 3,
    title: '用 Pinia 管理博客站点状态的一个小思路',
    summary: '把文章、分类、归档和作者信息集中到 store 中管理，首页和详情页都会更容易复用数据结构，后续接接口也更顺手。',
    category: '前端开发',
    date: '2026-04-12',
    readTime: '6 分钟',
    views: 368,
    tags: ['Pinia', 'Vue3'],
    yuqueUrl: 'https://www.yuque.com/yuanyuan/blog/pinia-blog-store'
  },
  {
    id: 4,
    title: '写博客这件小事，重要的不是高产而是持续',
    summary: '有时候一周只写一篇也没关系，只要它真实地记录了当下的想法和生活切面，时间会慢慢帮你积累出独有的表达方式。',
    category: '写作感想',
    date: '2026-04-08',
    readTime: '4 分钟',
    views: 251,
    tags: ['写作', '成长'],
    yuqueUrl: 'https://www.yuque.com/yuanyuan/blog/keep-writing'
  }
]

function createBlogPosts() {
  return blogSeedPosts.map((post) => ({
    ...post,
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
      role: '前端开发者 / 生活记录者',
      intro: '喜欢把零散的灵感整理成文字，也喜欢把网页做得温柔、清爽、耐看。',
      city: '上海',
      email: 'yuanyuan@example.com'
    },
    loading: false,
    lastLoadedAt: ''
  }),
  getters: {
    articleCount: (state) => state.posts.length,
    totalViews: (state) => state.posts.reduce((total, post) => total + post.views, 0)
  },
  actions: {
    async fetchPosts() {
      this.loading = true

      try {
        await getPostList()
        this.posts = createBlogPosts()
      } catch (error) {
        this.posts = createBlogPosts()
      } finally {
        this.loading = false
        this.lastLoadedAt = new Date().toLocaleString('zh-CN', {
          hour12: false
        })
      }
    }
  }
})
