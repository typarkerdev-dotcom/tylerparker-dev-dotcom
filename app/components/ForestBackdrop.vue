<script setup lang="ts">
// Three layers of pine silhouettes with slow fog between them and a few fireflies.
// Drawn once at build time as SVG; the motion is CSS only, so the page ships no JavaScript.

const W = 1440
const H = 300

// Small seeded random so the server and the browser draw the same trees.
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// One pine: four stacked tiers, each a little narrower, ending in a point.
const f = (n: number) => Math.round(n * 10) / 10

function pine(x: number, h: number, base: number) {
  const w = h * 0.46
  const tiers = 4
  const left: string[] = [`${f(x - w / 2)},${f(base)}`]
  for (let i = 1; i < tiers; i++) {
    const y = base - h * 0.22 * i
    const hw = (w / 2) * (1 - 0.22 * i)
    left.push(`${f(x - hw * 0.45)},${f(y)}`, `${f(x - hw)},${f(y)}`)
  }
  const apex = `${f(x)},${f(base - h)}`
  const right = left.map(p => {
    const [px, py] = p.split(',').map(Number)
    return `${f(2 * x - px)},${py}`
  }).reverse()
  return `M${[...left, apex, ...right].join(' L')}Z`
}

function layer(seed: number, count: number, minH: number, maxH: number) {
  const r = rng(seed)
  const step = W / count
  let d = `M0,${H - 6} H${W} V${H} H0Z `
  for (let i = 0; i < count; i++) {
    const x = i * step + r() * step
    d += pine(x, minH + r() * (maxH - minH), H - r() * 6) + ' '
  }
  return d
}

const far = layer(7, 46, 70, 150)
const mid = layer(21, 30, 110, 210)
const near = layer(42, 15, 150, 290)

const r = rng(99)
const flies = Array.from({ length: 12 }, () => ({
  left: `${4 + r() * 92}%`,
  bottom: `${10 + r() * 70}%`,
  delay: `${(r() * 8).toFixed(2)}s`,
  duration: `${(7 + r() * 6).toFixed(2)}s`
}))

</script>

<template>
  <div class="pointer-events-none absolute inset-x-0 bottom-0 h-[230px] md:h-[300px]" aria-hidden="true">
    <svg :viewBox="`0 0 ${W} ${H}`" preserveAspectRatio="xMidYMax slice" class="absolute inset-0 h-full w-full">
      <path :d="far" fill="#2a5a52" fill-opacity="0.45" />
    </svg>
    <div class="fog fog-a absolute inset-x-0 bottom-16 h-28" />
    <svg :viewBox="`0 0 ${W} ${H}`" preserveAspectRatio="xMidYMax slice" class="absolute inset-0 h-full w-full">
      <path :d="mid" fill="#123a33" />
    </svg>
    <div class="fog fog-b absolute inset-x-0 bottom-4 h-24" />
    <span v-for="(f, i) in flies" :key="i" class="firefly absolute"
      :style="{ left: f.left, bottom: f.bottom, animationDelay: f.delay, animationDuration: f.duration }" />
    <svg :viewBox="`0 0 ${W} ${H}`" preserveAspectRatio="xMidYMax slice" class="absolute inset-0 h-full w-full">
      <path :d="near" fill="#08201d" />
    </svg>
  </div>
</template>
