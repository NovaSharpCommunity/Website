<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
    src: { type: String, required: true },
    density: { type: Number, default: 40 }, // 每 10,000px²(100×100) 的粒子数
    radius: { type: Number, default: 50 }, // 鼠标斥力半径 (px)
    force: { type: Number, default: 10 }, // 斥力强度
    spring: { type: Number, default: 0.05 }, // 回位弹簧强度
    damping: { type: Number, default: 0.88 }, // 阻尼
})

const canvas = ref(null)
let ctx = null,
    raf = 0,
    particles = [],
    imgEl = null
let W = 0,
    H = 0
const mouse = { x: -9999, y: -9999 }
// 只有"能悬停 + 指针精细"（鼠标/触控板）的设备才启用鼠标交互
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches

/* —— 布局：采样图片 → 粒子安家（挂载时和 resize 时都走这里） —— */
function layout() {
    if (!imgEl || !imgEl.naturalWidth) return
    const el = canvas.value
  
    // 1. 摘掉上一轮的内联尺寸，让 CSS 类全权决定盒子
    el.style.width = ''
    el.style.height = ''
  
    // 2. 量"纯 CSS 状态"下的自己
    const box = el.getBoundingClientRect()
    console.log('[layout] measured:', box.width, 'x', box.height)
    if (box.width === 0) return
  
    // 3. 位图 + 内联钉死，双尺寸同步
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    W = box.width
    H = box.height
    el.width  = W * dpr
    el.height = H * dpr
    el.style.width  = W + 'px'
    el.style.height = H + 'px'
  
    ctx = el.getContext('2d')
    ctx.scale(dpr, dpr)
 
    // 密度 → 目标粒子数：密度 × 容器有多少个"万块"
    const target = Math.round((props.density * W * H) / 10000)

    // 图片按容器等比缩放后采样
    const iw = imgEl.naturalWidth,
        ih = imgEl.naturalHeight
    const fit = Math.min(W / iw, H / ih) // contain：完整显示、居中留边
    const off = document.createElement('canvas')
    off.width = Math.max(1, Math.round(iw * fit))
    off.height = Math.max(1, Math.round(ih * fit))
    const c = off.getContext('2d')
    c.drawImage(imgEl, 0, 0, off.width, off.height)
    const data = c.getImageData(0, 0, off.width, off.height).data

    // 由目标数反推采样步长，密度含义成立的关键
    const step = Math.max(1, Math.round(Math.sqrt((off.width * off.height) / target)))
    const ox = (W - off.width) / 2
    const oy = (H - off.height) / 2

    particles = []
    for (let y = 0; y < off.height; y += step)
        for (let x = 0; x < off.width; x += step) {
            const i = (y * off.width + x) * 4
            if (data[i + 3] > 128)
                // alpha 过半才取，透明底 Logo 适用
                particles.push({
                    ox: x + ox,
                    oy: y + oy,
                    x: x + ox,
                    y: y + oy,
                    vx: 0,
                    vy: 0,
                    color: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`,
                })
        }
}

/* —— 动画循环 —— */
function frame() {
    if (ctx) {
        ctx.clearRect(0, 0, W, H)
        const r2 = props.radius * props.radius
        for (const p of particles) {
            const dx = p.x - mouse.x,
                dy = p.y - mouse.y
            const d2 = dx * dx + dy * dy
            if (d2 < r2 && d2 > 0.01) {
                // 鼠标斥力（越近推越狠）
                const d = Math.sqrt(d2)
                const f = (1 - d / props.radius) * props.force
                p.vx += (dx / d) * f
                p.vy += (dy / d) * f
            }
            p.vx += (p.ox - p.x) * props.spring // 弹簧回家
            p.vy += (p.oy - p.y) * props.spring
            p.vx *= props.damping // 阻尼耗能
            p.vy *= props.damping
            p.x += p.vx
            p.y += p.vy
            ctx.fillStyle = p.color
            ctx.fillRect(p.x, p.y, 1.5, 1.5)
        }
    }
    raf = requestAnimationFrame(frame)
}

/* —— 事件 —— */
const onMove = (e) => {
    const r = canvas.value.getBoundingClientRect()
    mouse.x = e.clientX - r.left
    mouse.y = e.clientY - r.top
}
const onLeave = () => {
    mouse.x = mouse.y = -9999
}

let resizeTimer = 0
const onResize = () => {
    console.log('[resize] fired') 
    // 防抖：拖窗口过程中不反复重建
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(() => {
        console.log('[resize] debounce end, calling layout')           // ← 调试行
        layout()
    }, 200)
}

onMounted(() => {
    imgEl = new Image()
    imgEl.crossOrigin = 'anonymous'
    imgEl.onload = layout
    imgEl.src = props.src
  
    if (canHover) {
      window.addEventListener('mousemove', onMove)
      document.addEventListener('mouseleave', onLeave)
    }
    window.addEventListener('resize', onResize)
    frame()
  })
  
  onUnmounted(() => {
    cancelAnimationFrame(raf)
    clearTimeout(resizeTimer)
    window.removeEventListener('mousemove', onMove)
    document.removeEventListener('mouseleave', onLeave)
    window.removeEventListener('resize', onResize)
  })

onUnmounted(() => {
    cancelAnimationFrame(raf)
    clearTimeout(resizeTimer)
    window.removeEventListener('mousemove', onMove)
    window.removeEventListener('resize', onResize)
    document.removeEventListener('mouseleave', onLeave)
})
</script>

<template>
    <canvas ref="canvas" />
</template>
