<template>
  <section class="about-page">
    <el-card shadow="never" class="about-card">
      <template #header>
        <div class="card-header">
          <div>
            <h1 class="title-with-icon">
              <span class="title-icon-badge">
                <SiteIcon name="project" :size="20" />
              </span>
              <span>项目经历</span>
            </h1>
            <p class="section-subtitle">医疗信息化、教育与社区应用实践</p>
          </div>
          <el-tag class="soft-tag">Projects</el-tag>
        </div>
      </template>

      <el-skeleton v-if="loading" :rows="6" animated />
      <p v-if="failed">暂时无法连接服务器，以下展示简历中的项目。</p>
      <div v-if="!loading" class="article-list">
        <article
          v-for="project in projects"
          :key="project.name"
          class="article-item"
        >
          <div class="article-meta">
            <span class="meta-chip">
              <SiteIcon name="layers" :size="14" />
              <span>项目实践</span>
            </span>
            <span class="meta-chip">
              <SiteIcon name="skills" :size="14" />
              <span>{{ project.techStack }}</span>
            </span>
            <span v-if="project.startDate || project.endDate" class="meta-chip">
              <SiteIcon name="compass" :size="14" />
              <span>{{ project.startDate?.slice(0, 7) || '未填写' }} — {{ project.endDate?.slice(0, 7) || '至今' }}</span>
            </span>
          </div>

          <h3 class="title-with-inline-icon">
            <SiteIcon name="project" :size="18" />
            <span>{{ project.name }}</span>
          </h3>
          <p>{{ project.summary }}</p>

          <ul><li v-for="(line, index) in (project.content || '').split('\n').filter(Boolean)" :key="index" style="line-height:1.9;margin-bottom:8px">{{ line }}</li></ul>
          <div class="article-footer project-links">
            <a
              v-if="project.demoUrl" :href="project.demoUrl"
              target="_blank"
              rel="noreferrer"
              class="article-link-button action-with-icon"
            >
              <SiteIcon name="link" :size="16" class="button-icon" />
              <span>查看项目链接</span>
            </a>
            <a
              v-if="project.repoUrl" :href="project.repoUrl"
              target="_blank"
              rel="noreferrer"
              class="project-intro-link action-with-icon"
            >
              <SiteIcon name="read" :size="16" class="button-icon" />
              <span>查看项目仓库</span>
            </a>
          </div>
        </article>
      </div>
    </el-card>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import SiteIcon from '@/components/SiteIcon.vue'
import request from '@/utils/request'
import resume from '@/data/resume.json'
const projects = ref([])
const loading = ref(true)
const failed = ref(false)
onMounted(async () => {
  try { projects.value = await request.get('/projects') }
  catch { projects.value = resume.projects; failed.value = true }
  finally { loading.value = false }
})
</script>
