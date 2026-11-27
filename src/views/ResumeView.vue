<template>
  <section class="about-page">
    <el-card shadow="never" class="about-card">
      <template #header>
        <div class="card-header">
          <div>
            <h1 class="title-with-icon">
              <span class="title-icon-badge">
                <SiteIcon name="resume" :size="20" />
              </span>
              <span>个人简历</span>
            </h1>
            <p class="section-subtitle">前端开发者 / 内容记录者</p>
          </div>
          <el-tag class="soft-tag">Resume</el-tag>
        </div>
      </template>

      <div class="about-grid">
        <div class="about-item">
          <div class="item-heading">
            <span class="item-icon-badge"><SiteIcon name="user" :size="18" /></span>
            <h3>基本信息</h3>
          </div>
          <p>{{ site.introduction }}</p>
        </div>
        <div class="about-item">
          <div class="item-heading">
            <span class="item-icon-badge"><SiteIcon name="education" :size="18" /></span>
            <h3>教育背景</h3>
          </div>
          <p>{{ site.education }}</p>
        </div>
        <div class="about-item">
          <div class="item-heading">
            <span class="item-icon-badge"><SiteIcon name="target" :size="18" /></span>
            <h3>求职方向</h3>
          </div>
          <p>{{ site.direction }}</p>
        </div>
        <div class="about-item">
          <div class="item-heading">
            <span class="item-icon-badge"><SiteIcon name="spark" :size="18" /></span>
            <h3>个人特点</h3>
          </div>
          <p>{{ site.strengths }}</p>
        </div>
      </div>
    </el-card>
  </section>
</template>

<script setup>
import { site } from '@/stores/site'
import SiteIcon from '@/components/SiteIcon.vue'
</script>

