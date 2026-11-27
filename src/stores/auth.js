import { reactive } from 'vue'
import request from '@/utils/request'

export const auth = reactive({ user: null })
export async function refreshUser() {
  if (!sessionStorage.getItem('blog_token')) { auth.user = null; return null }
  try { auth.user = await request.get('/auth/me'); return auth.user }
  catch (error) { auth.user = null; throw error }
}
export async function signOut() {
  await request.post('/auth/logout')
  sessionStorage.removeItem('blog_token')
  auth.user = null
}
