<template>
  <section class="auth-panel">
    <h1>{{ registering ? '注册账号' : '账号登录' }}</h1>
    <p>普通用户可浏览公开内容，内容管理仅对管理员开放。</p>
    <form @submit.prevent="submit">
      <label for="username">用户名</label>
      <input id="username" v-model="username" required pattern="[A-Za-z0-9_]{3,32}" autocomplete="username" placeholder="3～32位英文、数字或下划线" />
      <label for="password">密码</label>
      <input id="password" v-model="password" type="password" required minlength="10" maxlength="128" :autocomplete="registering ? 'new-password' : 'current-password'" placeholder="10～128个字符" />
      <template v-if="registering"><label for="confirm">确认密码</label><input id="confirm" v-model="confirm" type="password" required autocomplete="new-password" /></template>
      <button :disabled="busy" type="submit">{{ busy ? '正在处理…' : registering ? '注册' : '登录' }}</button>
      <button type="button" :disabled="busy" @click="registering = !registering; password = ''; confirm = ''">{{ registering ? '已有账号，去登录' : '没有账号，去注册' }}</button>
    </form>
  </section>
</template>
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import request from '@/utils/request'
import { auth } from '@/stores/auth'
const router = useRouter()
const username = ref(''), password = ref(''), confirm = ref('')
const registering = ref(false), busy = ref(false)
async function submit() {
  if (busy.value) return
  if (registering.value && password.value !== confirm.value) return ElMessage.error('两次密码不一致')
  busy.value = true
  try {
    const body = { username: username.value, password: password.value }
    if (registering.value) {
      await request.post('/auth/register', body)
      ElMessage.success('注册成功，请登录')
      registering.value = false; password.value = ''; confirm.value = ''
    } else {
      const result = await request.post('/auth/login', body)
      sessionStorage.setItem('blog_token', result.token)
      auth.user = result.user
      await router.replace(result.user.role === 'admin' ? '/admin' : '/blog')
    }
  } catch { /* 请求错误由统一拦截器展示。 */ }
  finally { busy.value = false }
}
</script>
<style scoped>
.auth-panel{max-width:460px;margin:40px auto;padding:30px;background:#fffaf5;border:1px solid #eadfd8;border-radius:20px}.auth-panel p{color:#776861;line-height:1.7}form{display:grid;gap:12px}input,button{padding:12px;border:1px solid #d6c4b8;border-radius:8px;font:inherit;min-width:0}button{background:#9d552e;color:white;cursor:pointer}button:disabled{opacity:.6;cursor:wait}
</style>

