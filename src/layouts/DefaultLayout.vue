<template>
  <div class="app-shell">
    <header class="shell-header">
      <router-link to="/" class="brand-block brand-link">
        <span class="brand-badge">YY</span>
        <div>
          <p class="brand-title">{{ appStore.siteName }}</p>
          <p class="brand-subtitle">个人作品、博客文章与 AI 助手展示站</p>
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
          to="/admin"
          class="nav-menu-link"
          :class="{ 'is-active': route.path === '/admin' }"
        >
          <SiteIcon name="project" :size="16" class="nav-link-icon" />
          <span>内容管理</span>
        </router-link>
      </nav>
    </header>

    <main class="shell-main">
      <router-view />
    </main>

    <footer class="shell-footer">
      <span>{{ appStore.siteName }}</span>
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
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import SiteIcon from '@/components/SiteIcon.vue'
import { useAppStore } from '@/stores/app'

const route = useRoute()
const appStore = useAppStore()
const isAiRoute = computed(() => route.path === '/ai-assistant')
</script>
