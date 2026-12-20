<script setup lang="ts">
const props = withDefaults(defineProps<{ flip?: boolean }>(), { flip: false })
const branch = [[0, 18], [70, 20], [150, 120]]
const needles: string[] = []
for (let i = 0; i <= 34; i++) {
  const t = i / 34
  const p = quad(branch[0], branch[1], branch[2], t)
  const len = 22 - t * 10
  for (const s of [-1, 1]) {
    const a = p.a + s * 0.9 + 0.35
    needles.push(`M${r1(p.x)},${r1(p.y)} L${r1(p.x + Math.cos(a) * len)},${r1(p.y + Math.sin(a) * len)}`)
  }
}
// a smaller twig dropping off the branch
const twig = [[60, 22], [80, 60], [70, 130]]
for (let i = 1; i <= 16; i++) {
  const t = i / 16
  const p = quad(twig[0], twig[1], twig[2], t)
  const len = 16 - t * 7
  for (const s of [-1, 1]) {
    const a = p.a + s * 1.0
    needles.push(`M${r1(p.x)},${r1(p.y)} L${r1(p.x + Math.cos(a) * len)},${r1(p.y + Math.sin(a) * len)}`)
  }
}
const d = needles.join(' ')
</script>

<template>
  <svg viewBox="0 0 170 160" class="sway absolute top-0 w-full"
    :class="props.flip ? 'right-0 -scale-x-100 origin-top-right' : 'left-0 origin-top-left'">
    <path d="M0,18 Q70,20 150,120 M60,22 Q80,60 70,130" fill="none" stroke="#5a3a24" stroke-width="3" stroke-linecap="round" />
    <path :d="d" fill="none" stroke="#2f6a52" stroke-width="1.6" stroke-linecap="round" opacity=".85" />
  </svg>
</template>
