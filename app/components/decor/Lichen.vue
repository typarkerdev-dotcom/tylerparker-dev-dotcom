<script setup lang="ts">
const r = seeded(77)
const strands = Array.from({ length: 7 }, (_, i) => {
  const x = 30 + i * 18 + r() * 6
  const len = 90 + r() * 140
  const w = 6 + r() * 5
  return { d: `M${r1(x)},10 C${r1(x - w)},${r1(len * 0.35)} ${r1(x + w)},${r1(len * 0.7)} ${r1(x - w * 0.4)},${r1(len)}`, delay: `${-(r() * 8).toFixed(1)}s` }
})
</script>

<template>
  <svg viewBox="0 0 180 260" class="absolute right-0 top-8 w-full overflow-visible">
    <path d="M180,12 Q110,4 20,14" fill="none" stroke="#4a3122" stroke-width="5" stroke-linecap="round" />
    <path v-for="(s, i) in strands" :key="i" :d="s.d" class="lichen" :style="{ animationDelay: s.delay }"
      fill="none" stroke="#9fb08a" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 5" opacity=".7" />
    <!-- a small songbird perched on the branch -->
    <g transform="translate(112 -20) scale(1.5)"><g class="bird">
      <ellipse cx="12" cy="14" rx="11" ry="7.5" fill="#3a2a1e" />
      <circle cx="22" cy="9" r="5.5" fill="#3a2a1e" />
      <path d="M27,9 L32,10 L27,11.5 Z" fill="#e8a54a" />
      <path d="M2,13 L-8,9 L0,17 Z" fill="#3a2a1e" />
      <ellipse cx="14" cy="16" rx="6" ry="4" fill="#c2552f" />
      <circle cx="23" cy="8" r="1.2" fill="#f3efe6" />
    </g></g>
  </svg>
</template>
