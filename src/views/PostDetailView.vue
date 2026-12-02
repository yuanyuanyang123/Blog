<template>
  <div class="reading-layout">
    <aside class="document-sidebar"><h2>文档列表</h2><form @submit.prevent="loadList(0)"><el-input v-model="keyword" placeholder="搜索文章" aria-label="搜索文章" clearable /><el-button native-type="submit">搜索</el-button></form><p v-if="listFailed">加载失败，点击搜索重试。</p><nav v-loading="listLoading"><router-link v-for="item in documents" :key="item.id" :title="item.title" :to="`/blog/${item.slug}`" :class="{ selected: item.slug === route.params.slug }"><strong>{{ item.title }}</strong><small>{{ item.category || '未分类' }} · {{ formatDate(item.publishedAt) }}</small></router-link><p v-if="!listLoading && !documents.length">暂无匹配文章</p></nav><div class="list-pages"><el-button :disabled="page === 0 || listLoading" @click="loadList(page - 1)">上一页</el-button><el-button :disabled="(page + 1) * 10 >= total || listLoading" @click="loadList(page + 1)">下一页</el-button></div></aside>
    <article class="post-detail" v-loading="loading">
      <router-link to="/blog">← 返回文章列表</router-link>
      <template v-if="post"><header><el-tag>{{ post.category || '未分类' }}</el-tag><h1>{{ post.title }}</h1><div class="post-meta"><span>{{ formatDate(post.publishedAt) }}</span><span>{{ post.viewCount || 0 }} 阅读</span></div><p>{{ post.summary }}</p></header><div class="tags"><el-tag v-for="tag in tags" :key="tag" type="info" effect="plain">{{ tag }}</el-tag></div><div ref="content"><MarkdownContent :source="post.contentMd || '作者暂未填写正文。'" /></div></template>
      <el-empty v-else-if="!loading" :description="failed ? '文章加载失败，请重试' : '文章不存在或尚未发布'" /><el-button v-if="failed" @click="loadPost(route.params.slug)">重新加载</el-button>
    </article>
    <aside class="toc-sidebar"><h2>文章目录</h2><nav aria-label="文章标题目录"><a v-for="heading in headings" :key="heading.id" :title="heading.title" :href="`#${heading.id}`" :class="{ selected: activeHeading === heading.id }" :style="{ paddingLeft: `${12 + (heading.level - 1) * 10}px` }" @click.prevent="goToHeading(heading.id)">{{ heading.title }}</a><p v-if="!headings.length">正文暂无标题</p></nav></aside>
  </div>
</template>
<script setup>
import { computed, ref, watch, nextTick, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import request from '@/utils/request'
import MarkdownContent from '@/components/MarkdownContent.vue'
import { renderMarkdown } from '@/utils/markdown'
const route = useRoute(), post = ref(null), loading = ref(false), failed = ref(false), content = ref(null)
const documents = ref([]), keyword = ref(''), page = ref(0), total = ref(0), listLoading = ref(false), listFailed = ref(false), activeHeading = ref('')
const tags = computed(() => post.value?.tags?.split(',').map(item => item.trim()).filter(Boolean) || [])
const headings = computed(() => renderMarkdown(post.value?.contentMd || '').headings)
const formatDate = value => value ? value.slice(0, 10) : ''
let observer, requestId = 0, listId = 0
async function loadList(target = 0) {
  const id = ++listId; listLoading.value = true; listFailed.value = false
  try { const result = await request.get('/posts', { params: { page: target, size: 10, keyword: keyword.value.trim() } }); if (id !== listId) return; documents.value = result.content; total.value = result.totalElements; page.value = target }
  catch { if (id === listId) listFailed.value = true }
  finally { if (id === listId) listLoading.value = false }
}
function goToHeading(id) {
  const heading = content.value?.querySelector(`#${id}`)
  heading?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
  activeHeading.value = id
}
async function loadPost(slug) {
  const id = ++requestId; observer?.disconnect(); post.value = null; loading.value = true; failed.value = false; activeHeading.value = ''
  try {
    const result = await request.get(`/posts/${encodeURIComponent(slug)}`)
    if (id !== requestId) return
    post.value = result; await nextTick()
    observer = new IntersectionObserver(entries => { const visible = entries.filter(entry => entry.isIntersecting); if (visible.length) activeHeading.value = visible[0].target.id }, { rootMargin: '0px 0px -65% 0px' })
    content.value?.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach(heading => observer.observe(heading))
    activeHeading.value = headings.value[0]?.id || ''
    request.post(`/posts/${encodeURIComponent(slug)}/view`).catch(() => {})
  } catch { if (id === requestId) failed.value = true }
  finally { if (id === requestId) loading.value = false }
}
watch(() => route.params.slug, slug => { if (slug) loadPost(slug) }, { immediate: true })
loadList()
onBeforeUnmount(() => { requestId++; listId++; observer?.disconnect() })
</script>
<style scoped>
.reading-layout{display:grid;grid-template-columns:230px minmax(0,1fr) 210px;gap:22px;align-items:start;padding:24px 0 60px}.post-detail,.document-sidebar,.toc-sidebar{background:#fffbf5;border:1px solid #e8d8c7;border-radius:22px;padding:24px;min-width:0}.post-detail{padding:32px;min-height:400px}.post-detail header{padding:24px 0;border-bottom:1px solid #eadfd8}.post-detail h1{font-size:32px;line-height:1.4;margin:16px 0;color:#382a21;overflow-wrap:anywhere}.post-detail header p{line-height:1.8;color:#806957}.post-meta,.tags{display:flex;flex-wrap:wrap;gap:12px;color:#907c72;font-size:13px}.tags{margin:20px 0}.document-sidebar,.toc-sidebar{position:sticky;top:20px;padding:18px}.document-sidebar h2,.toc-sidebar h2{font-size:16px;margin:0 0 18px}.document-sidebar form{display:flex;gap:6px;flex-wrap:wrap}.document-sidebar nav,.toc-sidebar nav{max-height:65vh;overflow:auto;margin-top:14px}.document-sidebar nav a{display:block;border:1px solid #e8d7c5;border-radius:12px;margin-bottom:10px;padding:12px}.document-sidebar strong{display:block;font-size:14px;line-height:1.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.document-sidebar small{display:block;margin-top:8px;color:#947a65;font-size:11px}.selected{background:#f0dfcd;color:#825137}.toc-sidebar a{display:block;border-radius:6px;font-size:13px;padding:8px 10px;line-height:1.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.list-pages{display:flex;justify-content:space-between;margin-top:12px}.list-pages .el-button{padding:8px;font-size:12px}@media(max-width:1200px){.reading-layout{grid-template-columns:minmax(0,1fr) 200px}.document-sidebar{position:static;grid-column:1/-1}.document-sidebar nav{display:flex;gap:10px;max-height:180px}.document-sidebar nav a{min-width:180px;max-width:240px}}@media(max-width:700px){.reading-layout{display:flex;flex-direction:column}.reading-layout>aside,.post-detail{width:100%;box-sizing:border-box}.toc-sidebar{order:1;position:static}.post-detail{order:2;padding:20px}.toc-sidebar nav{max-height:180px}.post-detail h1{font-size:26px}}
</style>
