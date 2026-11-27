// 已移除外部文章来源配置。保留兼容导出，避免旧页面引用导致构建失败。
export function getYuqueRuntimeInfo() {
  return { mode: 'disabled', label: '外部文章来源抓取已关闭，请直接粘贴正文。' }
}

export async function fetchYuqueDocByUrl() {
  throw new Error('外部文章来源抓取已关闭，请直接粘贴正文。')
}
