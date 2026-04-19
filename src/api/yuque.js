import axios from 'axios'

const yuqueApiBaseUrl = (import.meta.env.VITE_YUQUE_API_BASE_URL || 'https://www.yuque.com/api/v2').trim()
const yuqueToken = (import.meta.env.VITE_YUQUE_TOKEN || '').trim()
const yuqueProxyUrl = (import.meta.env.VITE_YUQUE_PROXY_URL || '').trim()

function stripHtml(html) {
  if (!html) {
    return ''
  }

  if (typeof DOMParser !== 'undefined') {
    const parser = new DOMParser()
    const doc = parser.parseFromString(html, 'text/html')
    return (doc.body.textContent || '').trim()
  }

  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}

function normalizeDocPayload(payload) {
  const title = payload?.title || payload?.data?.title || ''
  const body =
    payload?.body ||
    payload?.body_draft ||
    payload?.body_html ||
    payload?.data?.body ||
    payload?.data?.body_draft ||
    payload?.data?.body_html ||
    ''

  return {
    title,
    bodyText: stripHtml(body),
    rawBody: body
  }
}

export function getYuqueRuntimeInfo() {
  if (yuqueProxyUrl) {
    return {
      mode: 'proxy',
      label: '语雀抓取已配置代理接口。'
    }
  }

  if (yuqueToken) {
    return {
      mode: 'direct',
      label: '语雀抓取将尝试直连官方接口。'
    }
  }

  return {
    mode: 'manual',
    label: '当前未配置语雀 Token，将无法自动抓取正文。'
  }
}

export function parseYuqueUrl(input) {
  const value = (input || '').trim()
  if (!value) {
    throw new Error('请先输入语雀文档链接。')
  }

  let parsedUrl
  try {
    parsedUrl = new URL(value)
  } catch (error) {
    throw new Error('语雀链接格式不正确。')
  }

  const parts = parsedUrl.pathname.split('/').filter(Boolean)
  if (parts.length < 3) {
    throw new Error('暂时无法识别这个语雀链接，请确认是文档详情页地址。')
  }

  return {
    url: parsedUrl.toString(),
    owner: parts[0],
    repo: parts[1],
    slug: parts[2]
  }
}

async function requestByProxy(params) {
  const response = await axios.post(
    yuqueProxyUrl,
    params,
    {
      timeout: 30000
    }
  )

  return normalizeDocPayload(response.data)
}

async function requestDirectly(params) {
  if (!yuqueToken) {
    throw new Error('未配置语雀 Token。')
  }

  const headers = {
    Authorization: `Bearer ${yuqueToken}`,
    'X-Auth-Token': yuqueToken
  }

  const encodedNamespace = encodeURIComponent(`${params.owner}/${params.repo}`)
  const endpointCandidates = [
    `${yuqueApiBaseUrl.replace(/\/$/, '')}/repos/${encodedNamespace}/docs/${encodeURIComponent(params.slug)}`,
    `${yuqueApiBaseUrl.replace(/\/$/, '')}/repos/${encodeURIComponent(params.owner)}/${encodeURIComponent(params.repo)}/docs/${encodeURIComponent(params.slug)}`
  ]

  let lastError
  for (const endpoint of endpointCandidates) {
    try {
      const response = await axios.get(endpoint, {
        timeout: 30000,
        headers
      })

      return normalizeDocPayload(response.data)
    } catch (error) {
      lastError = error
    }
  }

  throw lastError || new Error('语雀正文抓取失败。')
}

export async function fetchYuqueDocByUrl(url) {
  const params = parseYuqueUrl(url)

  if (yuqueProxyUrl) {
    return {
      ...await requestByProxy(params),
      sourceUrl: params.url
    }
  }

  return {
    ...await requestDirectly(params),
    sourceUrl: params.url
  }
}
