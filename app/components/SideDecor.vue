<script setup lang="ts">
// A strip of art that lives in a section's side margin. It sits behind the content,
// ignores the pointer, and only shows on screens wide enough that the margin has room.
// `wide` is for sections whose content runs wider, so the art waits for a bigger screen.
defineProps<{ side: 'left' | 'right'; wide?: boolean }>()
</script>

<template>
  <div aria-hidden="true"
    class="pointer-events-none absolute inset-y-0 z-0 hidden"
    :class="[
      side === 'left' ? 'left-0' : 'right-0',
      wide ? 'w-28 min-[1400px]:block min-[1700px]:w-40' : 'w-32 xl:block 2xl:w-40'
    ]">
    <slot />
  </div>
</template>
