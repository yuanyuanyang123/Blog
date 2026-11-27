import { reactive } from 'vue'
import request from '@/utils/request'
export const site = reactive({ siteName: '缘缘小屋', subtitle: '个人作品、博客文章与 AI 助手展示站', heroTitle: '把想法做成真实可用的产品', introduction: '你好，我是缘缘。专注 Vue 生态、医疗信息化与 AI 应用开发。', availability: '正在寻找前端开发机会', education: '桂林电子科技大学 · 网络工程（软件方向） · 全日制本科', direction: '前端开发工程师、Web 开发工程师', strengths: '具有医疗信息化与 AI 应用项目经验，注重组件复用、性能优化和协作。' })
export async function loadSite() { Object.assign(site, await request.get('/site')) }
