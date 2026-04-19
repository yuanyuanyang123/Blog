<template>
  <section class="assistant-layout">
    <section class="hero-banner">
      <div class="hero-copy">
        <p class="hero-tag">AI助手</p>
        <h1>接入 LongCat，帮你快速总结博客文章。</h1>
        <p class="hero-description">
          你可以直接选择站内博客文章作为素材，也可以手动粘贴正文内容。
          页面优先使用 LongCat 平台生成中文总结，未配置时会自动切换到本地演示模式。
        </p>
      </div>

      <div class="hero-highlight">
        <span class="hero-highlight-tag">运行状态</span>
        <h2>LongCat 总结能力已接入</h2>
        <p>{{ runtimeInfo.label }}</p>
        <el-alert
          :title="runtimeAlert"
          :type="runtimeInfo.mode === 'local' ? 'warning' : 'success'"
          :closable="false"
          show-icon
        />
      </div>
    </section>

    <section class="assistant-grid">
      <el-card shadow="never" class="content-card assistant-panel">
        <template #header>
          <div class="card-header">
            <div>
              <h2>输入文章内容</h2>
              <p class="section-subtitle">可以直接选择博客文章，也可以自己粘贴正文</p>
            </div>
          </div>
        </template>

        <div class="assistant-form">
          <div class="post-picker">
            <span class="picker-label">选择站内文章</span>
            <el-select
              v-model="selectedPostId"
              placeholder="请选择一篇博客文章"
              clearable
              @change="handleSelectPost"
            >
              <el-option
                v-for="post in posts"
                :key="post.id"
                :label="post.title"
                :value="post.id"
              />
            </el-select>
          </div>

          <el-input
            v-model="articleTitle"
            placeholder="请输入文章标题"
          />

          <el-select v-model="summaryStyle" placeholder="请选择总结风格">
            <el-option label="简洁版" value="concise" />
            <el-option label="深入版" value="deep" />
            <el-option label="分享版" value="share" />
          </el-select>

          <el-input
            v-model="articleContent"
            type="textarea"
            :rows="12"
            placeholder="请粘贴博客正文、摘要或笔记内容"
          />

          <div class="assistant-actions">
            <el-button type="primary" :loading="loading" @click="handleSummarize">
              开始 LongCat 总结
            </el-button>
            <el-button plain @click="handleReset">
              清空内容
            </el-button>
            <a
              v-if="sourceUrl"
              :href="sourceUrl"
              target="_blank"
              rel="noreferrer"
              class="project-intro-link"
            >
              查看原文
            </a>
          </div>

          <p class="config-hint">
            请在项目根目录配置：
            `VITE_LONGCAT_API_KEY`
            可选配置：
            `VITE_LONGCAT_BASE_URL`
            和
            `VITE_LONGCAT_MODEL`
            。默认基地址为 `https://api.longcat.chat/openai`，
            默认模型为 `LongCat-Flash-Chat`。
          </p>
        </div>
      </el-card>

      <el-card shadow="never" class="content-card assistant-panel">
        <template #header>
          <div class="card-header">
            <div>
              <h2>总结结果</h2>
              <p class="section-subtitle">输出会根据你选择的风格自动生成中文摘要</p>
            </div>
          </div>
        </template>

        <div class="summary-output">
          <el-empty
            v-if="!summaryResult"
            description="还没有生成结果，选择文章或粘贴内容后点击“开始 LongCat 总结”。"
          />

          <template v-else>
            <el-alert
              v-if="usedFallback"
              title="LongCat 当前不可用或尚未配置，已自动切换为本地演示总结。"
              type="warning"
              :closable="false"
              show-icon
            />

            <div class="summary-card">
              <pre>{{ summaryResult }}</pre>
            </div>
          </template>
        </div>
      </el-card>
    </section>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { ElMessage } from 'element-plus'
import { useRoute } from 'vue-router'
import { summarizeBlogArticle, getAiRuntimeInfo } from '@/api/ai'
import { usePostStore } from '@/stores/post'

const route = useRoute()
const postStore = usePostStore()

const { posts } = storeToRefs(postStore)

const selectedPostId = ref()
const articleTitle = ref('')
const articleContent = ref('')
const sourceUrl = ref('')
const summaryStyle = ref('concise')
const summaryResult = ref('')
const loading = ref(false)
const usedFallback = ref(false)

const runtimeInfo = getAiRuntimeInfo()
const runtimeAlert = computed(() => {
  if (runtimeInfo.mode === 'local') {
    return '你可以先体验页面流程，后续把 LongCat API Key 配进去即可切换到真实总结。'
  }

  return '当前页面会优先调用 LongCat 平台的 OpenAI 兼容接口来生成文章总结。'
})

function fillFromPost(post) {
  if (!post) {
    return
  }

  selectedPostId.value = post.id
  articleTitle.value = post.title
  articleContent.value = [
    `文章分类：${post.category}`,
    `文章摘要：${post.summary}`,
    `文章标签：${post.tags.join(' / ')}`
  ].join('\n')
  sourceUrl.value = post.yuqueUrl
}

function handleSelectPost(postId) {
  const post = posts.value.find((item) => item.id === postId)
  fillFromPost(post)
}

function handleReset() {
  selectedPostId.value = undefined
  articleTitle.value = ''
  articleContent.value = ''
  sourceUrl.value = ''
  summaryResult.value = ''
  usedFallback.value = false
}

async function handleSummarize() {
  if (!articleTitle.value.trim() || !articleContent.value.trim()) {
    ElMessage.warning('请先填写文章标题和文章内容。')
    return
  }

  loading.value = true

  const result = await summarizeBlogArticle({
    title: articleTitle.value.trim(),
    content: articleContent.value.trim(),
    style: summaryStyle.value
  })

  summaryResult.value = result.summary
  usedFallback.value = result.fallback
  loading.value = false
}

onMounted(async () => {
  if (!posts.value.length) {
    await postStore.fetchPosts()
  }

  const queryPostId = Number(route.query.postId)
  if (queryPostId) {
    const matchedPost = posts.value.find((post) => post.id === queryPostId)
    fillFromPost(matchedPost)
  }
})
</script>
