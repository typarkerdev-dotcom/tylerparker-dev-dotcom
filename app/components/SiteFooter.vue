<script setup lang="ts">
import resume from '~/data/resume.json'
</script>

<template>
  <footer class="site-footer"><div class="wrap">{{ resume.name }} · {{ resume.location }}</div></footer>
</template>
