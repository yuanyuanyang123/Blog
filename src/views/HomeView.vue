<template>
  <section class="blog-home">
    <section class="hero-banner">
      <div class="hero-copy">
        <p class="hero-tag">首页</p>
        <h1>欢迎来到袁媛的个人网站。</h1>
        <p class="hero-description">
          这里集中展示个人简历、项目经历、专业技能、博客文章和 AI 助手，
          访问者可以从首页快速进入最想了解的内容。
        </p>

        <div class="hero-actions">
          <router-link to="/resume" class="article-link-button">
            查看个人简历
          </router-link>
          <router-link to="/ai-assistant" class="project-intro-link">
            体验 AI 助手
          </router-link>
        </div>
      </div>

      <div class="hero-highlight">
        <span class="hero-highlight-tag">本站亮点</span>
        <h2>接入 AI 助手总结博客文章</h2>
        <p>
          现在除了原有的个人展示内容，你还可以在 AI 助手页面里选择文章、
          粘贴正文内容，或者直接从博客页把文章送去做总结。
        </p>
        <el-alert
          title="AI 助手支持接入真实大模型接口，也支持未配置时的本地演示模式。"
          class="hero-quote-alert"
          type="info"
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

          <article class="about-item home-entry-card">
            <h3>AI 助手</h3>
            <p>接入大模型总结博客文章，快速生成主题概述、要点摘要和传播文案。</p>
            <router-link to="/ai-assistant" class="project-intro-link">
              进入 AI 助手
            </router-link>
          </article>
        </div>
      </el-card>
    </section>
  </section>
</template>
