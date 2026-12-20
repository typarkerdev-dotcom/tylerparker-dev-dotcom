<script setup lang="ts">
// A sun shower: a warm sun glowing at the top of the margin with light rain falling through it.
// Positions are seeded so every build draws the same scene; the motion is CSS only.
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
    <!-- the sun, with a soft halo -->
    <div class="sun absolute left-1/2 top-10 h-20 w-20 -translate-x-1/2 rounded-full" />
    <!-- faint beams spreading down from it -->
    <svg viewBox="0 0 160 600" preserveAspectRatio="none" class="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="sunbeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffd98a" stop-opacity=".35" />
          <stop offset="1" stop-color="#ffd98a" stop-opacity="0" />
        </linearGradient>
      </defs>
      <polygon class="ray" points="76,80 84,80 140,520 100,520" fill="url(#sunbeam)" />
      <polygon class="ray" style="animation-delay:-4s" points="76,80 84,80 50,520 10,520" fill="url(#sunbeam)" />
    </svg>
    <!-- rain, slanted a little, catching the light -->
    <div class="absolute -inset-x-6 inset-y-0 rotate-[10deg]">
      <div v-for="(d, i) in drops" :key="i" class="rain-fall absolute inset-x-0 top-0 h-full"
        :style="{ animationDuration: d.duration, animationDelay: d.delay }">
        <span class="raindrop absolute top-0" :style="{ left: d.left, height: d.len, opacity: d.opacity }" />
      </div>
    </div>
  </div>
</template>
