<script setup lang="ts">
// Light rain falling on a slight slant. Positions are seeded so every build draws the same scene; the motion is CSS only.
const r = seeded(13)
const drops = Array.from({ length: 22 }, () => ({
  left: `${Math.round(r() * 100)}%`,
  len: `${Math.round(14 + r() * 14)}px`,
  duration: `${(1.1 + r() * 0.9).toFixed(2)}s`,
  delay: `-${(r() * 2).toFixed(2)}s`,
  opacity: (0.35 + r() * 0.45).toFixed(2)
}))
</script>

<template>
  <div class="absolute inset-0 overflow-hidden">
    <div class="absolute -inset-x-6 inset-y-0 rotate-[10deg]">
      <div v-for="(d, i) in drops" :key="i" class="rain-fall absolute inset-x-0 top-0 h-full"
        :style="{ animationDuration: d.duration, animationDelay: d.delay }">
        <span class="raindrop absolute top-0" :style="{ left: d.left, height: d.len, opacity: d.opacity }" />
      </div>
    </div>
  </div>
</template>
