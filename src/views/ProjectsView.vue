<template>
  <section class="about-page">
    <el-card shadow="never" class="about-card">
      <template #header>
        <div class="card-header">
          <div>
            <h1 class="title-with-icon">
              <span class="title-icon-badge">
                <SiteIcon name="project" :size="20" />
              </span>
              <span>项目经历</span>
            </h1>
            <p class="section-subtitle">选取几个代表性的项目方向进行展示</p>
          </div>
          <el-tag class="soft-tag">Projects</el-tag>
        </div>
      </template>

      <div class="article-list">
        <article
          v-for="project in projects"
          :key="project.name"
          class="article-item"
        >
          <div class="article-meta">
            <span class="meta-chip">
              <SiteIcon name="layers" :size="14" />
              <span>{{ project.type }}</span>
            </span>
            <span class="meta-chip">
              <SiteIcon name="skills" :size="14" />
              <span>{{ project.stack }}</span>
            </span>
            <span class="meta-chip">
              <SiteIcon name="compass" :size="14" />
              <span>{{ project.period }}</span>
            </span>
          </div>

          <h3 class="title-with-inline-icon">
            <SiteIcon name="project" :size="18" />
            <span>{{ project.name }}</span>
          </h3>
          <p>{{ project.description }}</p>

          <div class="article-footer project-links">
            <a
              :href="project.projectUrl"
              target="_blank"
              rel="noreferrer"
              class="article-link-button action-with-icon"
            >
              <SiteIcon name="link" :size="16" class="button-icon" />
              <span>查看项目链接</span>
            </a>
            <a
              :href="project.introUrl"
              target="_blank"
              rel="noreferrer"
              class="project-intro-link action-with-icon"
            >
              <SiteIcon name="read" :size="16" class="button-icon" />
              <span>查看项目介绍</span>
            </a>
          </div>
        </article>
      </div>
    </el-card>
  </section>
</template>

<script setup>
import SiteIcon from '@/components/SiteIcon.vue'

const projects = [
  {
    name: '传统与非遗文化平台',
    type: '前台系统',
    stack: 'Vue3 + Vant UI + Pinia + 数据接口对接',
    period: '2025.08 - 2025.12',
    description: '移动端传统文化展示平台，集成检索、每日推荐、收藏及图片懒加载等功能。',
    projectUrl: 'http://yuanyuan.sandbox.youyue.info',
    introUrl: 'https://yuan3135192405.article-source.com/org-wiki-yuan3135192405-rfp6nk/tx0oic/nhtoi8ok4ngpqzig'
  },
  {
    name: '中医养生云平台',
    type: '前后端结合',
    stack: 'Vue3 + Element Plus + ECharts + 富文本编辑器',
    period: '2025.01 - 2025.03',
    description: 'FastAPI + Vue 实现的养生社区，包含论坛发帖、支付能力及数据可视化看板。',
    projectUrl: 'https://www.article-source.com/yuanyuan/project/personal-site',
    introUrl: 'https://www.article-source.com/yuanyuan/project/personal-site'
  },
  {
    name: '数学教育互动平台',
    type: '数据可视化',
    stack: 'Vue3 + TypeScript + Pinia + Ant Design Vue',
    period: '2024.12 - 2025.06',
    description: '面向数学教育的可视化题库编辑系统，支持题型创建、编辑、判题及多版本数据兼容。',
    projectUrl: 'https://elf-study-companion.huohua.com/download',
    introUrl: 'https://yuan3135192405.article-source.com/org-wiki-yuan3135192405-rfp6nk/tx0oic/rkg4azq0sga5x65d'
  }
]
</script>


