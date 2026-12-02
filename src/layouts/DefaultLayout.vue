<template>
  <div class="app-shell">
    <header class="shell-header">
      <router-link to="/" class="brand-block brand-link">
        <span class="brand-badge">YY</span>
        <div>
          <p class="brand-title">{{ site.siteName }}</p>
          <p class="brand-subtitle">{{ site.subtitle }}</p>
        </div>
      </router-link>

      <nav class="nav-menu" aria-label="主导航">
        <router-link
          v-for="item in appStore.navItems.filter(item => item.path !== '/ai-assistant')"
          :key="item.path"
          :to="item.path"
          class="nav-menu-link"
          :class="{ 'is-active': route.path === item.path }"
        >
          <SiteIcon :name="item.icon" :size="16" class="nav-link-icon" />
          <span>{{ item.label }}</span>
        </router-link>
        <button type="button" class="nav-menu-link" :class="{ 'is-active': assistantOpen }" @click="assistantOpen = true" aria-haspopup="dialog">
          <SiteIcon name="ai" :size="16" /><span>AI助手</span>
        </button>
        <router-link
          v-if="auth.user?.role === 'admin'"
          to="/admin"
          class="nav-menu-link"
          :class="{ 'is-active': route.path === '/admin' }"
        >
          <SiteIcon name="project" :size="16" class="nav-link-icon" />
          <span>进入后台</span>
        </router-link>
        <router-link v-if="!auth.user" to="/login" class="nav-menu-link">登录 / 注册</router-link>
        <button v-else class="nav-menu-link" @click="logout">退出登录（{{ auth.user.username }}）</button>
      </nav>
    </header>

    <main class="shell-main">
      <router-view />
    </main>

    <footer class="shell-footer">
      <span>{{ site.siteName }}</span>
      <span>GitHub 项目：<a href="https://github.com/yuanyuanyang123/Blog.git" target="_blank" rel="noreferrer">github.com/yuanyuanyang123/Blog.git</a></span>
    </footer>

    <button
      type="button"
      @click="assistantOpen = !assistantOpen"
      :aria-expanded="assistantOpen"
      aria-haspopup="dialog"
      class="ai-float-entry"
      :class="{ 'is-active': assistantOpen }"
      aria-label="打开 AI 助手"
    >
      <span class="ai-float-ball">
        <span class="ai-float-orbit"></span>
        <span class="ai-float-core">AI</span>
      </span>
      <span class="ai-float-label">
        <strong>AI 助手</strong>
        <em>{{ assistantOpen ? '点击收起窗口' : '点击开始聊天' }}</em>
      </span>
    </button>
    <el-dialog v-model="assistantOpen" title="AI 助手" class="assistant-floating-dialog" modal-class="assistant-floating-overlay" :modal="false" :lock-scroll="false" :close-on-click-modal="false" :append-to-body="true">
      <AiChatPanel />
      <router-link class="assistant-full-link" to="/ai-assistant" @click="assistantOpen = false">打开完整助手 · 文章总结 ↗</router-link>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AiChatPanel from '@/components/AiChatPanel.vue'
import { auth, refreshUser, signOut } from '@/stores/auth'
import { useRoute, useRouter } from 'vue-router'
import SiteIcon from '@/components/SiteIcon.vue'
import { site, loadSite } from '@/stores/site'
import { useAppStore } from '@/stores/app'

const router = useRouter()
onMounted(() => { refreshUser().catch(() => {}); loadSite().catch(() => {}) })
async function logout() {
  try { await signOut(); await router.replace('/blog') } catch { /* 错误由拦截器显示。 */ }
}
const route = useRoute()
const appStore = useAppStore()
const assistantOpen = ref(false)
</script>

<style>
.assistant-floating-overlay,.assistant-floating-overlay .el-overlay-dialog{pointer-events:none}.assistant-floating-overlay .el-dialog{pointer-events:auto}
.el-dialog.assistant-floating-dialog{position:fixed;right:24px;bottom:112px;margin:0;width:min(440px,calc(100vw - 32px));max-height:calc(100dvh - 140px);overflow:auto;border:1px solid #e3cbb5;border-radius:24px;background:#fff8ef;box-shadow:0 24px 70px #60412d38;padding:20px}
.assistant-floating-dialog .el-dialog__header{margin:0;padding-bottom:14px}
.assistant-floating-dialog .el-dialog__title{color:#62432f;font-weight:700}
.assistant-floating-dialog .chat-panel{padding:0;border:0;background:transparent}
.assistant-floating-dialog .chat-heading h2{font-size:17px}
.assistant-floating-dialog .chat-heading p{font-size:11px}
.assistant-floating-dialog .chat-log{height:clamp(120px,32dvh,320px);padding:12px 0}
.assistant-floating-dialog .chat-empty{padding:24px 14px;line-height:1.8}
.assistant-floating-dialog .chat-message{padding:10px 12px}
.assistant-floating-dialog .chat-message div{font-size:14px}
.assistant-floating-dialog .chat-compose{padding-top:12px}
.assistant-full-link{display:block;text-align:center;font-size:12px;color:#895637;margin-top:14px}
.ai-float-entry{font-family:inherit;text-align:left;cursor:pointer}
@media(max-width:600px){.el-dialog.assistant-floating-dialog{right:12px;bottom:96px;width:calc(100vw - 24px);max-height:calc(100dvh - 112px);padding:16px}}
</style>
