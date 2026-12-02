<template><div class="markdown-body" v-html="rendered.html"></div></template>
<script setup>
import { computed } from 'vue'
import { renderMarkdown } from '@/utils/markdown'
import 'highlight.js/styles/github.css'
const props = defineProps({ source: { type: String, default: '' } })
const rendered = computed(() => renderMarkdown(props.source))
</script>
<style>
.markdown-body{line-height:1.9;color:#40332b;overflow-wrap:anywhere;font-size:16px}.markdown-body h1,.markdown-body h2,.markdown-body h3,.markdown-body h4,.markdown-body h5,.markdown-body h6{scroll-margin-top:28px;line-height:1.4;margin:1.6em 0 .7em;color:#34261e}.markdown-body h1{font-size:28px}.markdown-body h2{font-size:24px;border-bottom:1px solid #ead8c7;padding-bottom:10px}.markdown-body h3{font-size:20px}.markdown-body p{margin:1em 0}.markdown-body pre{padding:20px;background:#f2e9df;border:1px solid #e5d6c7;border-radius:12px;overflow:auto;line-height:1.65}.markdown-body code{font-family:Consolas,monospace;font-size:.9em}.markdown-body :not(pre)>code{background:#f0e0cf;padding:2px 5px;border-radius:4px}.markdown-body blockquote{margin:20px 0;padding:4px 20px;border-left:4px solid #a16b48;background:#f8eee3;color:#7b604d}.markdown-body img{max-width:100%;height:auto;border-radius:10px}.markdown-body table{display:block;overflow:auto;border-collapse:collapse}.markdown-body th,.markdown-body td{padding:10px 14px;border:1px solid #dfcebd}.markdown-body th{background:#f1e1d1}.markdown-body a{color:#966039;text-decoration:underline}.markdown-body ul,.markdown-body ol{padding-left:26px}.markdown-body hr{border:0;border-top:1px solid #e3d3c2;margin:28px 0}
</style>
