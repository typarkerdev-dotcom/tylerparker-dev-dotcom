<script setup lang="ts">
const props = withDefaults(defineProps<{ count?: number; seed?: number }>(), { count: 9, seed: 5 })
const r = seeded(props.seed)
const needles = Array.from({ length: props.count }, () => ({
  left: `${Math.round(r() * 85)}%`,
  duration: `${(11 + r() * 9).toFixed(1)}s`,
  delay: `-${(r() * 18).toFixed(1)}s`,
  tilt: `${Math.round(r() * 70 - 35)}deg`
}))
</script>

<template>
  <div class="absolute inset-0 overflow-hidden">
    <div v-for="(n, i) in needles" :key="i" class="needle-fall absolute inset-x-0 top-0 h-full"
      :style="{ animationDuration: n.duration, animationDelay: n.delay }">
      <span class="needle absolute top-0" :style="{ left: n.left, '--tilt': n.tilt, animationDuration: `calc(${n.duration} / 3)` }" />
    </div>
  </div>
</template>
