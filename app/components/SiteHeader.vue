<script setup lang="ts">
// Off the home page, the section links lead back to it.
const home = useRoute().path === '/' ? '' : '/'
const links = [
  { href: '#perspective', label: 'Perspective' },
  { href: '#work', label: 'Work' },
  { href: '#building', label: 'Building' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' }
]
</script>

<template>
  <header class="site-header">
    <div class="wrap">
      <a class="mark" :href="home || '#top'">Tyler Parker<span>.</span></a>
      <nav aria-label="Main">
        <a v-for="l in links" :key="l.href" :href="home + l.href">{{ l.label }}</a>
      </nav>
      <PlayButton />
    </div>
  </header>
</template>
