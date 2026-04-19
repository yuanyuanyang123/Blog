import axios from 'axios'
import { ElMessage } from 'element-plus'

const request = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 8000
})

request.interceptors.response.use(
  (response) => response.data,
  (error) => {
    ElMessage.error('请求失败，已切换为本地演示数据。')
    return Promise.reject(error)
  }
)

export default request
