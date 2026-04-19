<template>
  <div class="app-shell">
    <header class="shell-header">
      <div class="brand-block">
        <span class="brand-badge">YY</span>
        <div>
          <p class="brand-title">{{ appStore.siteName }}</p>
          <p class="brand-subtitle">个人作品、博客文章与 AI 助手展示站</p>
        </div>
      </div>

      <el-menu
        :default-active="route.path"
        mode="horizontal"
        router
        class="nav-menu"
      >
        <el-menu-item
          v-for="item in appStore.navItems"
          :key="item.path"
          :index="item.path"
        >
          {{ item.label }}
        </el-menu-item>
      </el-menu>
    </header>

    <main class="shell-main">
      <router-view />
    </main>

    <footer class="shell-footer">
      <span>{{ appStore.siteName }}</span>
      <span>导航分类：首页 / 个人简历 / 项目经历 / 专业技能 / 个人博客文章 / AI助手</span>
    </footer>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'

const route = useRoute()
const appStore = useAppStore()
</script>
