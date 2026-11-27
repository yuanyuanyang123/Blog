<template>
  <section class="about-page">
    <el-card shadow="never" class="about-card">
      <template #header>
        <div class="card-header">
          <div>
            <h1 class="title-with-icon">
              <span class="title-icon-badge">
                <SiteIcon name="skills" :size="20" />
              </span>
              <span>专业技能</span>
            </h1>
            <p class="section-subtitle">前端基础、框架能力与工程化实践</p>
          </div>
          <el-tag class="soft-tag">Skills</el-tag>
        </div>
      </template>

      <div class="about-grid">
        <div class="about-item">
          <div class="item-heading">
            <span class="item-icon-badge"><SiteIcon name="layers" :size="18" /></span>
            <h3>前端基础</h3>
          </div>
          <p>具备扎实的 HTML5、CSS3、JavaScript 基本功，能够准确还原设计稿，实现响应式布局与动态交互。</p>
        </div>
        <div class="about-item">
          <div class="item-heading">
            <span class="item-icon-badge"><SiteIcon name="spark" :size="18" /></span>
            <h3>框架生态</h3>
          </div>
          <p>掌握 Vue 3、Vite、Pinia、Vue Router，熟悉 Element Plus、Vant 等常用组件库的页面搭建与状态管理。</p>
        </div>
        <div class="about-item">
          <div class="item-heading">
            <span class="item-icon-badge"><SiteIcon name="api" :size="18" /></span>
            <h3>工程化能力</h3>
          </div>
          <p>熟悉 Axios、RESTful API、Git、Webpack、Vite 等工程工具，能够完成接口联调、模块拆分与构建发布。</p>
        </div>
        <div class="about-item">
          <div class="item-heading">
            <span class="item-icon-badge"><SiteIcon name="project" :size="18" /></span>
            <h3>后端理解</h3>
          </div>
          <p>了解 MySQL、Python、FastAPI 与 Linux 基础，能够与后端顺畅协作，理解部署与接口设计流程。</p>
        </div>
      </div>
    </el-card>
  </section>
</template>

<script setup>
import SiteIcon from '@/components/SiteIcon.vue'
</script>



