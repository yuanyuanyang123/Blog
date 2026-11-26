import request from '@/utils/request'

export function getPostList() {
  return request({
    url: '/posts',
    method: 'get',
    params: {
      page: 0,
      size: 20
    }
  })
}
