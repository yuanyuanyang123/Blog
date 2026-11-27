<template>
  <div class="admin-shell">
    <aside class="admin-sidebar">
      <p class="admin-kicker">后台控制台</p><h1>内容管理工作台</h1>
      <div class="admin-user"><span>当前管理员</span><strong>{{ auth.user?.username }}</strong></div>
      <nav aria-label="后台导航"><router-link v-for="item in items" :key="item.path" :to="item.path" active-class="selected"><SiteIcon :name="item.icon" />{{ item.label }}</router-link></nav>
      <div class="admin-exits"><router-link to="/">返回站点 ↗</router-link><button @click="logout">退出登录</button></div>
    </aside>
    <main class="admin-workspace"><header class="workspace-header"><span>工作区 / {{ route.meta.title }}</span><router-link to="/">查看前台</router-link></header><div class="workspace-body"><router-view :key="route.path" /></div></main>
  </div>
</template>
<script setup>
import { useRoute, useRouter } from 'vue-router'
import { auth, signOut } from '@/stores/auth'
import SiteIcon from '@/components/SiteIcon.vue'
const route = useRoute(), router = useRouter()
const items = [
  { path: '/admin/dashboard', label: '数据看板', icon: 'chart' },
  { path: '/admin/posts', label: '文章管理', icon: 'blog' },
  { path: '/admin/projects', label: '项目管理', icon: 'project' },
  { path: '/admin/skills', label: '技能管理', icon: 'skills' },
  { path: '/admin/site', label: '介绍与站点设置', icon: 'user' },
  { path: '/admin/account', label: '账号设置', icon: 'system' }
]
async function logout() { await signOut(); await router.replace('/login') }
</script>
<style scoped>
.admin-shell{min-height:100vh;display:flex;background:#f2f7fa;color:#182c3b;--el-color-primary:#0799b6}.admin-sidebar{width:260px;flex-shrink:0;background:#fff;border-right:1px solid #e0e8ee;padding:28px 20px;position:sticky;top:0;height:100vh;overflow:auto;box-sizing:border-box}.admin-sidebar h1{font-size:23px;margin:10px 0 30px}.admin-kicker{color:#0799b6;letter-spacing:4px;font-size:13px}.admin-user{background:#eef4f8;border:1px solid #dde6ee;border-radius:20px;padding:22px;margin-bottom:28px}.admin-user span{display:block;color:#728798;font-size:13px}.admin-user strong{display:block;margin-top:12px;font-size:20px}.admin-sidebar nav{display:grid;gap:10px}.admin-sidebar nav a{display:flex;align-items:center;gap:12px;padding:15px;border:1px solid transparent;border-radius:14px}.admin-sidebar nav a.selected{background:#e2f8fc;border-color:#a4e7f2;color:#087d94}.admin-exits{display:grid;gap:12px;margin-top:35px}.admin-exits a,.admin-exits button{font:inherit;text-align:center;background:white;border:1px solid #dbe4ed;border-radius:20px;padding:10px;cursor:pointer}.admin-workspace{flex:1;min-width:0}.workspace-header{padding:26px 32px;background:#fff;display:flex;justify-content:space-between;border-bottom:1px solid #e0e8ee}.workspace-header a{color:#078fa9}.workspace-body{padding:28px;max-width:1500px;margin:auto}@media(max-width:800px){.admin-shell{display:block}.admin-sidebar{position:static;width:100%;height:auto;padding:16px}.admin-sidebar h1{margin:6px 0 16px}.admin-user{display:none}.admin-sidebar nav{display:flex;overflow-x:auto}.admin-sidebar nav a{white-space:nowrap;padding:10px}.admin-exits{display:flex;margin-top:14px}.workspace-body{padding:16px}.workspace-header{padding:18px}}
</style>
