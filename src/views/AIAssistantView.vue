<template>
  <section class="assistant-layout">
    <section class="hero-banner">
      <div class="hero-copy">
        <p class="hero-tag">AI助手</p>
        <h1>默认支持手动粘贴正文，也支持手动粘贴正文后总结。</h1>
        <p class="hero-description">
          最推荐的用法仍然是直接粘贴博客正文、摘要或笔记内容，再交给 LongCat 总结。
          直接粘贴正文即可使用。
        </p>
      </div>

      <div class="hero-highlight">
        <span class="hero-highlight-tag title-with-inline-icon">
          <SiteIcon name="system" :size="14" />
          <span>运行状态</span>
        </span>
        <h2>LongCat 总结能力已接入</h2>
        <p>{{ runtimeInfo.label }}</p>
        <el-alert
          :title="runtimeAlert"
          class="hero-quote-alert"
          type="info"
          :closable="false"
          show-icon
        />
      </div>
    </section>

    <section class="assistant-grid">
      <div class="assistant-left-column">
        <el-card shadow="never" class="content-card assistant-panel assistant-merge-card">
          <template #header>
            <div class="card-header">
              <div>
                <h2 class="title-with-icon">
                  <span class="title-icon-badge">
                    <SiteIcon name="ai" :size="20" />
                  </span>
                  <span>AI 文章总结</span>
                </h2>
                <p class="section-subtitle">左侧输入正文并生成总结</p>
              </div>
            </div>
          </template>

          <div class="assistant-form">
            <div class="assistant-section">
              <h3 class="assistant-section-title title-with-inline-icon">
                <SiteIcon name="input" :size="16" />
                <span>AI 总结输入区</span>
              </h3>

              <div class="post-picker">
                <span class="picker-label">选择站内文章</span>
                <el-select
                  v-model="selectedPostId"
                  placeholder="可选：从站内文章中带入标题和摘要"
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
                placeholder="推荐直接粘贴博客正文、文章摘要、正文或笔记内容"
              />

              <div class="assistant-actions">
                <el-button type="primary" class="action-with-icon" :loading="loading" @click="handleSummarize">
                  <SiteIcon name="spark" :size="16" class="button-icon" />
                  <span>开始 LongCat 总结</span>
                </el-button>
                <el-button plain class="action-with-icon" @click="handleReset">
                  <SiteIcon name="result" :size="16" class="button-icon" />
                  <span>清空内容</span>
                </el-button>
                <a
                  v-if="sourceUrl"
                  :href="sourceUrl"
                  target="_blank"
                  rel="noreferrer"
                  class="project-intro-link action-with-icon"
                >
                  <SiteIcon name="read" :size="16" class="button-icon" />
                  <span>查看原文</span>
                </a>
              </div>
            </div>\n        </div>\n        </el-card>
      </div>

      <div class="assistant-right-column">
        <el-card shadow="never" class="content-card assistant-panel assistant-result-card">
          <template #header>
            <div class="card-header">
              <div>
                <h2 class="title-with-icon">
                  <span class="title-icon-badge">
                    <SiteIcon name="result" :size="20" />
                  </span>
                  <span>总结结果</span>
                </h2>
                <p class="section-subtitle">输出会根据你选择的风格自动生成中文摘要</p>
              </div>
            </div>
          </template>

          <div class="summary-output">
            <el-empty
              v-if="!summaryResult"
              description="先在左侧输入正文内容，或抓取正文，再点击“开始 LongCat 总结”即可。"
            />

            <template v-else>
              <el-alert
                v-if="usedFallback"
                title="LongCat 当前不可用或尚未配置，已自动切换为本地演示总结。"
                class="panel-note-alert"
                type="info"
                :closable="false"
                show-icon
              />

              <div class="summary-card">
                <pre>{{ summaryResult }}</pre>
              </div>
            </template>
          </div>
        </el-card>
      </div>
    </section>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { ElMessage } from 'element-plus'
import { useRoute } from 'vue-router'
import SiteIcon from '@/components/SiteIcon.vue'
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

  summaryResult.value = String(result.summary || "").replace(/\\\\n/g, "`n")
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





