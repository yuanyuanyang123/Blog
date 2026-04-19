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
          <p>具有扎实的 HTML5/CSS3/JavaScript(ES6+)基本功，能精准还原设计稿，实现响应式布局和动态交互。</p>
        </div>
        <div class="about-item">
          <h3>框架生态</h3>
          <p>掌握 Vue 3、Vite、Pinia、Vue Router，能够独立完成项目搭建、页面开发和状态管理。能够使用 Vue2、Vue3 、Vuex、Vue Router等技术，开发 SPA 应用，掌握 Element Plus、Vant等UI组件库开发。</p>
        </div>
        <div class="about-item">
          <h3>工程化能力</h3>
          <p>熟悉 Axios + RESTful API 交互以及HTTP/JSON 数据格式，具备前端工程化能力（Git/Webpack/Vite）。</p>
        </div>
        <div class="about-item">
          <h3>协作与表达</h3>
          <p>了解MySQL 数据库操作，比如多表查询、事务和索引优化。</p>
        </div>
        <div class="about-item">
          <h3>协作与表达</h3>
          <p>具有 Java + SpringBoot 后端开发经验，能编写简单的 RESTful API，实现 CRUD 业务逻辑。</p>
        </div>
        <div class="about-item">
          <h3>协作与表达</h3>
          <p>具备数据结构与算法、计算机网络（HTTP/TCP）、Linux 基础命令等能力，了解 Web 应用部署（如 Nginx）</p>
        </div>
      </div>
    </el-card>
  </section>
</template>
