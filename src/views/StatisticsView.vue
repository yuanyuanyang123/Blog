<template>
  <section class="statistics">
    <header><div><h1>文章数据统计</h1><p>全部已发布文章 · 阅读次数、发布时间与分类分布</p></div><el-button :loading="loading" @click="load">刷新统计</el-button></header>
    <el-alert v-if="error" :title="error" type="error" :closable="false" show-icon />
    <el-skeleton v-if="loading" :rows="8" animated />
    <template v-else-if="data">
      <div class="metrics"><div><strong>{{ data.totalPosts }}</strong>已发布文章</div><div><strong>{{ data.totalViews }}</strong>累计阅读次数</div><div><strong>{{ data.categories.length }}</strong>文章分类</div></div>
      <p>阅读量按文章阅读次数统计，不代表独立访客人数；发布时间按文章当前发布时间归档。</p>
      <el-empty v-if="!data.totalPosts" description="暂无已发布文章，发布后即可查看统计。" />
      <div v-else class="charts">
        <article><h2>阅读量排行（前十篇）</h2><div ref="ranking" class="chart" role="img" aria-label="文章累计阅读次数排行"></div></article>
        <article><h2>分类比例</h2><div ref="categories" class="chart" role="img" aria-label="已发布文章分类比例"></div></article>
        <article class="wide"><h2>每月发布情况</h2><div ref="months" class="chart" role="img" aria-label="每月发布文章数量"></div></article>
      </div>
    </template>
  </section>
</template>

<script setup>
import { nextTick, onMounted, onBeforeUnmount, ref } from 'vue'
import { init, use } from 'echarts/core'
import { BarChart, PieChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent, AriaComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import request from '@/utils/request'

use([BarChart, PieChart, GridComponent, TooltipComponent, LegendComponent, AriaComponent, CanvasRenderer])
const data = ref(null), loading = ref(false), error = ref('')
const ranking = ref(null), categories = ref(null), months = ref(null)
let charts = [], observer, disposed = false
function clear() {
  observer?.disconnect()
  charts.forEach(chart => chart.dispose())
  charts = []
}
function draw(element, option) {
  const chart = init(element)
  chart.setOption({ color: ['#ad6338', '#68836e', '#7778a1', '#cb9a56', '#63929b'], aria: { enabled: true }, tooltip: { renderMode: 'richText' }, ...option })
  charts.push(chart)
  observer.observe(element)
}
async function load() {
  if (loading.value) return
  clear()
  loading.value = true
  error.value = ''
  try { data.value = await request.get('/statistics') }
  catch { data.value = null; error.value = '统计加载失败，请点击刷新重试。' }
  finally { loading.value = false }
  await nextTick()
  if (disposed || !data.value?.totalPosts) return
  observer = new ResizeObserver(() => charts.forEach(chart => chart.resize()))
  const rows = data.value.ranking
  draw(ranking.value, { grid: { left: 12, right: 36, bottom: 30, top: 12, containLabel: true }, xAxis: { type: 'value', minInterval: 1 }, yAxis: { type: 'category', inverse: true, data: rows.map(row => row.name), axisLabel: { width: 125, overflow: 'truncate' } }, series: [{ type: 'bar', data: rows.map(row => row.value), label: { show: true, position: 'right' } }] })
  draw(categories.value, { legend: { bottom: 0, type: 'scroll' }, series: [{ type: 'pie', radius: ['30%', '58%'], center: ['50%', '44%'], label: { formatter: '{b}\n{d}%' }, data: data.value.categories }] })
  draw(months.value, { grid: { left: 45, right: 20, bottom: 65 }, xAxis: { type: 'category', data: data.value.months.map(row => row.name), axisLabel: { rotate: 30 } }, yAxis: { type: 'value', minInterval: 1 }, series: [{ type: 'bar', data: data.value.months.map(row => row.value), label: { show: true, position: 'top' } }] })
}
onMounted(load)
onBeforeUnmount(() => { disposed = true; clear() })
</script>

<style scoped>
.statistics header{display:flex;justify-content:space-between;align-items:center;gap:16px}.statistics p{color:var(--text-secondary);line-height:1.8}.metrics,.charts{display:grid;gap:20px;margin:24px 0}.metrics{grid-template-columns:repeat(3,1fr)}.metrics>div,.charts article{padding:24px;background:#fffaf5;border:1px solid var(--line-color);border-radius:20px}.metrics strong{display:block;font-size:32px;color:var(--brand-primary);margin-bottom:8px}.charts{grid-template-columns:repeat(2,minmax(0,1fr))}.charts h2{font-size:20px}.wide{grid-column:1/-1}.chart{height:360px;width:100%}@media(max-width:720px){.charts{grid-template-columns:1fr}.metrics{gap:8px}.metrics>div{padding:14px}.metrics strong{font-size:24px}.statistics header{align-items:flex-start}}
</style>
