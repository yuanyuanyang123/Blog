<template><el-card class="site-editor" shadow="never"><h1>介绍与站点设置</h1><p>保存后更新前台导航、首页介绍和个人简历。</p><el-alert v-if="failed" title="读取失败，请重试后再保存，以免覆盖现有设置。" type="error" :closable="false" /><el-button v-if="failed" @click="load">重新加载</el-button><el-form v-loading="loading" label-position="top" @submit.prevent="save"><el-form-item v-for="field in fields" :key="field.key" :label="field.label"><el-input v-model="form[field.key]" :type="field.long ? 'textarea' : 'text'" :rows="4" :maxlength="field.max" show-word-limit /></el-form-item><el-button native-type="submit" type="primary" :disabled="loading || failed" :loading="saving">保存并更新前台</el-button></el-form></el-card></template>
<script setup>
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { site, loadSite } from '@/stores/site'
import request from '@/utils/request'
const form = reactive({}), loading = ref(true), saving = ref(false), failed = ref(false)
const fields = [{key:'githubUrl',label:'首页 GitHub 地址',max:500},{key:'otherProjectLabel',label:'首页其他项目链接名称',max:40},{key:'otherProjectUrl',label:'其他项目网址（留空进入本站项目页）',max:500},{ key:'siteName',label:'站点名称',max:60 },{key:'subtitle',label:'站点副标题',max:160},{key:'availability',label:'首页状态文案',max:120},{key:'heroTitle',label:'首页主标题',max:100},{key:'introduction',label:'个人介绍',max:2000,long:true},{key:'education',label:'教育背景',max:1000,long:true},{key:'direction',label:'求职方向',max:1000,long:true},{key:'strengths',label:'个人特点',max:2000,long:true}]
async function load(){ loading.value=true; failed.value=false; try{await loadSite(); Object.assign(form,site)}catch{failed.value=true}finally{loading.value=false} }
async function save(){if(saving.value||loading.value||failed.value)return; if(!form.siteName?.trim())return ElMessage.error('请输入站点名称'); saving.value=true;try{Object.assign(site,await request.put('/admin/site',form));ElMessage.success('前台内容已更新')}catch{}finally{saving.value=false}}
onMounted(load)
</script>
<style scoped>.site-editor{max-width:900px;padding:16px;border-radius:22px}.site-editor p{color:#657d8f}</style>
