<template>
  <section class="about-page">
    <el-card shadow="never" class="about-card">
      <template #header>
        <div class="card-header">
          <div>
            <h1>专业技能</h1>
            <p class="section-subtitle">前端基础、框架能力与工程化实践</p>
          </div>
          <el-tag type="danger">Skills</el-tag>
        </div>
      </template>

      <div class="about-grid">
        <div class="about-item">
          <h3>前端基础</h3>
          <p>熟悉 HTML、CSS、JavaScript、TypeScript，理解组件化开发与常见页面布局方案。</p>
        </div>
        <div class="about-item">
          <h3>框架生态</h3>
          <p>掌握 Vue 3、Vite、Pinia、Vue Router，能够独立完成项目搭建、页面开发和状态管理。</p>
        </div>
        <div class="about-item">
          <h3>工程化能力</h3>
          <p>了解接口封装、模块拆分、环境配置、构建发布和常见性能优化思路。</p>
        </div>
        <div class="about-item">
          <h3>协作与表达</h3>
          <p>能与产品、设计、后端顺畅协作，也擅长文档整理、内容结构设计和经验沉淀。</p>
        </div>
      </div>
    </el-card>
  </section>
</template>
