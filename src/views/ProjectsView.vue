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
        <article class="article-item">
          <div class="article-meta">
            <span>企业后台系统</span>
            <span>Vue 3 / Element Plus</span>
          </div>
          <h3>管理平台重构项目</h3>
          <p>负责页面模块拆分、权限路由接入、公共组件沉淀和接口联调，提升迭代效率和页面一致性。</p>
        </article>

        <article class="article-item">
          <div class="article-meta">
            <span>内容展示站点</span>
            <span>Vite / Pinia</span>
          </div>
          <h3>个人内容平台搭建</h3>
          <p>从零搭建博客与作品展示站，整理文章、项目、分类和归档信息，完成整体视觉风格统一。</p>
        </article>

        <article class="article-item">
          <div class="article-meta">
            <span>数据可视化</span>
            <span>组件封装 / 图表联动</span>
          </div>
          <h3>业务看板可视化项目</h3>
          <p>参与图表组件封装与筛选联动设计，让复杂业务数据的查看路径更直观、更高效。</p>
        </article>
      </div>
    </el-card>
  </section>
</template>
