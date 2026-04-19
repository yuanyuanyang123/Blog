<template>
  <section class="about-page">
    <el-card shadow="never" class="about-card">
      <template #header>
        <div class="card-header">
          <div>
            <h1>关于这个博客</h1>
            <p class="section-subtitle">一个用来长期记录想法和作品的小站</p>
          </div>
          <el-tag type="success">中文博客</el-tag>
        </div>
      </template>

      <p class="about-text">
        这个项目基于 Vue 3、Vite、Pinia、Axios、Vue Router 和 Element Plus 搭建，
        现在已经整理成更接近真实中文博客的结构，适合继续扩展文章列表、文章详情、分类页和后台管理。
      </p>

      <div class="about-grid">
        <div class="about-item">
          <h3>首页结构</h3>
          <p>首页采用主内容区加侧边栏的博客布局，包含最新文章、个人简介、分类、归档和站点公告。</p>
        </div>
        <div class="about-item">
          <h3>数据组织</h3>
          <p>示例文章和博客信息统一放在 `src/stores/post.js` 中管理，后续接接口会比较顺手。</p>
        </div>
        <div class="about-item">
          <h3>请求封装</h3>
          <p>`src/utils/request.js` 已经封装 Axios 实例，后面可以继续加 token、环境变量和错误处理。</p>
        </div>
        <div class="about-item">
          <h3>后续扩展</h3>
          <p>下一步可以增加文章详情页、分类筛选、标签页、评论区和后台发布功能。</p>
        </div>
      </div>
    </el-card>
  </section>
</template>
