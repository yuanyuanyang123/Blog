<template>
  <section class="resume-page">
    <header class="resume-intro">
      <div class="resume-intro-copy">
      <div class="resume-heading">
        <span class="resume-mark"><SiteIcon name="resume" :size="26" /></span>
        <div><p class="resume-eyebrow">关于我</p><h1>个人简历与专业技能</h1></div>
      </div>
      <p class="resume-lead">{{ site.introduction }}</p>
      <dl class="resume-details" aria-label="个人信息">
        <div v-for="item in profileItems" :key="item.label" class="resume-detail">
          <dt><SiteIcon :name="item.icon" :size="16" /><span>{{ item.label }}</span></dt>
          <dd>{{ item.value }}</dd>
        </div>
      </dl>
      <div class="resume-actions">
        <a href="#skills">查看专业技能 <span aria-hidden="true">↓</span></a>
        <router-link to="/projects">查看项目经历 <span aria-hidden="true">↗</span></router-link>
      </div>
      </div>
      <img class="resume-photo" :src="resumePhoto" alt="个人简历证件照" width="250" height="336" />
    </header>

    <section id="skills" class="resume-skills" aria-labelledby="skills-title">
      <header class="skills-heading">
        <div><p class="resume-eyebrow">技术能力</p><h2 id="skills-title">专业技能</h2></div>
        <p>从前端基础到业务实践</p>
      </header>
      <el-skeleton v-if="loading" :rows="5" animated />
      <p v-if="failed" class="skills-notice" role="status">技能暂未同步，以下为简历中的技能。</p>
      <div v-if="!loading && skills.length" class="resume-skill-grid">
        <article v-for="(skill, index) in skills" :key="skill.id || skill.name" class="resume-skill">
          <div class="skill-topline"><span class="skill-number">{{ String(index + 1).padStart(2, '0') }}</span><span v-if="skill.category" class="skill-category">{{ skill.category }}</span></div>
          <h3>{{ skill.name }}</h3>
          <p>{{ skill.description }}</p>
        </article>
      </div>
      <el-empty v-else-if="!loading" description="暂无技能内容" />
    </section>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { site } from '@/stores/site'
import SiteIcon from '@/components/SiteIcon.vue'
import request from '@/utils/request'
import resume from '@/data/resume.json'
import resumePhoto from '@/assets/resume-photo.jpg'

const skills = ref([])
const loading = ref(true)
const failed = ref(false)
const profileItems = computed(() => [
  { label: '教育背景', icon: 'education', value: site.education },
  { label: '求职方向', icon: 'target', value: site.direction },
  { label: '个人优势', icon: 'spark', value: site.strengths }
])
onMounted(async () => {
  try { skills.value = await request.get('/skills') }
  catch { skills.value = resume.skills; failed.value = true }
  finally { loading.value = false }
})
</script>

<style scoped>
.resume-page { color: #382b24; display: grid; gap: 28px; }
.resume-intro { display: grid; grid-template-columns: minmax(0, 1fr) 112px; align-items: start; gap: 28px; padding: 38px 40px; border: 1px solid #fff; border-radius: 28px; background: linear-gradient(120deg, #fffdfa, #faeee1); }
.resume-intro-copy { min-width: 0; }
.resume-photo { display: block; width: 112px; height: auto; border-radius: 6px; box-shadow: 0 4px 14px #382b2414; }
.resume-heading { display: flex; align-items: center; gap: 18px; }
.resume-mark { display: grid; place-items: center; flex-shrink: 0; width: 56px; height: 56px; border-radius: 18px; background: #f3dfcc; color: #99542e; }
.resume-eyebrow { margin: 0 0 8px; color: #a16b49; font-size: 12px; font-weight: 600; letter-spacing: 3px; }
.resume-heading h1 { margin: 0; font-size: clamp(24px, 3vw, 34px); line-height: 1.35; }
.resume-lead { max-width: 780px; margin: 24px 0; font-size: 17px; line-height: 1.9; color: #776359; }
.resume-actions { display: flex; flex-wrap: wrap; gap: 12px; }
.resume-actions a { padding: 10px 17px; border: 1px solid #e8d5c3; border-radius: 12px; color: #87512f; text-decoration: none; font-size: 14px; }
.resume-actions a:first-child { background: #99542e; color: #fff; border-color: #99542e; }
.resume-actions span { margin-left: 12px; }
.resume-actions a:focus-visible { outline: 2px solid #99542e; outline-offset: 4px; }
.resume-details { display: grid; gap: 12px; margin: 0 0 24px; }
.resume-detail { display: grid; grid-template-columns: 100px minmax(0, 1fr); gap: 14px; font-size: 15px; line-height: 1.8; }
.resume-detail dt { display: flex; align-items: baseline; gap: 8px; color: #9b6949; font-weight: 600; }
.resume-detail dt svg { align-self: center; flex-shrink: 0; }
.resume-detail dd { margin: 0; color: #65564d; overflow-wrap: anywhere; }
.resume-skills { scroll-margin-top: 24px; padding: 32px; background: #fffcf8; border: 1px solid #fff; border-radius: 24px; }
.skills-heading { display: flex; justify-content: space-between; align-items: end; gap: 16px; padding-bottom: 24px; }
.skills-heading h2 { margin: 0; font-size: 26px; }
.skills-heading > p { margin: 0; font-size: 14px; color: #947f71; }
.resume-skill-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.resume-skill { min-width: 0; padding: 14px 18px; background: #fff; border: 1px solid #eee2d7; border-radius: 16px; }
.skill-topline { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 6px; }
.skill-number { font-size: 13px; font-weight: 600; color: #b7977b; font-variant-numeric: tabular-nums; }
.skill-category { max-width: 85%; padding: 4px 10px; border-radius: 6px; background: #f7eee4; color: #946341; font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
.resume-skill h3 { margin: 0 0 6px; font-size: 16px; line-height: 1.6; overflow-wrap: anywhere; }
.resume-skill p { margin: 0; color: #806f63; font-size: 13px; line-height: 1.7; overflow-wrap: anywhere; }
.skills-notice { color: #946341; font-size: 14px; }
@media (max-width: 800px) {
  .resume-intro { display: grid; grid-template-columns: minmax(0, 1fr) 112px; align-items: start; gap: 28px; padding: 26px 22px; }
  .resume-skills { padding: 22px; }
}
@media (max-width: 560px) {
  .resume-detail { grid-template-columns: 1fr; gap: 2px; font-size: 14px; }
  .resume-details { gap: 12px; }
  .resume-intro { grid-template-columns: minmax(0, 1fr) 80px; gap: 14px; padding: 22px 18px; }
  .resume-photo { width: 80px; }
  .resume-heading h1 { font-size: 22px; }
  .resume-heading .resume-mark { display: none; }
  .resume-lead { font-size: 15px; margin: 18px 0; }
  .resume-skill-grid { grid-template-columns: 1fr; }
  .resume-heading { gap: 12px; }
  .resume-mark { width: 44px; height: 44px; border-radius: 12px; }
  .skills-heading { align-items: start; flex-direction: column; }
  .resume-skill { padding: 14px; }
  .resume-page { gap: 18px; }
}
</style>
