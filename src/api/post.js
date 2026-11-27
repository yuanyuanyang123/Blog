import request from '@/utils/request'

export function getPostList(page = 0, size = 6) {
  return request({
    url: '/posts',
    method: 'get',
    params: {
      page,
      size
    }
  })
}
