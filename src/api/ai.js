import request from '@/utils/request'

export function getAiRuntimeInfo() {
  return { mode: 'longcat', label: '登录后可使用 LongCat 文章总结' }
}

export function summarizeBlogArticle(payload) {
  return request.post('/ai/summarize', payload, { timeout: 50000 })
}
