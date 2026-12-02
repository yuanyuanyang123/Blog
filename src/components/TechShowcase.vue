<template>
  <aside class="tech-showcase" aria-label="个人技术栈展示">
    <header class="showcase-heading"><span class="eyebrow">我的技术星图</span><span class="small-note">旋转展示 · 悬停暂停</span></header>
    <div class="tech-scene" @pointerenter="hovered = true" @pointerleave="hovered = false" @focusin="focused = true" @focusout="focused = false">
      <ParticleGlobe :accent="current.color" :paused="hovered || focused || paused" @rotation="rotation = $event" />
      <div class="globe-label"><span>技术星图</span><small>连接想法 · 构建作品</small></div>
      <button v-for="(tech, index) in technologies" :key="tech.name" type="button" :aria-pressed="selected === index" @click="selected = index" class="floating-tech" :class="[`node-${index}`, { chosen: selected === index }]" :style="nodeStyle(index, tech.color)">
        <span class="tech-symbol">{{ tech.symbol }}</span><span>{{ tech.name }}</span>
      </button>
    </div>
    <button type="button" class="rotation-toggle" :aria-pressed="paused" @click="paused = !paused">{{ paused ? '继续旋转' : '暂停旋转' }}</button>
    <div class="showcase-caption"><h2>从界面交互，到服务与数据</h2></div>
    <div class="tech-selector" aria-label="选择技术了解应用方向">
      <button v-for="(tech, index) in technologies" :key="tech.name" type="button" :aria-pressed="selected === index" :class="{ active: selected === index }" @click="selected = index">{{ tech.name }}</button>
    </div>
    <div class="tech-detail" aria-live="polite"><span class="detail-mark" :style="{ color: current.color }">{{ current.symbol }}</span><div><strong>{{ current.name }}<span>{{ current.label }}</span></strong><p>{{ current.description }}</p></div></div>
    <footer class="showcase-footer"><span>前端界面</span><i>→</i><span>业务服务</span><i>→</i><span>数据存储</span></footer>
  </aside>
</template>

<script setup>
import { computed, ref } from 'vue'
import ParticleGlobe from './ParticleGlobe.vue'

const selected = ref(0)
const rotation = ref(0), hovered = ref(false), focused = ref(false), paused = ref(false)
function nodeStyle(index, color) {
  const angle = rotation.value + index * Math.PI / 3
  const depth = Math.cos(angle)
  return {
    '--accent': color,
    left: `${50 + Math.sin(angle) * 31}%`,
    top: `${50 + Math.cos(angle) * 27 + Math.sin(angle * 2) * 6}%`,
    transform: `translate(-50%, -50%) scale(${.8 + (depth + 1) * .15})`,
    opacity: .55 + (depth + 1) * .225,
    zIndex: Math.round((depth + 1) * 10) + 2,
  }
}
const technologies = [
  { name: 'Vue', symbol: 'V', color: '#39836b', label: '渐进式前端框架', description: '组件化搭建页面，让交互自然、界面易于维护。' },
  { name: 'Java', symbol: 'J', color: '#ac6242', label: '后端开发语言', description: '用面向对象的方式组织业务逻辑，构建服务。' },
  { name: 'JavaScript', symbol: 'JS', color: '#9c7929', label: '网页交互语言', description: '处理事件、异步请求与页面交互，让想法动起来。' },
  { name: 'TypeScript', symbol: 'TS', color: '#527c9b', label: '类型化开发语言', description: '通过类型约束梳理数据，让代码更清晰可靠。' },
  { name: 'Spring Boot', symbol: 'S', color: '#6c8545', label: 'Java 应用框架', description: '开发业务接口，串联用户操作与后端服务。' },
  { name: 'SQL', symbol: 'SQL', color: '#967093', label: '数据库查询语言', description: '设计查询与数据关联，为业务提供数据支持。' },
]
const current = computed(() => technologies[selected.value])
</script>

<style scoped>
.tech-showcase{position:relative;min-width:0;align-self:stretch;display:flex;flex-direction:column;justify-content:center;padding:30px 32px;background:radial-gradient(ellipse at 50% 32%,#f7ead9 0%,#ead2b8 58%,#ddbea0 100%);border-left:1px solid #ead8c6;color:#50382a;overflow:hidden}
.showcase-heading{display:flex;justify-content:space-between;align-items:center;gap:12px}.eyebrow{font-size:13px;font-weight:700;letter-spacing:.15em;color:#a3613d}.small-note{font-size:11px;color:#967e6d}.tech-scene{position:relative;width:100%;max-width:480px;height:310px;margin:16px auto 0}.orbit{position:absolute;left:50%;top:50%;border:1px solid #d8bda18c;border-radius:50%;pointer-events:none}.orbit-one{width:260px;height:260px;transform:translate(-50%,-50%)}.orbit-two{width:370px;height:210px;transform:translate(-50%,-50%) rotate(-25deg);border-style:dashed;animation:orbit-turn 48s linear infinite}.orbit-one:after{content:'';position:absolute;top:35px;left:35px;width:7px;height:7px;border-radius:50%;background:#c18a60;box-shadow:0 0 0 6px #c18a6017}.scene-core{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:138px;height:138px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;border-radius:50%;border:1px solid #fff;background:linear-gradient(135deg,#fffdf7,#edceb0);box-shadow:0 15px 40px #9c68451a,inset 0 0 0 9px #ffffff50}.scene-core>span{font-size:30px;font-weight:800;letter-spacing:.12em;color:#925730}.scene-core small{font-size:10px;color:#98765d}.floating-tech{position:absolute;display:flex;align-items:center;gap:8px;padding:11px 13px;border:1px solid #ffffff;border-radius:15px;background:#fffcf4ed;box-shadow:0 9px 24px #84543212;font-size:12px;font-weight:700;animation:tech-float 6s ease-in-out infinite;animation-delay:var(--delay);color:#674d3c}.tech-symbol{display:grid;place-items:center;min-width:29px;height:29px;border-radius:9px;background:color-mix(in srgb,var(--accent) 10%,white);color:var(--accent);font-size:13px;font-weight:800}.node-0{top:21px;left:14%}.node-1{top:25px;right:10%}.node-2{top:132px;left:0}.node-3{top:129px;right:0}.node-4{bottom:17px;left:5%}.node-5{bottom:20px;right:11%}.spark{position:absolute;color:#bb8855;font-size:20px}.spark-one{left:8%;top:83px}.spark-two{right:13%;bottom:87px;font-size:14px}.showcase-caption{text-align:center;margin:5px 0 18px}.showcase-caption h2{font-size:21px;margin:0 0 8px;letter-spacing:.02em}.showcase-caption p{font-size:13px;color:#947b66;margin:0}.tech-selector{display:flex;flex-wrap:wrap;justify-content:center;gap:7px}.tech-selector button{border:1px solid #e5d2be;border-radius:20px;padding:7px 11px;background:#fffaf2;color:#826249;font:inherit;font-size:11px;cursor:pointer;transition:background .2s,transform .2s}.tech-selector button:hover{transform:translateY(-2px);background:#f2dfc9}.tech-selector button.active{background:#a2633d;color:#fff;border-color:#a2633d}.tech-selector button:focus-visible{outline:2px solid #8b512d;outline-offset:3px}.tech-detail{display:flex;align-items:center;gap:13px;min-height:97px;margin-top:17px;padding:15px;border-radius:16px;border:1px solid #fff;background:#fffaf4b8}.detail-mark{font-size:22px;font-weight:800;min-width:43px;text-align:center}.tech-detail strong{font-size:14px;display:flex;flex-wrap:wrap;align-items:center;gap:8px}.tech-detail strong span{font-size:10px;font-weight:400;color:#927963}.tech-detail p{font-size:12px;line-height:1.7;color:#806b5c;margin:5px 0 0}.showcase-footer{display:flex;justify-content:center;gap:18px;margin-top:20px;font-size:11px;color:#987b63}.showcase-footer i{font-style:normal;color:#c6a382}
@keyframes tech-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
@keyframes orbit-turn{from{transform:translate(-50%,-50%) rotate(-25deg)}to{transform:translate(-50%,-50%) rotate(335deg)}}
@media(max-width:1100px) and (min-width:961px){.tech-showcase{padding:26px 18px}.floating-tech{padding:9px 8px;gap:5px;font-size:10px}.tech-symbol{min-width:24px}.scene-core{width:115px;height:115px}}
@media(max-width:960px){.tech-showcase{border-left:0;border-top:1px solid #ead8c6}.tech-selector,.tech-detail{width:100%;max-width:480px;align-self:center}}
@media(max-width:420px){.tech-showcase{padding:24px 15px}.small-note{font-size:10px}.floating-tech{padding:9px 8px;gap:5px;font-size:10px}.tech-symbol{min-width:24px}.scene-core{width:112px;height:112px}.scene-core>span{font-size:25px}.node-0{left:8%}.node-1{right:7%}.node-4{left:1%}.orbit-two{width:290px}.showcase-caption h2{font-size:19px}}
@media(prefers-reduced-motion:reduce){.floating-tech,.orbit-two{animation:none}.tech-selector button{transition:none}}

.tech-showcase{isolation:isolate}
.tech-showcase:before{content:'';position:absolute;inset:0;z-index:-1;background-image:radial-gradient(#9c694332 .8px,transparent .8px);background-size:20px 20px;mask-image:linear-gradient(transparent,#000 35%,transparent 85%);pointer-events:none}
.tech-scene{height:330px;margin-top:24px}
.circuit-map{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
.circuit-line{fill:none;stroke:#a7805d;stroke-width:1;opacity:.24}
.circuit-signal{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-dasharray:4 160;opacity:.35;animation:signal-flow 6s linear infinite}
.illuminated .circuit-line{stroke:currentColor;opacity:.6;stroke-width:1.5}
.illuminated .circuit-signal{opacity:1;stroke-width:3}
.floating-tech{cursor:pointer;font-family:inherit;transition:box-shadow .25s,border-color .25s,background .25s}
.floating-tech:hover,.floating-tech.chosen{border-color:var(--accent);background:#fff8ec;box-shadow:0 12px 28px #80512d24,0 0 0 3px color-mix(in srgb,var(--accent) 12%,transparent)}
.floating-tech:focus-visible{outline:2px solid var(--accent);outline-offset:5px}
.scene-core{background:linear-gradient(135deg,#fff6e7,#dcb28c);box-shadow:0 18px 40px #80512d30,inset 0 0 0 9px #ffffff40}
.core-ring{position:absolute;inset:-9px;border-radius:50%;border:1px dashed #a56b3f70;animation:core-turn 40s linear infinite}
.showcase-heading .small-note,.showcase-caption p,.showcase-footer{color:#795b44}
.tech-detail{background:linear-gradient(120deg,#fff8edeb,#f3e0c9e8);border-color:#fff5e5;box-shadow:0 8px 24px #80512d0d}
@keyframes signal-flow{to{stroke-dashoffset:-328}}
@keyframes core-turn{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.circuit-signal,.core-ring{animation:none}.floating-tech{transition:none}}

.tech-scene{height:420px}
.node-0{top:20px;left:10%}.node-1{top:20px;right:10%}
.node-2{top:114px;left:0}.node-3{top:114px;right:0}
.node-4{top:254px;bottom:auto;left:0}.node-5{top:254px;bottom:auto;right:2%}
.node-6{bottom:20px;left:10%}.node-7{bottom:20px;right:6%}
@media(max-width:420px){.node-0,.node-6{left:4%}.node-1,.node-7{right:4%}.scene-core{width:104px;height:104px}.scene-core small{font-size:9px}}

.tech-scene{height:370px}
.globe-label{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;pointer-events:none;text-shadow:0 2px 12px #fff4e1}
.globe-label span{display:block;font-size:24px;font-weight:800;color:#79492e}.globe-label small{display:block;margin-top:8px;font-size:10px;color:#795b44}
.node-0{top:15px;left:5%}.node-1{top:15px;right:5%}
.node-2{top:155px;left:0}.node-3{top:155px;right:0}
.node-4{top:auto;bottom:12px;left:0}.node-5{top:auto;bottom:12px;right:4%}
@media(max-width:420px){.globe-label span{font-size:19px}.node-2,.node-3{font-size:9px;padding:8px 5px;gap:4px}}

.tech-scene .floating-tech{right:auto;bottom:auto;animation:none;white-space:nowrap;will-change:transform;max-width:48%;padding:9px 10px;gap:6px;font-size:11px}
.globe-label{z-index:1}
.rotation-toggle{align-self:center;background:#fff4e5;border:1px solid #c49d7b;color:#795138;border-radius:20px;padding:6px 14px;margin:0 0 16px;cursor:pointer;font:inherit;font-size:12px}
.rotation-toggle:focus-visible{outline:2px solid #976346;outline-offset:3px}
@media(max-width:420px){.tech-scene .floating-tech{font-size:10px;padding:8px 6px;gap:4px}.tech-scene .tech-symbol{min-width:22px;font-size:11px}}
</style>
