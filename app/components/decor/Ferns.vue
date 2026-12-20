<script setup lang="ts">

function frond(base: number[], tip: number[], bend: number[], leaves: number) {
  const parts: string[] = [`M${base[0]},${base[1]} Q${bend[0]},${bend[1]} ${tip[0]},${tip[1]}`]
  for (let i = 2; i <= leaves; i++) {
    const t = i / (leaves + 1)
    const p = quad(base, bend, tip, t)
    const len = 26 * Math.sin(Math.PI * Math.min(1, t * 1.15)) + 4
    for (const s of [-1, 1]) {
      const a = p.a + s * 1.15
      const ex = p.x + Math.cos(a) * len
      const ey = p.y + Math.sin(a) * len
      const cx = p.x + Math.cos(a + s * 0.5) * len * 0.6
      const cy = p.y + Math.sin(a + s * 0.5) * len * 0.6
      parts.push(`M${r1(p.x)},${r1(p.y)} Q${r1(cx)},${r1(cy)} ${r1(ex)},${r1(ey)}`)
    }
  }
  return parts.join(' ')
}
const fronds = [
  { d: frond([10, 300], [150, 90], [30, 150], 16), delay: 0, color: '#3f6b3a' },
  { d: frond([20, 300], [70, 40], [60, 160], 18), delay: 0.15, color: '#55803f' },
  { d: frond([0, 300], [160, 210], [60, 230], 12), delay: 0.3, color: '#2f5a36' }
]
</script>

<template>
  <svg viewBox="0 0 170 300" class="absolute bottom-0 left-0 w-full overflow-visible">
    <g v-for="(f, i) in fronds" :key="i" class="grow-in" :style="{ animationDelay: `${f.delay}s` }">
      <g class="fern" :style="{ animationDelay: `${-i * 2}s` }">
        <path :d="f.d" fill="none" :stroke="f.color" stroke-width="2.2" stroke-linecap="round" />
      </g>
    </g>
  </svg>
</template>
