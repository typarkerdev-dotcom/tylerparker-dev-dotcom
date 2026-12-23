<script setup lang="ts">
import resume from '~/data/resume.json'
</script>

<template>
  <footer class="site-footer">
    <p><span>Tyler Parker · Product builder · {{ resume.location }}</span><a :href="`mailto:${resume.email}`">Email me</a></p>
    <p class="small">Built with Nuxt and a little jelly physics</p>
  </footer>
</template>
