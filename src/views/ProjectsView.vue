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
    name: '管理平台重构项目',
    type: '企业后台系统',
    stack: 'Vue 3 / Element Plus',
    period: '2025.08 - 2025.12',
    description: '负责页面模块拆分、权限路由接入、公共组件沉淀和接口联调，提升迭代效率和页面一致性。',
    projectUrl: 'https://your-project-demo.example.com/admin-platform',
    introUrl: 'https://www.yuque.com/yuanyuan/project/admin-platform'
  },
  {
    name: '个人内容平台搭建',
    type: '内容展示站点',
    stack: 'Vite / Pinia / Vue Router',
    period: '2026.01 - 2026.03',
    description: '从零搭建博客与作品展示站，整理文章、项目、分类和归档信息，完成整体视觉风格统一。',
    projectUrl: 'https://your-project-demo.example.com/personal-site',
    introUrl: 'https://www.yuque.com/yuanyuan/project/personal-site'
  },
  {
    name: '业务看板可视化项目',
    type: '数据可视化',
    stack: '图表联动 / 组件封装',
    period: '2025.03 - 2025.06',
    description: '参与图表组件封装与筛选联动设计，让复杂业务数据的查看路径更直观、更高效。',
    projectUrl: 'https://your-project-demo.example.com/dashboard',
    introUrl: 'https://www.yuque.com/yuanyuan/project/dashboard'
  }
]
</script>
