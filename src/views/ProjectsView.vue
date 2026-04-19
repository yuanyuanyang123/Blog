<template>
  <section class="about-page">
    <el-card shadow="never" class="about-card">
      <template #header>
        <div class="card-header">
          <div>
            <h1>项目经历</h1>
            <p class="section-subtitle">选取几个代表性的项目方向进行展示</p>
          </div>
          <el-tag type="warning">Projects</el-tag>
        </div>
      </template>

      <div class="article-list">
        <article
          v-for="project in projects"
          :key="project.name"
          class="article-item"
        >
          <div class="article-meta">
            <span>{{ project.type }}</span>
            <span>{{ project.stack }}</span>
            <span>{{ project.period }}</span>
          </div>

          <h3>{{ project.name }}</h3>
          <p>{{ project.description }}</p>

          <div class="article-footer project-links">
            <a
              :href="project.projectUrl"
              target="_blank"
              rel="noreferrer"
              class="article-link-button"
            >
              查看项目链接
            </a>
            <a
              :href="project.introUrl"
              target="_blank"
              rel="noreferrer"
              class="project-intro-link"
            >
              查看项目介绍
            </a>
          </div>
        </article>
      </div>
    </el-card>
  </section>
</template>

<script setup>
const projects = [
  {
    name: '传统与非遗文化平台',
    type: '前台系统',
    stack: 'Vue3 + Vant UI + Pinia+天行数据API对接+图片懒加载（Vant内置）',
    period: '2025.08 - 2025.12',
    description: '移动端传统文化展示平台，集成诗词检索、每日推荐、收藏及图片懒加载功能。',
    projectUrl: 'http://yuanyuan.sandbox.youyue.info',
    introUrl: 'https://yuan3135192405.yuque.com/org-wiki-yuan3135192405-rfp6nk/tx0oic/nhtoi8ok4ngpqzig'
  },
  {
    name: '中医养生云平台（毕业设计）',
    type: '前后端结合',
    stack: 'Vue3 + Element Plus + ECharts + 支付宝沙箱支付  + WangEditor富文本编辑器 ',
    period: '2025.01 - 2025.03',
    description: 'SpringBoot+Vue实现的养生社区，含论坛发帖、支付功能及数据可视化看板。',
    projectUrl: '',
    introUrl: 'https://www.yuque.com/yuanyuan/project/personal-site'
  },
  {
    name: '数学教育互动平台',
    type: '数据可视化',
    stack: 'Vue3 + TypeScript + Pinia + Ant Design Vue +Base64/JSON数据转换+动态布局引擎（Mathigon二次开发）',
    period: '2024.12 - 2025.06',
    description: '面向数学教育的可视化题库编辑系统，支持题型创建、编辑、智能判题及多版本数据兼容。',
    projectUrl: 'https://elf-study-companion.huohua.com/download',
    introUrl: 'https://yuan3135192405.yuque.com/org-wiki-yuan3135192405-rfp6nk/tx0oic/rkg4azq0sga5x65d'
  }
]
</script>
