<template>
  <section class="md-editor">
    <div class="md-tools"><label class="import-label">导入 Markdown<input type="file" accept=".md,.markdown,text/markdown,text/plain" @change="importFile" /></label><button v-for="item in snippets" :key="item.label" type="button" @click="insert(item.text)">{{ item.label }}</button><select v-model="mode" aria-label="编辑布局"><option value="split">分栏预览</option><option value="edit">仅编辑</option><option value="preview">仅预览</option></select></div>
    <p class="md-hint">支持 .md / .markdown，最大 60 KB。导入后点击保存才会写入数据库。</p>
    <div class="md-columns" :class="mode"><textarea v-if="mode !== 'preview'" ref="input" :value="modelValue" aria-label="Markdown 正文" placeholder="## 小节标题&#10;&#10;在这里写文章…" @input="$emit('update:modelValue', $event.target.value)"></textarea><div v-if="mode !== 'edit'" class="md-preview"><MarkdownContent :source="modelValue" /></div></div>
  </section>
</template>
<script setup>
import { ref, nextTick } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import MarkdownContent from './MarkdownContent.vue'
import { renderMarkdown } from '@/utils/markdown'
const props = defineProps({ modelValue: { type: String, default: '' } })
const emit = defineEmits(['update:modelValue', 'imported'])
const input = ref(null), mode = ref('split')
const snippets = [{ label: '标题', text: '\n## 小节标题\n' }, { label: '代码', text: '\n```javascript\n// 在这里编写代码\n```\n' }, { label: '引用', text: '\n> 引用内容\n' }, { label: '列表', text: '\n- 列表项目\n' }]
async function insert(text) {
  const start = input.value?.selectionStart ?? props.modelValue.length
  const end = input.value?.selectionEnd ?? start
  emit('update:modelValue', props.modelValue.slice(0, start) + text + props.modelValue.slice(end))
  await nextTick(); input.value?.focus(); input.value?.setSelectionRange(start + text.length, start + text.length)
}
async function importFile(event) {
  const file = event.target.files[0]; event.target.value = ''
  if (!file) return
  if (!/\.(md|markdown)$/i.test(file.name) || file.size > 60 * 1024) return ElMessage.warning('请选择不超过 60 KB 的 Markdown 文件')
  try {
    const text = new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer()).replace(/^\uFEFF/, '')
    if (!text.trim()) return ElMessage.warning('文件内容为空')
    if (props.modelValue.trim()) await ElMessageBox.confirm('导入会替换当前正文，是否继续？', '导入文档', { type: 'warning' })
    emit('update:modelValue', text)
    emit('imported', { title: renderMarkdown(text).headings[0]?.title || file.name.replace(/\.(md|markdown)$/i, '') })
    ElMessage.success('已导入，请检查预览后保存')
  } catch (error) { if (error !== 'cancel' && error !== 'close') ElMessage.error('导入失败，请确认文件采用 UTF-8 编码') }
}
</script>
<style scoped>
.md-editor{width:100%}.md-tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.md-tools button,.import-label,.md-tools select{border:1px solid #dcc5ad;background:#fbf2e7;border-radius:8px;padding:8px 12px;color:#805537;font:inherit;font-size:13px;cursor:pointer}.import-label{position:relative}.import-label input{position:absolute;inset:0;width:100%;opacity:0;cursor:pointer}.import-label:focus-within{outline:2px solid #976346;outline-offset:3px}.md-hint{font-size:12px;color:#8b7461}.md-columns{display:grid;grid-template-columns:1fr 1fr;gap:16px}.md-columns.edit,.md-columns.preview{grid-template-columns:1fr}.md-columns textarea,.md-preview{min-width:0;height:440px;overflow:auto;padding:18px;border:1px solid #e0cfbd;border-radius:12px;background:#fffcf7;box-sizing:border-box}.md-columns textarea{width:100%;resize:vertical;line-height:1.7;font:14px/1.7 Consolas,monospace;color:#40332b}.md-preview :deep(.markdown-body){font-size:14px}@media(max-width:760px){.md-columns{grid-template-columns:1fr}.md-columns textarea,.md-preview{height:320px}}
</style>
