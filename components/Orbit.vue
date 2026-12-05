<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
    items:   { type: Array, required: true },
    gap:     { type: Number, default: 220 },   // 相邻卡片中心距（弧长 px），≥ 卡片高度
    radius:  { type: String, default: 'clamp(16em, 40vmin, 28em)' },
    centerX: { type: String, default: '0rem' },
    travel:  { type: String, default: '320vh' },
})

const section = ref(null)
const probe = ref(null)
const rot = ref(0)
const rPx = ref(0)
const reduceMotion = ref(false)

/* 探针：让浏览器把 calc(cqw/em/vh) 混合值算成 px */
function measure() {
    rPx.value = probe.value?.getBoundingClientRect().width || 0
}

/* 纯计算：弧线上的位置 + 深度（0=弧端最远，1=正中） */
function position(i) {
    const n = props.items.length
    const step = props.gap / rPx.value
    const total = step * (n - 1)
    const th = Math.PI / 2 - total / 2 + i * step + (rot.value * Math.PI) / 180
    const x = rPx.value * Math.sin(th)
    const y = -rPx.value * Math.cos(th)
    const dev = Math.min(1, Math.abs(y) / rPx.value)
    return { x, y, depth: 1 - dev * dev }
}

/* 组件只管几何，把 --depth 留给调用方做视觉 */
function itemStyle(i) {
    if (!rPx.value) return {}
    const { x, y, depth } = position(i)
    return {
        transform: `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px))`,
        '--depth': depth.toFixed(3),
    }
}

let raf = 0
function onScroll() {
    cancelAnimationFrame(raf)
    raf = requestAnimationFrame(() => {
        const el = section.value
        if (!el || reduceMotion.value) return
        const total = el.offsetHeight - window.innerHeight
        const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total))
        const step = props.gap / rPx.value
        // 逆序：p=0 时第一张卡在正中，向上运送，最后一张到达时结束
        rot.value = step * (props.items.length - 1) * (0.5 - p) * 180 / Math.PI
    })
}

let resizeTimer = 0
function onResize() {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(measure, 150)
}

onMounted(() => {
    reduceMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    onScroll()
})
onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onResize)
    clearTimeout(resizeTimer)
    cancelAnimationFrame(raf)
})
</script>

<template>
  <section ref="section" class="orbit" :style="{ height: travel }">
    <div class="sticky" :style="{ '--orbit-r': radius, '--center-x': centerX }">
      <div ref="probe" class="probe" />

      <header>
        <slot name="center">
          <h2><b>我们的设计哲学</b></h2>
          <p class="upper">Our design principle</p>
        </slot>
      </header>

      <div v-for="(item, i) in items" :key="i" class="arc-item" :style="itemStyle(i)">
        <slot name="card" :item="item" :index="i" :depth="position(i).depth">
          <article class="card">
            <b>{{ item.title }}</b>
            <p v-html="item.body" />
          </article>
        </slot>
      </div>
    </div>
  </section>
</template>

<style scoped>
.orbit {
    position: relative;
}

.sticky {
    position: sticky;
    top: 0;
    height: 100vh;
    height: 100lvh;
    /* 没有 overflow —— 裁切由 body 的 overflow-x: clip 在视口缘完成 */
}

.probe {
    position: absolute;
    visibility: hidden;
    width: var(--orbit-r);
    height: 0;
    pointer-events: none;
}

header {
    position: absolute;
    top: 50%;
    left: var(--center-x);      /* .sticky 的左缘 = 内容栏左缘，直接用 */
    transform: translateY(-50%);
    z-index: 20;
    text-align: left;
}

.arc-item {
    position: absolute;
    top: 50%;
    left: var(--center-x);
    will-change: transform;
}

/* 兜底卡片（不传 #card 时） */
.card {
    width: min(20em, 80vw);
    padding: 1.5em;
    background: var(--color-gray-9);
    border: 1px solid var(--color-gray-7);
    opacity: calc(0.35 + 0.65 * var(--depth, 1));
    transform: scale(calc(0.78 + 0.22 * var(--depth, 1)));
}

.card :deep(code) {
    font-family: var(--font-mono);
    color: var(--accent);
}
</style>