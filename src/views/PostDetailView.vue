<template>
  <article class="post-detail" v-loading="loading">
    <el-button link type="primary" @click="router.push('/blog')">← 返回文章列表</el-button>
    <template v-if="post">
      <header>
        <el-tag>{{ post.category || '未分类' }}</el-tag>
        <h1>{{ post.title }}</h1>
        <div class="post-meta"><span>{{ formatDate(post.publishedAt) }}</span><span>{{ post.viewCount || 0 }} 阅读</span></div>
        <p>{{ post.summary }}</p>
      </header>
      <div class="tags"><el-tag v-for="tag in tags" :key="tag" type="info" effect="plain">{{ tag }}</el-tag></div>
      <section class="post-content">{{ post.contentMd || '作者暂未填写正文。' }}</section>
    </template>
    <el-empty v-else-if="!loading" description="文章不存在或尚未发布" />
  </article>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import request from '@/utils/request'
const route=useRoute(), router=useRouter(), post=ref(null), loading=ref(false)
const tags=computed(()=>post.value?.tags?.split(',').map(i=>i.trim()).filter(Boolean)||[])
const formatDate=(value)=>value?value.slice(0,10):''
onMounted(async()=>{loading.value=true;try{post.value=await request.get(`/posts/${route.params.slug}`);await request.post(`/posts/${route.params.slug}/view`)}finally{loading.value=false}})
</script>

<style scoped>
.post-detail{max-width:850px;margin:0 auto;padding:34px 22px 70px}.post-detail header{padding:34px 0 25px;border-bottom:1px solid #eadfd8}.post-detail h1{font-size:36px;line-height:1.25;margin:16px 0;color:#2f241f}.post-detail header p{font-size:17px;line-height:1.8;color:#6e5e56}.post-meta,.tags{display:flex;gap:16px;color:#907c72}.tags{margin:22px 0}.post-content{white-space:pre-wrap;line-height:1.9;font-size:16px;color:#3f3530;background:#fff;padding:30px;border:1px solid #eadfd8}@media(max-width:640px){.post-detail h1{font-size:28px}.post-content{padding:20px}}
</style>

