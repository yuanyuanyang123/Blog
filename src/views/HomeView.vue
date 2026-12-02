<template>
  <div class="home-v2">
    <section class="home-hero">
      <div class="hero-main">
        <p class="hero-kicker">FULL-STACK DEVELOPER · PERSONAL LAB</p>
        <h1>{{ site.heroTitle }}</h1>
        <p class="hero-lead">{{ site.introduction }}</p>
        <div class="hero-links">
          <p v-if="safeLink(site.githubUrl)">GitHub 地址：<a :href="safeLink(site.githubUrl)" target="_blank" rel="noopener noreferrer">{{ site.githubUrl }}</a></p>
          <p v-if="safeLink(site.otherProjectUrl)">其他项目地址：<a :href="safeLink(site.otherProjectUrl)" target="_blank" rel="noopener noreferrer">{{ site.otherProjectUrl }}</a></p>
        </div>
        <div class="hero-actions">
          <router-link to="/projects" class="primary-action">查看项目作品 <span>↗</span></router-link>
          <router-link to="/resume" class="secondary-action">了解我的经历</router-link>
        </div>
        <div class="hero-facts">
          <div><strong>2+</strong><span>年开发实践</span></div>
          <div><strong>{{ metrics.projects }}</strong><span>个项目案例</span></div>
          <div><strong>{{ metrics.posts }}</strong><span>篇技术文章</span></div>
          <div><strong>{{ metrics.skills }}</strong><span>项技术能力</span></div>
        </div>
      </div>
      <TechShowcase />
    </section>

    <section class="tech-marquee"><span>Vue</span><i aria-hidden="true">✦</i><span>Java</span><i aria-hidden="true">✦</i><span>JavaScript</span><i aria-hidden="true">✦</i><span>TypeScript</span><i aria-hidden="true">✦</i><span>Spring Boot</span><i aria-hidden="true">✦</i><span>SQL</span></section>

    <section class="home-section">
      <header class="section-heading"><div><p>WHAT I BUILD</p><h2>不仅是页面，也关注完整业务闭环</h2></div><router-link to="/resume#skills">查看全部能力 →</router-link></header>
      <div class="capability-grid">
        <article class="capability-card"><span class="card-index">01</span><SiteIcon name="layers" :size="30" /><h3>现代前端应用</h3><p>基于 Vue 3、Pinia 与 Element Plus 构建响应式业务界面，重视组件复用、状态管理与用户体验。</p><div class="skill-pills"><span>Vue</span><span>JavaScript</span><span>TypeScript</span></div></article>
        <article class="capability-card"><span class="card-index">02</span><SiteIcon name="api" :size="30" /><h3>Java 后端服务</h3><p>使用 Java、Spring Boot 与 SQL 开发业务接口，实现数据存储、查询和业务校验。</p><div class="skill-pills"><span>Java</span><span>Spring Boot</span><span>SQL</span></div></article>
        <article class="capability-card ai-card"><span class="card-index">03</span><SiteIcon name="ai" :size="30" /><h3>AI 内容工作流</h3><p>把大模型能力接入真实业务场景，完成文章导入、摘要生成、标签建议与内容管理。</p><div class="skill-pills"><span>LLM API</span><span>Prompt</span><span>异步任务</span></div></article>
      </div>
    </section>

    <section class="home-section">
      <header class="section-heading"><div><p>SELECTED WORK</p><h2>近期项目与工程实践</h2></div><router-link to="/projects">浏览所有项目 →</router-link></header>
      <div class="project-grid">
        <article v-for="(project,index) in displayProjects" :key="project.id || project.name" class="project-card">
          <div class="project-visual" :class="`visual-${index + 1}`"><span class="project-number">0{{ index + 1 }}</span><div class="project-window"><span></span><span></span><span></span><div>{{ project.name }}</div></div></div>
          <div class="project-copy"><p>{{ project.techStack || 'Vue 3 · FastAPI · MySQL' }}</p><h3>{{ project.name }}</h3><span>{{ project.summary || '覆盖界面设计、业务接口、数据持久化与部署流程的完整项目实践。' }}</span><router-link to="/projects">查看项目详情 <b>↗</b></router-link></div>
        </article>
      </div>
    </section>

    <section class="home-section knowledge-section">
      <div class="knowledge-intro"><p class="section-label">KNOWLEDGE BASE</p><h2>持续记录，也持续复盘</h2><p>把开发中遇到的问题、设计判断和实现过程整理成可复用的技术笔记。</p><router-link to="/blog" class="primary-action">进入技术博客 <span>→</span></router-link></div>
      <div class="article-stack">
        <router-link v-for="(post,index) in displayPosts" :key="post.id || index" :to="post.slug ? `/blog/${post.slug}` : '/blog'" class="latest-article"><span class="article-index">0{{ index + 1 }}</span><div><p>{{ post.category || '开发笔记' }} · {{ formatDate(post.publishedAt) }}</p><h3>{{ post.title }}</h3></div><span class="article-arrow">↗</span></router-link>
      </div>
    </section>

    <section class="ai-banner"><div class="ai-orbit"><span>AI</span><i></i><i></i></div><div><p>AI WORKSPACE</p><h2>让内容整理更聪明一点</h2><span>粘贴文章或导入文章内容，快速生成摘要、要点和传播文案。</span></div><router-link to="/ai-assistant">立即体验 <b>↗</b></router-link></section>
  </div>
</template>

<script setup>
import { site } from '@/stores/site'
import { onMounted, reactive, ref } from 'vue'
import SiteIcon from '@/components/SiteIcon.vue'
import TechShowcase from '@/components/TechShowcase.vue'
import request from '@/utils/request'
function safeLink(value) {
  try {
    const url = new URL(value)
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : ''
  } catch { return '' }
}
const metrics=reactive({projects:3,posts:6,skills:8})
const fallbackProjects=[{name:'个人品牌内容管理平台',techStack:'Vue 3 · FastAPI · MySQL',summary:'集成博客、项目、技能管理与 AI 内容助手的全栈个人站。'},{name:'传统文化移动平台',techStack:'Vue 3 · Vant · Pinia',summary:'面向移动端的文化内容展示、检索、收藏和每日推荐平台。'},{name:'数学教育互动平台',techStack:'Vue 3 · TypeScript · Ant Design',summary:'支持题型创建、可视化编辑、判题与多版本数据管理。'}]
const fallbackPosts=[{title:'从静态博客到全栈内容平台',category:'项目复盘'},{title:'FastAPI 与 Vue 的接口联调实践',category:'后端开发'},{title:'如何设计可维护的前端状态层',category:'前端开发'}]
const displayProjects=ref(fallbackProjects),displayPosts=ref(fallbackPosts)
const formatDate=(value)=>value?value.slice(0,10):'持续更新'
onMounted(async()=>{const result=await Promise.allSettled([request.get('/projects'),request.get('/posts',{params:{page:0,size:3}}),request.get('/skills')]);if(result[0].status==='fulfilled'&&result[0].value.length){displayProjects.value=result[0].value.slice(0,3);metrics.projects=result[0].value.length}if(result[1].status==='fulfilled'){const rows=result[1].value.content||[];if(rows.length)displayPosts.value=rows.slice(0,3);metrics.posts=result[1].value.totalElements||rows.length}if(result[2].status==='fulfilled')metrics.skills=result[2].value.length})
</script>

<style scoped>
.hero-links{display:grid;gap:10px;margin:0 0 24px;color:var(--text-secondary);font-size:16px;line-height:1.7}.hero-links p{margin:0;overflow-wrap:anywhere}.hero-links a{color:inherit;text-decoration:none}.hero-links a:hover{text-decoration:underline;color:var(--brand-primary)}.hero-links a:focus-visible{outline:2px solid #99542e;outline-offset:3px}


.home-v2{display:flex;flex-direction:column;gap:70px;padding-bottom:40px}.home-hero{display:grid;grid-template-columns:1.08fr .92fr;min-height:610px;border:1px solid rgba(255,255,255,.58);background:rgba(255,250,244,.76);box-shadow:0 34px 90px rgba(80,46,28,.13);overflow:hidden}.hero-main{padding:70px 58px;display:flex;flex-direction:column;justify-content:center}.hero-kicker,.section-heading p,.section-label,.ai-banner p{font:700 12px/1.4 Arial,sans-serif;letter-spacing:.16em;color:var(--brand-primary)}.hero-main h1{font-size:clamp(42px,5.2vw,69px);line-height:1.08;margin:20px 0 22px;letter-spacing:-.03em}.hero-main h1 em{font-style:normal;color:var(--brand-primary)}.hero-lead{max-width:650px;font-size:17px;line-height:1.9;color:var(--text-secondary)}.primary-action,.secondary-action{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:50px;padding:0 22px;font-weight:700}.primary-action{color:#fff;background:var(--surface-brown)}.primary-action:hover{background:var(--brand-primary);transform:translateY(-2px)}.secondary-action{border:1px solid var(--line-strong);background:rgba(255,255,255,.45)}.hero-actions{margin-top:12px}.hero-facts{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:42px;padding-top:28px;border-top:1px solid var(--line-color)}.hero-facts strong{display:block;font-size:25px}.hero-facts span{font-size:12px;color:var(--text-secondary)}.tech-marquee{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:18px 28px;margin-top:-42px;background:var(--surface-brown);color:#fff7ef;border:1px solid #a67b60;border-radius:16px;box-shadow:0 8px 24px rgba(132,84,50,.05);flex-wrap:wrap;white-space:nowrap;font:700 13px Arial;letter-spacing:.04em}.tech-marquee i{color:#f3cfac}.home-section{display:flex;flex-direction:column;gap:28px}.section-heading{display:flex;align-items:end;justify-content:space-between;gap:20px}.section-heading p{margin:0 0 8px}.section-heading h2,.knowledge-intro h2{margin:0;font-size:clamp(28px,3vw,40px);line-height:1.25}.section-heading>a{color:var(--brand-primary);font-weight:700}.capability-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.capability-card{position:relative;min-height:310px;padding:32px;border:1px solid var(--line-color);background:var(--surface-brown);color:#fff7ef;transition:.28s}.capability-card:hover{transform:translateY(-7px);box-shadow:var(--shadow-md);border-color:rgba(187,106,56,.35)}.capability-card svg{color:#ffe0bf}.capability-card h3{font-size:23px;margin:38px 0 14px}.capability-card p{color:#fff0e3;line-height:1.8}.card-index{position:absolute;top:28px;right:30px;color:#f0d2bb;font:700 12px Arial}.capability-card .skill-pills span{background:rgba(255,245,233,.1);border-color:rgba(255,236,216,.35);color:#fff3e7}.skill-pills{display:flex;flex-wrap:wrap;gap:8px;margin-top:24px}.skill-pills span{padding:6px 10px;border:1px solid var(--line-color);font-size:11px;color:var(--brand-secondary)}.project-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:20px}.project-card{background:rgba(255,252,248,.8);border:1px solid var(--line-color);overflow:hidden}.project-card:first-child{grid-row:span 2}.project-visual{height:230px;padding:32px;position:relative;background:#c87845}.project-card:first-child .project-visual{height:390px}.visual-2{background:#68836e}.visual-3{background:#686987}.project-number{position:absolute;right:20px;top:14px;color:rgba(255,255,255,.72);font:700 13px Arial}.project-window{height:100%;padding:12px;border:1px solid rgba(255,255,255,.35);background:var(--surface-brown);box-shadow:0 26px 45px rgba(30,20,15,.24);transform:rotate(-2deg)}.project-window>span{display:inline-block;width:7px;height:7px;border-radius:50%;background:#e4c2a7;margin-right:4px}.project-window div{height:calc(100% - 24px);display:flex;align-items:center;justify-content:center;color:white;font-size:20px;text-align:center;border-top:1px solid rgba(255,255,255,.08);margin-top:8px}.project-copy{padding:24px 26px}.project-copy p{font:700 11px Arial;letter-spacing:.08em;color:var(--brand-primary)}.project-copy h3{font-size:23px;margin:10px 0}.project-copy>span{display:block;color:var(--text-secondary);line-height:1.7}.project-copy a{display:inline-block;margin-top:18px;font-weight:700}.knowledge-section{display:grid;grid-template-columns:.75fr 1.25fr;gap:60px;padding:52px;background:#eee2d6}.knowledge-intro>p:not(.section-label){color:var(--text-secondary);line-height:1.8;margin-bottom:28px}.article-stack{border-top:1px solid rgba(70,45,32,.18)}.latest-article{display:grid;grid-template-columns:45px 1fr 30px;align-items:center;gap:18px;padding:25px 5px;border-bottom:1px solid rgba(70,45,32,.18);transition:.2s}.latest-article:hover{padding-left:14px;background:rgba(255,255,255,.3)}.article-index{font:700 12px Arial;color:var(--brand-primary)}.latest-article p{margin:0 0 7px;font-size:12px;color:var(--text-secondary)}.latest-article h3{margin:0;font-size:19px}.article-arrow{font-size:20px}.ai-banner{display:grid;grid-template-columns:120px 1fr auto;align-items:center;gap:34px;padding:38px 48px;color:#fff;background:var(--surface-brown);overflow:hidden}.ai-banner h2{font-size:30px;margin:6px 0 8px}.ai-banner>div>span{color:#fff1e5}.ai-banner p{color:#ffe5cd}.ai-banner>a{padding:14px 20px;border:1px solid rgba(255,255,255,.3);font-weight:700}.ai-orbit{position:relative;width:86px;height:86px;border:1px solid rgba(255,255,255,.2);border-radius:50%;display:grid;place-items:center}.ai-orbit span{font:700 22px Arial!important;color:#fff!important}.ai-orbit i{position:absolute;width:8px;height:8px;border-radius:50%;background:#d88b55;animation:orbit 4s linear infinite}.ai-orbit i:last-child{animation-delay:-2s}@keyframes orbit{from{transform:rotate(0) translateX(43px) rotate(0)}to{transform:rotate(360deg) translateX(43px) rotate(-360deg)}}@keyframes blink{50%{opacity:0}}@keyframes pulse{50%{box-shadow:0 0 0 8px rgba(88,162,92,.05)}}
@media(max-width:960px){.home-hero{grid-template-columns:1fr}.hero-main{padding:55px 40px}.capability-grid{grid-template-columns:1fr}.project-grid{grid-template-columns:1fr}.project-card:first-child{grid-row:auto}.project-card:first-child .project-visual{height:260px}.knowledge-section{grid-template-columns:1fr}.ai-banner{grid-template-columns:90px 1fr}.ai-banner>a{grid-column:2}}
@media(max-width:640px){.home-v2{gap:48px}.hero-main{padding:42px 24px}.hero-main h1{font-size:40px}.hero-facts{grid-template-columns:repeat(2,1fr)}.tech-marquee{justify-content:flex-start;overflow-x:auto}.section-heading{align-items:flex-start;flex-direction:column}.knowledge-section{padding:30px 22px;gap:30px}.ai-banner{grid-template-columns:1fr;padding:32px 24px}.ai-orbit{display:none}.ai-banner>a{grid-column:auto;width:max-content}}
</style>



