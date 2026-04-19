import axios from 'axios'

const deepSeekBaseUrl = (import.meta.env.VITE_DEEPSEEK_BASE_URL || 'https://api.deepseek.com').trim()
const deepSeekApiKey = (import.meta.env.VITE_DEEPSEEK_API_KEY || '').trim()
const deepSeekModel = (import.meta.env.VITE_DEEPSEEK_MODEL || 'deepseek-chat').trim()

function buildPrompt({ title, content, style }) {
  return [
    '请用中文总结下面这篇博客文章。',
    `总结风格：${style}`,
    `文章标题：${title || '未命名文章'}`,
    `文章内容：${content || '暂无内容'}`,
    '输出要求：',
    '1. 先给出一句话总结。',
    '2. 再给出 3 条要点摘要。',
    '3. 再给出一段适合放在博客首页或社交平台的推荐语。',
    '4. 不要编造原文中没有出现的事实。'
  ].join('\n')
}

function buildLocalSummary({ title, content, style }) {
  const normalizedContent = (content || '').replace(/\s+/g, ' ').trim()
  const preview = normalizedContent.slice(0, 140) || '这篇文章围绕一个明确主题展开。'
  const styleText = {
    concise: '简洁版',
    deep: '深入版',
    share: '分享版'
  }[style] || '标准版'

  return [
    '一句话总结',
    `这是一篇偏${styleText}表达的文章，主题围绕“${title || '未命名文章'}”展开，核心内容是：${preview}${normalizedContent.length > 140 ? '...' : ''}`,
    '',
    '3 条要点摘要',
    '1. 文章先抛出一个明确主题，并用具体描述让读者快速进入语境。',
    '2. 内容重点落在经验、观察或方法总结上，适合作为博客摘要与首页推荐文案。',
    '3. 当你配置好 DeepSeek API Key 后，这里会自动切换为真实大模型总结结果。',
    '',
    '推荐语',
    '这篇文章适合放在首页推荐位，既能概括作者的表达风格，也方便读者快速判断是否值得继续阅读全文。'
  ].join('\n')
}

function extractSummary(data) {
  if (typeof data?.summary === 'string' && data.summary.trim()) {
    return data.summary.trim()
  }

  if (typeof data?.result === 'string' && data.result.trim()) {
    return data.result.trim()
  }

  if (typeof data?.data?.summary === 'string' && data.data.summary.trim()) {
    return data.data.summary.trim()
  }

  const content = data?.choices?.[0]?.message?.content
  if (typeof content === 'string' && content.trim()) {
    return content.trim()
  }

  return ''
}

export function getAiRuntimeInfo() {
  if (deepSeekApiKey) {
    return {
      mode: 'deepseek',
      label: `已连接 DeepSeek 模型：${deepSeekModel}`
    }
  }

  return {
    mode: 'local',
    label: '当前未配置 DeepSeek API Key，页面将使用本地演示总结。'
  }
}

export async function summarizeBlogArticle(payload) {
  const runtime = getAiRuntimeInfo()

  try {
    if (deepSeekApiKey) {
      const requestBody = {
        model: deepSeekModel,
        messages: [
          {
            role: 'system',
            content: '你是一个中文博客助手，擅长总结文章、提炼结构和输出适合展示的摘要。'
          },
          {
            role: 'user',
            content: buildPrompt(payload)
          }
        ],
        stream: false
      }

      // DeepSeek 官方文档说明：deepseek-reasoner 不支持 temperature。
      if (deepSeekModel !== 'deepseek-reasoner') {
        requestBody.temperature = 0.7
      }

      const response = await axios.post(
        `${deepSeekBaseUrl.replace(/\/$/, '')}/chat/completions`,
        requestBody,
        {
          timeout: 30000,
          headers: {
            Authorization: `Bearer ${deepSeekApiKey}`,
            'Content-Type': 'application/json'
          }
        }
      )

      const summary = extractSummary(response.data)
      if (summary) {
        return {
          summary,
          mode: runtime.mode,
          fallback: false
        }
      }
    }
  } catch (error) {
    return {
      summary: buildLocalSummary(payload),
      mode: 'local',
      fallback: true
    }
  }

  return {
    summary: buildLocalSummary(payload),
    mode: 'local',
    fallback: runtime.mode !== 'local'
  }
}
