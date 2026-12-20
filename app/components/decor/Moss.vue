<script setup lang="ts">
const r = seeded(31)
const tufts = Array.from({ length: 26 }, () => ({ cx: r1(r() * 160), cy: r1(150 + r() * 18), rx: r1(8 + r() * 12), fill: r() > 0.5 ? '#5d6f3a' : '#6f7f4a' }))
const shrooms = [
  { x: 40, h: 34, w: 24, delay: 0.2 },
  { x: 62, h: 22, w: 16, delay: 0.45 },
  { x: 110, h: 28, w: 20, delay: 0.7 }
]
const spores = Array.from({ length: 6 }, (_, i) => ({ left: `${15 + r() * 60}%`, bottom: `${60 + r() * 40}px`, dur: `${(5 + r() * 5).toFixed(1)}s`, delay: `-${(i * 1.3).toFixed(1)}s` }))
</script>

<template>
  <div class="absolute inset-x-0 bottom-0 h-56">
    <svg viewBox="0 0 160 175" class="absolute bottom-0 left-0 w-full overflow-visible">
      <ellipse v-for="(t, i) in tufts" :key="i" :cx="t.cx" :cy="t.cy" :rx="t.rx" :ry="t.rx * 0.55" :fill="t.fill" />
      <g v-for="(m, i) in shrooms" :key="'m' + i" class="sprout" :style="{ animationDelay: `${m.delay}s` }">
        <rect :x="m.x - 3" :y="158 - m.h" width="6" :height="m.h" rx="3" fill="#e8d5b5" />
        <path :d="`M${m.x - m.w / 2},${158 - m.h + 2} Q${m.x},${158 - m.h - m.w * 0.9} ${m.x + m.w / 2},${158 - m.h + 2} Z`" fill="#c2552f" />
        <circle :cx="m.x - m.w * 0.15" :cy="158 - m.h - m.w * 0.2" r="1.8" fill="#f3efe6" />
        <circle :cx="m.x + m.w * 0.18" :cy="158 - m.h - m.w * 0.1" r="1.4" fill="#f3efe6" />
      </g>
    </svg>
    <span v-for="(s, i) in spores" :key="'s' + i" class="spore absolute"
      :style="{ left: s.left, bottom: s.bottom, animationDuration: s.dur, animationDelay: s.delay }" />
  </div>
</template>
