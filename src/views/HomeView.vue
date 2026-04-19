<template>
  <section class="blog-home">
    <section class="hero-banner">
      <div class="hero-copy">
        <p class="hero-tag">中文博客</p>
        <h1>记录技术、生活和那些值得回看的普通日子。</h1>
        <p class="hero-description">
          这里放着最近写下的文章、零散的灵感和一些慢慢整理出来的经验，希望它读起来轻松，也足够真诚。
        </p>

        <div class="hero-actions">
          <el-button type="primary" :loading="loading" @click="postStore.fetchPosts">
            刷新文章
          </el-button>
          <el-button plain @click="router.push('/about')">
            了解博主
          </el-button>
        </div>
      </div>

      <div class="hero-highlight">
        <span class="hero-highlight-tag">{{ featuredPost.tag }}</span>
        <h2>{{ featuredPost.title }}</h2>
        <p>{{ featuredPost.description }}</p>
        <el-alert
          :title="heroQuote"
          type="success"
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
                <h2>最新文章</h2>
                <p class="section-subtitle">共 {{ articleCount }} 篇内容，持续更新中</p>
              </div>
              <span v-if="lastLoadedAt">更新于：{{ lastLoadedAt }}</span>
            </div>
          </template>

          <el-skeleton v-if="loading" :rows="6" animated />

          <div v-else class="article-list">
            <el-empty v-if="!posts.length" description="暂时还没有文章，点击上方按钮加载示例内容。" />

            <template v-else>
              <article
                v-for="post in posts"
                :key="post.id"
                class="article-item"
              >
                <div class="article-meta">
                  <el-tag size="small" effect="plain" type="primary">
                    {{ post.category }}
                  </el-tag>
                  <span>{{ post.date }}</span>
                  <span>{{ post.readTime }}</span>
                  <span>{{ post.views }} 阅读</span>
                </div>

                <h3>{{ post.title }}</h3>
                <p>{{ post.summary }}</p>

                <div class="article-footer">
                  <div class="article-tags">
                    <span
                      v-for="tag in post.tags"
                      :key="tag"
                      class="tag-chip"
                    >
                      # {{ tag }}
                    </span>
                  </div>
                  <el-button text type="primary">阅读全文</el-button>
                </div>
              </article>
            </template>
          </div>
        </el-card>
      </div>

      <aside class="side-column">
        <el-card class="sidebar-card profile-card" shadow="never">
          <template #header>
            <div class="card-header">
              <h2>个人简介</h2>
            </div>
          </template>

          <div class="profile-top">
            <div class="avatar-circle">袁</div>
            <div>
              <h3>{{ profile.name }}</h3>
              <p>{{ profile.role }}</p>
            </div>
          </div>

          <p class="profile-intro">{{ profile.intro }}</p>

          <div class="profile-meta">
            <span>常驻：{{ profile.city }}</span>
            <span>邮箱：{{ profile.email }}</span>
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
              <h2>分类</h2>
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
              <h2>归档</h2>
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

        <el-card class="sidebar-card notice-card" shadow="never">
          <template #header>
            <div class="card-header">
              <h2>站点公告</h2>
            </div>
          </template>

          <ul class="notice-list">
            <li v-for="notice in notices" :key="notice">
              {{ notice }}
            </li>
          </ul>
        </el-card>
      </aside>
    </section>
  </section>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { usePostStore } from '@/stores/post'

const router = useRouter()
const postStore = usePostStore()

const {
  heroQuote,
  featuredPost,
  posts,
  categories,
  archives,
  notices,
  profile,
  loading,
  lastLoadedAt
} = storeToRefs(postStore)

const articleCount = computed(() => postStore.articleCount)
const totalViews = computed(() => postStore.totalViews)

onMounted(() => {
  if (!posts.value.length) {
    postStore.fetchPosts()
  }
})
</script>
