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
          <p>缘缘小屋，专注 Vue 生态与中后台前端开发，也持续写作和整理个人知识体系。</p>
        </div>
        <div class="about-item">
          <div class="item-heading">
            <span class="item-icon-badge"><SiteIcon name="education" :size="18" /></span>
            <h3>教育背景</h3>
          </div>
          <p>计算机相关专业毕业，具备扎实的前端基础和良好的产品协作意识。</p>
        </div>
        <div class="about-item">
          <div class="item-heading">
            <span class="item-icon-badge"><SiteIcon name="target" :size="18" /></span>
            <h3>求职方向</h3>
          </div>
          <p>前端开发工程师、Web 开发工程师、可视化或内容平台方向岗位。</p>
        </div>
        <div class="about-item">
          <div class="item-heading">
            <span class="item-icon-badge"><SiteIcon name="spark" :size="18" /></span>
            <h3>个人特点</h3>
          </div>
          <p>注重代码结构、页面体验和长期维护性，也善于把复杂信息整理成清晰内容。</p>
        </div>
      </div>
    </el-card>
  </section>
</template>

<script setup>
import SiteIcon from '@/components/SiteIcon.vue'
</script>

