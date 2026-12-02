import { reactive } from 'vue'
import request from '@/utils/request'
export const site = reactive({ githubUrl: 'https://github.com/yuanyuanyang123/Blog', otherProjectLabel: '其他项目', otherProjectUrl: 'http://yuanyuan.sandbox.youyue.info', siteName: '缘缘小屋', subtitle: '个人作品与技术博客', heroTitle: '把想法做成真实可用的产品', introduction: '你好，我是缘缘。专注 Vue 生态、医疗信息化与 AI 应用开发。', education: '桂林电子科技大学 · 网络工程（软件方向） · 全日制本科', strengths: '具有医疗信息化与 AI 应用项目经验，注重组件复用、性能优化和协作。' })
export async function loadSite() { const data = await request.get('/site'); for (const key of Object.keys(site)) { if (Object.hasOwn(data, key)) site[key] = data[key] } }

