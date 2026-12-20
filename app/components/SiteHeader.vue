<script setup lang="ts">
const links = [
  { href: '#perspective', label: 'Perspective' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' }
]
</script>

<template>
  <header class="no-print sticky top-0 z-40 border-b border-line/60 bg-ink/90 backdrop-blur">
    <nav class="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5" aria-label="Main">
      <a href="#main" class="font-display font-extrabold uppercase text-2xl leading-none tracking-tight">
        Tyler Parker<span class="text-marquee">.</span>
      </a>
      <ul class="flex items-center gap-x-4 text-sm font-medium text-dim sm:gap-x-6">
        <li v-for="l in links" :key="l.href" class="hidden sm:block">
          <a :href="l.href" class="transition-colors hover:text-marquee">{{ l.label }}</a>
        </li>
        <li>
          <a href="/Tyler_Parker_Resume.pdf" download class="rounded-full border border-marquee px-4 py-1.5 text-marquee transition hover:bg-marquee hover:text-ink">Resume PDF</a>
        </li>
      </ul>
    </nav>
  </header>
</template>
