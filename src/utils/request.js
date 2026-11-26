import axios from 'axios'
import { ElMessage } from 'element-plus'

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  timeout: 10000
})

request.interceptors.response.use(
  (response) => response.data?.data ?? response.data,
  (error) => {
    ElMessage.error(error.response?.data?.message || '请求失败，请确认后端服务已启动')
    return Promise.reject(error)
  }
)

export default request
