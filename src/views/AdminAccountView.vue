<template>
  <el-card class="account-card" shadow="never"><h1>账号设置</h1><p>修改当前管理员用户名或密码。保存后所有登录会话将失效，请重新登录。</p>
    <el-form label-position="top" @submit.prevent="save">
      <el-form-item label="管理员用户名"><el-input v-model="form.username" maxlength="32" autocomplete="username" /></el-form-item>
      <el-form-item label="当前密码（必填）"><el-input v-model="form.current_password" type="password" show-password autocomplete="current-password" /></el-form-item>
      <el-form-item label="新密码（留空表示不修改）"><el-input v-model="form.new_password" type="password" show-password autocomplete="new-password" /></el-form-item>
      <el-form-item label="确认新密码"><el-input v-model="confirm" type="password" show-password autocomplete="new-password" /></el-form-item>
      <el-button native-type="submit" type="primary" :loading="busy">保存账号设置</el-button>
    </el-form>
  </el-card>
</template>
<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import request from '@/utils/request'
import { auth } from '@/stores/auth'
const router = useRouter(), busy = ref(false), confirm = ref('')
const form = reactive({ username: auth.user?.username || '', current_password: '', new_password: '' })
async function save() {
  if (busy.value) return
  if (!/^[a-zA-Z0-9_]{3,32}$/.test(form.username)) return ElMessage.error('用户名须为 3～32 位字母、数字或下划线')
  if (!form.current_password) return ElMessage.error('请输入当前密码')
  if (form.new_password && (form.new_password.length < 10 || form.new_password.length > 128)) return ElMessage.error('新密码须为 10～128 个字符')
  if (form.new_password !== confirm.value) return ElMessage.error('两次新密码不一致')
  busy.value = true
  try {
    await request.put('/auth/account', { ...form, new_password: form.new_password || null })
    sessionStorage.removeItem('blog_token'); auth.user = null
    ElMessage.success('账号已更新，请重新登录'); await router.replace('/login')
  } catch { /* 接口错误由统一提示处理。 */ }
  finally { busy.value = false }
}
</script>
<style scoped>.account-card{max-width:720px;border-radius:22px;padding:15px}.account-card p{line-height:1.8;color:#657d8f;margin-bottom:26px}</style>
