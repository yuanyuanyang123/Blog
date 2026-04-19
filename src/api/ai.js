import axios from 'axios'

const longCatBaseUrl = (import.meta.env.VITE_LONGCAT_BASE_URL || 'https://api.longcat.chat/openai').trim()
const longCatApiKey = (import.meta.env.VITE_LONGCAT_API_KEY || '').trim()
const longCatModel = (import.meta.env.VITE_LONGCAT_MODEL || 'LongCat-Flash-Chat').trim()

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
    '3. 当你配置好 LongCat API Key 后，这里会自动切换为真实大模型总结结果。',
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
  if (longCatApiKey) {
    return {
      mode: 'longcat',
      label: `已连接 LongCat 模型：${longCatModel}`
    }
  }

  return {
    mode: 'local',
    label: '当前未配置 LongCat API Key，页面将使用本地演示总结。'
  }
}

export async function summarizeBlogArticle(payload) {
  const runtime = getAiRuntimeInfo()

  try {
    if (longCatApiKey) {
      const response = await axios.post(
        `${longCatBaseUrl.replace(/\/$/, '')}/v1/chat/completions`,
        {
          model: longCatModel,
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
          stream: false,
          max_tokens: 1200,
          temperature: 0.7
        },
        {
          timeout: 30000,
          headers: {
            Authorization: `Bearer ${longCatApiKey}`,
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
