<template><div ref="host" class="particle-globe" aria-hidden="true"><div v-if="fallback" class="globe-fallback"></div></div></template>
<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
const props = defineProps({ accent: { type: String, default: '#a2633d' }, paused: Boolean })
const emit = defineEmits(['rotation'])
const host = ref(null), fallback = ref(true)
let renderer, scene, camera, group, points, resizeObserver, visibilityObserver, frame = 0, disposed = false, visible = true, motion, cleanup = () => {}
let targetX = 0, targetY = 0, last = 0, angle = 0
function draw(time = 0) {
  frame = 0
  if (!renderer || disposed) return
  const delta = Math.min((time - last) / 1000 || 0, .05); last = time
  if (!motion.matches && !props.paused) angle += delta * .22
  emit('rotation', angle)
  group.rotation.y = angle + targetX * .22
  group.rotation.x += ((.18 + targetY * .15) - group.rotation.x) * .06
  renderer.render(scene, camera)
  if (visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(draw)
}
function resume() {
  cancelAnimationFrame(frame); frame = 0; last = performance.now()
  if (visible && !document.hidden) draw(last)
}
watch(() => props.accent, value => { points?.material.color.set(value); if (motion?.matches) resume() })
onMounted(async () => {
  try {
    const T = await import('three')
    if (disposed) return
    motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setClearColor(0x000000, 0)
    host.value.appendChild(renderer.domElement)
    scene = new T.Scene(); camera = new T.PerspectiveCamera(42, 1, .1, 30); camera.position.z = 6.5
    group = new T.Group(); scene.add(group)
    // 用均匀球面采样生成粒子，避免每帧创建对象。
    const positions = new Float32Array(850 * 3)
    for (let i = 0; i < 850; i++) {
      const y = 1 - (i / 849) * 2, radius = Math.sqrt(1 - y * y), theta = i * 2.399963
      positions[i * 3] = Math.cos(theta) * radius * 1.5
      positions[i * 3 + 1] = y * 1.5
      positions[i * 3 + 2] = Math.sin(theta) * radius * 1.5
    }
    const geometry = new T.BufferGeometry(); geometry.setAttribute('position', new T.BufferAttribute(positions, 3))
    const material = new T.PointsMaterial({ color: props.accent, size: .026, transparent: true, opacity: .8, depthWrite: false })
    points = new T.Points(geometry, material); group.add(points)
    const meshGeometry = new T.IcosahedronGeometry(1.43, 1)
    const edges = new T.EdgesGeometry(meshGeometry); meshGeometry.dispose()
    group.add(new T.LineSegments(edges, new T.LineBasicMaterial({ color: '#a87550', transparent: true, opacity: .22 })))
    for (let i = 0; i < 3; i++) {
      const orbit = new T.Mesh(new T.TorusGeometry(1.85 + i * .13, .008, 6, 160), new T.MeshBasicMaterial({ color: i === 1 ? '#fff4db' : '#ae784c', transparent: true, opacity: .55 }))
      orbit.rotation.x = .65 + i * .7; orbit.rotation.y = i * .65; group.add(orbit)
    }
    const resize = () => {
      if (!host.value || !renderer) return
      const { width, height } = host.value.getBoundingClientRect()
      if (!width || !height) return
      renderer.setSize(width, height); camera.aspect = width / height; camera.updateProjectionMatrix(); resume()
    }
    const move = event => { if (motion.matches) return; const rect = host.value.getBoundingClientRect(); targetX = (event.clientX - rect.left) / rect.width - .5; targetY = (event.clientY - rect.top) / rect.height - .5 }
    const leave = () => { targetX = 0; targetY = 0 }
    const lost = event => { event.preventDefault(); cancelAnimationFrame(frame); renderer?.dispose(); renderer = null; fallback.value = true }
    const parent = host.value.parentElement
    parent.addEventListener('pointermove', move); parent.addEventListener('pointerleave', leave)
    renderer.domElement.addEventListener('webglcontextlost', lost)
    document.addEventListener('visibilitychange', resume); motion.addEventListener('change', resume)
    cleanup = () => { parent.removeEventListener('pointermove', move); parent.removeEventListener('pointerleave', leave); document.removeEventListener('visibilitychange', resume); motion.removeEventListener('change', resume) }
    resizeObserver = new ResizeObserver(resize); resizeObserver.observe(host.value)
    visibilityObserver = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; resume() }); visibilityObserver.observe(host.value)
    fallback.value = false; resize()
  } catch { fallback.value = true; renderer?.dispose(); renderer = null }
})
onBeforeUnmount(() => {
  disposed = true; cancelAnimationFrame(frame); cleanup(); resizeObserver?.disconnect(); visibilityObserver?.disconnect()
  scene?.traverse(object => { object.geometry?.dispose(); if (Array.isArray(object.material)) object.material.forEach(material => material.dispose()); else object.material?.dispose() })
  renderer?.dispose()
})
</script>
<style scoped>
.particle-globe{position:absolute;inset:0;pointer-events:none}.particle-globe :deep(canvas){display:block;width:100%;height:100%}.globe-fallback{position:absolute;inset:16% 20%;border-radius:50%;border:1px solid #b78459;background:radial-gradient(circle at 35% 30%,#fff4df,#d8af8670 65%,transparent);box-shadow:0 0 35px #b7845926}
</style>
