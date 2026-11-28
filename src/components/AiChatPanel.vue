<template>
  <section class="chat-panel" aria-label="聊天问答">
    <header class="chat-heading"><div><h2>和 AI 聊一聊</h2><p>支持连续追问；刷新页面后对话清空。</p></div><el-button :disabled="sending || !messages.length" @click="clearChat">清空对话</el-button></header>
    <div ref="log" class="chat-log" role="log" aria-live="polite" aria-label="对话记录" :aria-busy="sending">
      <p v-if="!messages.length" class="chat-empty">可以问我技术问题、请我解释代码，或者聊聊你的想法。</p>
      <article v-for="(message, index) in messages" :key="index" class="chat-message" :class="message.role">
        <strong>{{ message.role === 'user' ? '你' : 'AI 助手' }}</strong><div>{{ message.content }}</div>
      </article>
      <p v-if="sending" role="status">正在思考，请稍候…</p>
      <div v-if="failed" class="chat-error" role="alert">回复失败，可以重试或清空对话。<el-button link type="primary" @click="requestReply">重试</el-button></div>
    </div>
    <form class="chat-compose" @submit.prevent="send">
      <el-input v-model="draft" type="textarea" :rows="3" :maxlength="4000" show-word-limit :disabled="sending || failed" aria-label="输入问题" placeholder="输入问题，点击发送；Ctrl + Enter 快捷发送" @keydown.ctrl.enter.prevent="send" />
      <div class="chat-send"><span>每次回答会参考最近的对话</span><el-button native-type="submit" type="primary" :loading="sending" :disabled="!draft.trim() || failed">发送</el-button></div>
    </form>
  </section>
</template>

<script setup>
import { nextTick, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { chatWithAssistant } from '@/api/ai'
const messages = ref([])
const draft = ref('')
const sending = ref(false)
const failed = ref(false)
const log = ref(null)
async function scrollToBottom() {
  await nextTick()
  if (log.value) log.value.scrollTop = log.value.scrollHeight
}
function clearChat() {
  messages.value = []
  failed.value = false
  draft.value = ''
}
function contextMessages() {
  let context = messages.value.slice(-21).map(item => ({ role: item.role, content: item.content.slice(0, 4000) }))
  while (context.length > 1 && context.reduce((sum, item) => sum + item.content.length, 0) > 18000) context = context.slice(2)
  return context
}
async function requestReply() {
  if (sending.value) return
  sending.value = true
  failed.value = false
  scrollToBottom()
  try {
    const result = await chatWithAssistant(contextMessages())
    messages.value.push({ role: 'assistant', content: result.reply })
  } catch {
    // 请求层展示具体错误，保留问题供重试。
    failed.value = true
  } finally {
    sending.value = false
    scrollToBottom()
  }
}
async function send() {
  if (sending.value || failed.value || !draft.value.trim()) return
  if (!sessionStorage.getItem('blog_token')) { ElMessage.warning('请先登录后再聊天'); return }
  messages.value.push({ role: 'user', content: draft.value.trim() })
  draft.value = ''
  await requestReply()
}
</script>

<style scoped>
.chat-panel{padding:24px;background:#fffaf5;border:1px solid #efe0d3;border-radius:22px}
.chat-heading{display:flex;align-items:center;justify-content:space-between;gap:16px}.chat-heading h2{margin:0;font-size:22px}.chat-heading p,.chat-send span{font-size:13px;color:#8b7667}
.chat-log{height:420px;overflow-y:auto;padding:20px 4px;overscroll-behavior:contain}.chat-empty{padding:60px 20px;text-align:center;color:#8b7667}
.chat-message{max-width:88%;margin:0 0 18px;padding:14px 18px;border:1px solid #e9dfd5;border-radius:14px;background:white}.chat-message.user{margin-left:auto;background:#f4e4d4}.chat-message strong{font-size:12px;color:#97613d}.chat-message div{margin-top:8px;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.8;font-size:15px}.chat-error{color:#a14430}
.chat-compose{border-top:1px solid #eaded2;padding-top:18px}.chat-send{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:12px}
@media(max-width:600px){.chat-panel{padding:16px}.chat-message{max-width:95%}.chat-log{height:360px}.chat-heading h2{font-size:20px}}
</style>
