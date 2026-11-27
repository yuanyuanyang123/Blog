import axios from 'axios'
import { ElMessage } from 'element-plus'

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  timeout: 10000
})

request.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('blog_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

request.interceptors.response.use(
  (response) => response.data?.data ?? response.data,
  (error) => {
    if (error.response?.status === 401) sessionStorage.removeItem('blog_token')
    const detail = error.response?.data?.detail
    ElMessage.error(error.response?.data?.message || (typeof detail === 'string' ? detail : '请求失败，请检查输入或稍后重试'))
    return Promise.reject(error)
  }
)

export default request
