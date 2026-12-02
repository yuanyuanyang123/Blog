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
.admin-shell{min-height:100vh;display:flex;background:#f5ece2;color:#50382a;--el-color-primary:#976346;--el-color-primary-light-3:#b69078;--el-color-primary-light-5:#cbb09d;--el-color-primary-light-7:#e0d0c5;--el-color-primary-light-8:#eadecF;--el-color-primary-light-9:#f5ece4;--el-color-primary-dark-2:#795038}.admin-sidebar{width:260px;flex-shrink:0;background:#fff;border-right:1px solid #e8d7c6;padding:28px 20px;position:sticky;top:0;height:100vh;overflow:auto;box-sizing:border-box}.admin-sidebar h1{font-size:23px;margin:10px 0 30px}.admin-kicker{color:#976346;letter-spacing:4px;font-size:13px}.admin-user{background:#f2e3d3;border:1px solid #e4cdb7;border-radius:20px;padding:22px;margin-bottom:28px}.admin-user span{display:block;color:#90735e;font-size:13px}.admin-user strong{display:block;margin-top:12px;font-size:20px}.admin-sidebar nav{display:grid;gap:10px}.admin-sidebar nav a{display:flex;align-items:center;gap:12px;padding:15px;border:1px solid transparent;border-radius:14px}.admin-sidebar nav a.selected{background:#ead2ba;border-color:#c69c7b;color:#734a32}.admin-exits{display:grid;gap:12px;margin-top:35px}.admin-exits a,.admin-exits button{font:inherit;text-align:center;background:white;border:1px solid #e4cdb7;border-radius:20px;padding:10px;cursor:pointer}.admin-workspace{flex:1;min-width:0}.workspace-header{padding:26px 32px;background:#fff;display:flex;justify-content:space-between;border-bottom:1px solid #e8d7c6}.workspace-header a{color:#8a573b}.workspace-body{padding:28px;max-width:1500px;margin:auto}@media(max-width:800px){.admin-shell{display:block}.admin-sidebar{position:static;width:100%;height:auto;padding:16px}.admin-sidebar h1{margin:6px 0 16px}.admin-user{display:none}.admin-sidebar nav{display:flex;overflow-x:auto}.admin-sidebar nav a{white-space:nowrap;padding:10px}.admin-exits{display:flex;margin-top:14px}.workspace-body{padding:16px}.workspace-header{padding:18px}}
.admin-sidebar nav a:hover{background:#f4e7d9;color:#734a32}.admin-sidebar nav a.selected:hover{background:#ead2ba}.admin-exits button{color:inherit}.admin-exits a:hover,.admin-exits button:hover{background:#f4e7d9}.admin-sidebar nav a:focus-visible,.admin-exits a:focus-visible,.admin-exits button:focus-visible,.workspace-header a:focus-visible{outline:2px solid #976346;outline-offset:3px}
</style>
