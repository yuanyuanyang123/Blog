import MarkdownIt from 'markdown-it'
import DOMPurify from 'dompurify'
import hljs from 'highlight.js/lib/common'

const parser = new MarkdownIt({ html: false, linkify: true, breaks: true, highlight(code, language) {
  return language && hljs.getLanguage(language) ? hljs.highlight(code, { language, ignoreIllegals: true }).value : ''
} })
export function renderMarkdown(source = '') {
  const tokens = parser.parse(source, {})
  const headings = []
  for (let index = 0; index < tokens.length; index++) {
    if (tokens[index].type !== 'heading_open') continue
    const inline = tokens[index + 1]
    const title = (inline.children || []).map(token => token.type === 'text' || token.type === 'code_inline' ? token.content : token.type === 'image' ? token.content : '').join('')
    const id = `section-${headings.length + 1}`
    tokens[index].attrSet('id', id)
    headings.push({ id, title, level: Number(tokens[index].tag.slice(1)) })
  }
  return { html: DOMPurify.sanitize(parser.renderer.render(tokens, parser.options, {})), headings }
}
