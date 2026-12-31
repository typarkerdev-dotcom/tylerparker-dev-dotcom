<script setup lang="ts">
// Off the home page, the section links lead back to it. A case study gets its own links and says where you are.
const path = useRoute().path
const home = path === '/' ? '' : '/'
const caseStudy = path.startsWith('/case-studies/last-frame-standing')
const links = caseStudy
  ? [
      { href: '#discovery', label: 'Discovery' },
      { href: '#design', label: 'Design' },
      { href: '#build', label: 'Build' },
      { href: '#deploy', label: 'Deploy' }
    ]
  : [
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
      <p v-if="caseStudy" class="where">Case study</p>
      <nav :aria-label="caseStudy ? 'On this page' : 'Main'">
        <a v-for="l in links" :key="l.href" :href="(caseStudy ? '' : home) + l.href">{{ l.label }}</a>
      </nav>
      <PlayButton />
    </div>
  </header>
</template>
