<template>
  <section class="about-page">
    <el-card shadow="never" class="about-card">
      <template #header>
        <div class="card-header">
          <div>
            <h1 class="title-with-icon">
              <span class="title-icon-badge">
                <SiteIcon name="read" :size="20" />
              </span>
              <span>关于这个博客</span>
            </h1>
            <p class="section-subtitle">一个用来长期记录想法和作品的小站</p>
          </div>
          <el-tag class="soft-tag">中文博客</el-tag>
        </div>
      </template>

      <p class="about-text">
        这个项目基于 Vue 3、Vite、Pinia、Axios、Vue Router 和 Element Plus 搭建，
        现在已经整理成更接近真实中文博客的结构，适合继续扩展文章列表、文章详情、分类页面和后台管理。
      </p>

      <div class="about-grid">
        <div class="about-item">
          <div class="item-heading">
            <span class="item-icon-badge"><SiteIcon name="home" :size="18" /></span>
            <h3>首页结构</h3>
          </div>
          <p>首页采用主内容区加侧栏的博客布局，包含最新文章、个人简介、分类、归档和站点提示。</p>
        </div>
        <div class="about-item">
          <div class="item-heading">
            <span class="item-icon-badge"><SiteIcon name="layers" :size="18" /></span>
            <h3>数据组织</h3>
          </div>
          <p>示例文章和博客信息统一放在 `src/stores/post.js` 中管理，后续接接口会更顺手。</p>
        </div>
        <div class="about-item">
          <div class="item-heading">
            <span class="item-icon-badge"><SiteIcon name="api" :size="18" /></span>
            <h3>请求封装</h3>
          </div>
          <p>`src/utils/request.js` 已经封装 Axios 实例，后面可以继续加 token、环境变量和错误处理。</p>
        </div>
        <div class="about-item">
          <div class="item-heading">
            <span class="item-icon-badge"><SiteIcon name="compass" :size="18" /></span>
            <h3>后续扩展</h3>
          </div>
          <p>下一步可以增加文章详情页、分类筛选、标签页、评论区和后台发布能力。</p>
        </div>
      </div>
    </el-card>
  </section>
</template>

<script setup>
import SiteIcon from '@/components/SiteIcon.vue'
</script>

