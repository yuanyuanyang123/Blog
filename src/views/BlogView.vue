<template>
  <section class="blog-home">
    <section class="hero-banner">
      <div class="hero-copy">
        <p class="hero-tag">个人博客文章</p>
        <h1>记录技术、生活和那些值得回看的普通日子。</h1>
        <p class="hero-description">
          这里放着最近写下的文章、零散的灵感和慢慢整理出来的经验。
          你可以继续跳到语雀阅读全文，也可以直接交给 AI 助手做总结。
        </p>
      </div>

      <div class="hero-highlight">
        <span class="hero-highlight-tag">{{ featuredPost.tag }}</span>
        <h2>{{ featuredPost.title }}</h2>
        <p>{{ featuredPost.description }}</p>
        <el-alert
          :title="heroQuote"
          class="hero-quote-alert"
          type="info"
          :closable="false"
          show-icon
        />
      </div>
    </section>

    <section class="blog-layout">
      <div class="main-column">
        <el-card class="content-card article-card" shadow="never">
          <template #header>
            <div class="card-header">
              <div>
                <h2 class="title-with-icon">
                  <span class="title-icon-badge">
                    <SiteIcon name="blog" :size="20" />
                  </span>
                  <span>最新文章</span>
                </h2>
                <p class="section-subtitle">共 {{ articleCount }} 篇内容，当前匹配 {{ filteredCount }} 篇，已展示 {{ displayedCount }} 篇</p>
              </div>
              <div class="header-actions">
                <span v-if="lastLoadedAt">更新于：{{ lastLoadedAt }}</span>
                <el-button plain class="action-with-icon" :loading="loading" @click="postStore.fetchPosts">
                  <SiteIcon name="spark" :size="18" class="button-icon" />
                  <span>刷新文章</span>
                </el-button>
              </div>
            </div>
          </template>

          <el-skeleton v-if="loading" :rows="6" animated />

          <div v-else class="article-list">
            <div class="article-toolbar">
              <div class="article-search-box">
                <span class="article-search-icon">
                  <SiteIcon name="compass" :size="16" />
                </span>
                <el-input
                  v-model="searchKeyword"
                  clearable
                  placeholder="搜索标题、摘要、分类或标签"
                />
              </div>
              <p class="article-search-hint">输入关键词后会即时筛选文章列表</p>
            </div>

            <el-empty v-if="!posts.length" description="暂时还没有文章，点击刷新后再试。" />
            <el-empty
              v-else-if="!filteredPosts.length"
              description="没有找到匹配的文章，试试换个关键词。"
            />

            <template v-else-if="filteredPosts.length">
              <article
                v-for="post in visiblePosts"
                :key="post.renderId"
                class="article-item"
              >
                <div class="article-meta">
                  <el-tag size="small" effect="plain" type="primary">
                    {{ post.category }}
                  </el-tag>
                  <span class="meta-chip">
                    <SiteIcon name="compass" :size="16" />
                    <span>{{ post.date }}</span>
                  </span>
                  <span class="meta-chip">
                    <SiteIcon name="read" :size="16" />
                    <span>{{ post.readTime }}</span>
                  </span>
                  <span class="meta-chip">
                    <SiteIcon name="spark" :size="16" />
                    <span>{{ post.views }} 阅读</span>
                  </span>
                </div>

                <h3>
                  <a
                    :href="post.yuqueUrl"
                    target="_blank"
                    rel="noreferrer"
                    class="article-title-link title-with-inline-icon"
                  >
                    <SiteIcon name="blog" :size="20" />
                    <span>{{ post.title }}</span>
                  </a>
                </h3>
                <p>{{ post.summary }}</p>

                <div class="article-footer article-actions">
                  <div class="article-tags">
                    <span
                      v-for="tag in post.tags"
                      :key="tag"
                      class="tag-chip"
                    >
                      # {{ tag }}
                    </span>
                  </div>

                  <div class="article-action-buttons">
                    <a
                      :href="post.yuqueUrl"
                      target="_blank"
                      rel="noreferrer"
                      class="article-link-button action-with-icon"
                    >
                      <SiteIcon name="read" :size="18" class="button-icon" />
                      <span>去语雀阅读全文</span>
                    </a>
                    <el-button class="article-secondary-button action-with-icon" plain @click="goToAiAssistant(post)">
                      <SiteIcon name="ai" :size="18" class="button-icon" />
                      <span>AI 总结这篇文章</span>
                    </el-button>
                  </div>
                </div>
              </article>

              <div v-if="hasMorePosts" ref="loadMoreTrigger" class="article-load-more">
                <el-button plain class="action-with-icon" @click="loadMorePosts">
                  <SiteIcon name="spark" :size="16" class="button-icon" />
                  <span>加载更多文章</span>
                </el-button>
                <p class="article-load-more-text">继续下滑会自动加载下一批内容</p>
              </div>
            </template>
          </div>
        </el-card>
      </div>

      <aside class="side-column">
        <el-card class="sidebar-card profile-card" shadow="never">
          <template #header>
            <div class="card-header">
              <h2 class="title-with-inline-icon">
                <SiteIcon name="user" :size="18" />
                <span>个人简介</span>
              </h2>
            </div>
          </template>

          <div class="profile-top">
            <div class="avatar-circle">缘</div>
            <div>
              <h3>{{ profile.name }}</h3>
              <p>{{ profile.role }}</p>
            </div>
          </div>

          <p class="profile-intro">{{ profile.intro }}</p>

          <div class="profile-meta">
            <span>常驻：{{ profile.city }}</span>
            <span>邮箱：{{ profile.email }}</span>
            <span>擅长：{{ profile.star }}</span>
            <span>工作年限：{{ profile.year }}</span>
          </div>

          <div class="stats-grid">
            <div class="stat-box">
              <strong>{{ articleCount }}</strong>
              <span>文章</span>
            </div>
            <div class="stat-box">
              <strong>{{ totalViews }}</strong>
              <span>阅读</span>
            </div>
          </div>
        </el-card>

        <el-card class="sidebar-card" shadow="never">
          <template #header>
            <div class="card-header">
              <h2 class="title-with-inline-icon">
                <SiteIcon name="layers" :size="18" />
                <span>分类</span>
              </h2>
            </div>
          </template>

          <div class="side-list">
            <div
              v-for="item in categories"
              :key="item.name"
              class="side-list-item"
            >
              <span>{{ item.name }}</span>
              <em>{{ item.count }}</em>
            </div>
          </div>
        </el-card>

        <el-card class="sidebar-card" shadow="never">
          <template #header>
            <div class="card-header">
              <h2 class="title-with-inline-icon">
                <SiteIcon name="read" :size="18" />
                <span>归档</span>
              </h2>
            </div>
          </template>

          <div class="side-list">
            <div
              v-for="item in archives"
              :key="item.label"
              class="side-list-item"
            >
              <span>{{ item.label }}</span>
              <em>{{ item.count }}</em>
            </div>
          </div>
        </el-card>
      </aside>
    </section>
  </section>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import SiteIcon from '@/components/SiteIcon.vue'
import { usePostStore } from '@/stores/post'

const PAGE_SIZE = 6

const router = useRouter()
const postStore = usePostStore()

const {
  heroQuote,
  featuredPost,
  posts,
  categories,
  archives,
  profile,
  loading,
  lastLoadedAt
} = storeToRefs(postStore)

const visibleCount = ref(PAGE_SIZE)
const loadMoreTrigger = ref(null)
const searchKeyword = ref('')

let loadMoreObserver

const articleCount = computed(() => postStore.articleCount)
const totalViews = computed(() => postStore.totalViews)
const normalizedKeyword = computed(() => searchKeyword.value.trim().toLowerCase())
const filteredPosts = computed(() => {
  if (!normalizedKeyword.value) {
    return posts.value
  }

  return posts.value.filter((post) => {
    const searchText = [
      post.title,
      post.summary,
      post.category,
      post.date,
      ...(post.tags || [])
    ]
      .join(' ')
      .toLowerCase()

    return searchText.includes(normalizedKeyword.value)
  })
})
const visiblePosts = computed(() => filteredPosts.value.slice(0, visibleCount.value))
const filteredCount = computed(() => filteredPosts.value.length)
const displayedCount = computed(() => visiblePosts.value.length)
const hasMorePosts = computed(() => visibleCount.value < filteredPosts.value.length)

function goToAiAssistant(post) {
  router.push({
    path: '/ai-assistant',
    query: {
      postId: String(post.id)
    }
  })
}

function loadMorePosts() {
  if (!hasMorePosts.value) {
    return
  }

  visibleCount.value = Math.min(visibleCount.value + PAGE_SIZE, posts.value.length)
}

function destroyObserver() {
  if (loadMoreObserver) {
    loadMoreObserver.disconnect()
    loadMoreObserver = undefined
  }
}

function setupObserver() {
  destroyObserver()

  if (!hasMorePosts.value || !loadMoreTrigger.value || typeof IntersectionObserver === 'undefined') {
    return
  }

  loadMoreObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) {
        loadMorePosts()
      }
    },
    {
      rootMargin: '220px 0px'
    }
  )

  loadMoreObserver.observe(loadMoreTrigger.value)
}

watch(
  () => posts.value.length,
  async () => {
    visibleCount.value = Math.min(PAGE_SIZE, filteredPosts.value.length)
    await nextTick()
    setupObserver()
  }
)

watch(
  normalizedKeyword,
  async () => {
    visibleCount.value = Math.min(PAGE_SIZE, filteredPosts.value.length)
    await nextTick()
    setupObserver()
  }
)

watch(
  hasMorePosts,
  async () => {
    await nextTick()
    setupObserver()
  }
)

onMounted(async () => {
  if (!posts.value.length) {
    await postStore.fetchPosts()
  } else {
    visibleCount.value = Math.min(PAGE_SIZE, filteredPosts.value.length)
  }

  await nextTick()
  setupObserver()
})

onBeforeUnmount(() => {
  destroyObserver()
})
</script>
