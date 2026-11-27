<template>
  <section class="about-page">
    <el-card shadow="never" class="about-card">
      <template #header>
        <div class="card-header">
          <div>
            <h1 class="title-with-icon">
              <span class="title-icon-badge">
                <SiteIcon name="skills" :size="20" />
              </span>
              <span>专业技能</span>
            </h1>
            <p class="section-subtitle">前端基础、框架能力与工程化实践</p>
          </div>
          <el-tag class="soft-tag">Skills</el-tag>
        </div>
      </template>

      <el-skeleton v-if="loading" :rows="6" animated />
      <p v-if="failed">暂时无法连接服务器，以下展示简历中的技能。</p>
      <div v-if="!loading" class="about-grid">
        <div v-for="skill in skills" :key="skill.name" class="about-item">
          <div class="item-heading"><span class="item-icon-badge"><SiteIcon name="skills" :size="18" /></span><h3>{{ skill.name }}</h3></div>
          <el-tag effect="plain">{{ skill.category }}</el-tag>
          <p>{{ skill.description }}</p>
        </div>
      </div>
    </el-card>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import SiteIcon from '@/components/SiteIcon.vue'
import request from '@/utils/request'
import resume from '@/data/resume.json'
const skills = ref([])
const loading = ref(true)
const failed = ref(false)
onMounted(async () => {
  try { skills.value = await request.get('/skills') }
  catch { skills.value = resume.skills; failed.value = true }
  finally { loading.value = false }
})
</script>
