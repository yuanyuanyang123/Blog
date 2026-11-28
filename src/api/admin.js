import request from '@/utils/request'

export const listAdminPosts = () => request.get('/admin/posts')
export const createPost = (data) => request.post('/admin/posts', data)
export const updatePost = (id, data) => request.put(`/admin/posts/${id}`, data)
export const publishPost = (id) => request.post(`/admin/posts/${id}/publish`)
export const offlinePost = (id) => request.post(`/admin/posts/${id}/offline`)
export const deletePost = (id) => request.delete(`/admin/posts/${id}`)
export const listAdminProjects = () => request.get('/admin/projects')
export const createProject = (data) => request.post('/admin/projects', data)
export const updateProject = (id, data) => request.put(`/admin/projects/${id}`, data)
export const deleteProject = (id) => request.delete(`/admin/projects/${id}`)
export const listAdminSkills = () => request.get('/admin/skills')
export const createSkill = (data) => request.post('/admin/skills', data)
export const updateSkill = (id, data) => request.put(`/admin/skills/${id}`, data)
export const deleteSkill = (id) => request.delete(`/admin/skills/${id}`)

export const reorderProjects = (ids) => request.put('/admin/projects/order', { ids })
