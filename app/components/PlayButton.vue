<script setup lang="ts">
defineProps<{ large?: boolean }>()
</script>

<template>
  <!-- The game is its own project; vercel.json passes this address to it. -->
  <a class="playbtn" :class="{ large }" href="/last-frame-standing">
    <svg class="bulbs" aria-hidden="true">
      <rect pathLength="360" />
      <rect class="lit" pathLength="360" />
    </svg>
    <span class="face">
      <svg class="tri" viewBox="0 0 12 14" aria-hidden="true"><path d="M1 1.5v11L11 7z" /></svg>
      <span><slot>Play my <span class="extra">movie </span>game</slot></span>
    </span>
  </a>
</template>
