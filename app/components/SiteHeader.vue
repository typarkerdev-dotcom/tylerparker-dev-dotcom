<script setup lang="ts">
// Off the home page, the section links lead back to it. A case study has its own section menu, so its header only says where you are.
const path = useRoute().path
const home = path === '/' ? '' : '/'
const caseStudy = path.startsWith('/case-studies/')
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
      <template v-if="caseStudy">
        <p class="where">Case study<span>: Last Frame Standing</span></p>
        <a class="btn" href="/last-frame-standing">Play the game</a>
      </template>
      <template v-else>
        <nav aria-label="Main">
          <a v-for="l in links" :key="l.href" :href="home + l.href">{{ l.label }}</a>
        </nav>
        <PlayButton />
      </template>
    </div>
  </header>
</template>
