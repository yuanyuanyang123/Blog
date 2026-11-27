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
          v-for="item in appStore.navItems"
          :key="item.path"
          :to="item.path"
          class="nav-menu-link"
          :class="{ 'is-active': route.path === item.path }"
        >
          <SiteIcon :name="item.icon" :size="16" class="nav-link-icon" />
          <span>{{ item.label }}</span>
        </router-link>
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

    <router-link
      to="/ai-assistant"
      class="ai-float-entry"
      :class="{ 'is-active': isAiRoute }"
      aria-label="打开 AI 助手"
    >
      <span class="ai-float-ball">
        <span class="ai-float-orbit"></span>
        <span class="ai-float-core">AI</span>
      </span>
      <span class="ai-float-label">
        <strong>AI 助手</strong>
        <em>{{ isAiRoute ? '当前正在使用' : '右下角快速唤起' }}</em>
      </span>
    </router-link>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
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
const isAiRoute = computed(() => route.path === '/ai-assistant')
</script>
