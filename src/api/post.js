import request from '@/utils/request'

export function getPostList() {
  return request({
    url: '/posts',
    method: 'get',
    params: {
      _limit: 3
    }
  })
}
