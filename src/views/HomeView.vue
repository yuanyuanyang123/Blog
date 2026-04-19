<template>
  <section class="blog-home">
    <section class="hero-banner">
      <div class="hero-copy">
        <p class="hero-tag">首页</p>
        <h1>欢迎来到袁媛的个人网站。</h1>
        <p class="hero-description">
          这里集中展示个人简历、项目经历、专业技能和博客文章，
          让访问者可以从首页快速了解你，也方便继续深入查看每个板块。
        </p>

        <div class="hero-actions">
          <router-link to="/resume" class="article-link-button">
            查看个人简历
          </router-link>
          <router-link to="/blog" class="project-intro-link">
            浏览博客文章
          </router-link>
        </div>
      </div>

      <div class="hero-highlight">
        <span class="hero-highlight-tag">站点导览</span>
        <h2>首页已经加入导航</h2>
        <p>
          现在网站保留了原有四个分类，同时新增首页作为统一入口。
          这样整体结构会更完整，也更符合个人网站的浏览习惯。
        </p>
        <el-alert
          title="首页、个人简历、项目经历、专业技能、个人博客文章均已保留。"
          type="success"
          :closable="false"
          show-icon
        />
      </div>
    </section>

    <section class="about-page">
      <el-card shadow="never" class="about-card">
        <template #header>
          <div class="card-header">
            <div>
              <h1>快速入口</h1>
              <p class="section-subtitle">从首页进入各个导航页面</p>
            </div>
          </div>
        </template>

        <div class="about-grid home-entry-grid">
          <article class="about-item home-entry-card">
            <h3>个人简历</h3>
            <p>查看教育背景、求职方向、个人特点和基础介绍。</p>
            <router-link to="/resume" class="project-intro-link">
              进入个人简历
            </router-link>
          </article>

          <article class="about-item home-entry-card">
            <h3>项目经历</h3>
            <p>浏览项目卡片，并跳转到具体项目地址和项目介绍页面。</p>
            <router-link to="/projects" class="project-intro-link">
              进入项目经历
            </router-link>
          </article>

          <article class="about-item home-entry-card">
            <h3>专业技能</h3>
            <p>查看前端基础、框架能力、工程化实践和协作表达能力。</p>
            <router-link to="/skills" class="project-intro-link">
              进入专业技能
            </router-link>
          </article>

          <article class="about-item home-entry-card">
            <h3>个人博客文章</h3>
            <p>阅读文章摘要，并跳转到对应的语雀文档查看完整内容。</p>
            <router-link to="/blog" class="project-intro-link">
              进入博客文章
            </router-link>
          </article>
        </div>
      </el-card>
    </section>
  </section>
</template>
