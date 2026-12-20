<script setup lang="ts">
import resume from '~/data/resume.json'
</script>

<template>
  <footer id="contact" class="relative scroll-mt-16 overflow-hidden border-t border-cedar/40 bg-bark">
    <SideDecor side="right" wide><DecorFox /></SideDecor>
    <div class="relative z-10 mx-auto grid max-w-5xl gap-8 px-5 py-14 md:grid-cols-[1.3fr_1fr] md:py-16">
      <div>
        <p class="text-sm font-medium text-marquee">Contact</p>
        <h2 class="reveal mt-3 font-display font-extrabold uppercase text-4xl leading-tight md:text-5xl">
          Building something people love? <span class="text-ember/70">Let's talk.</span>
        </h2>
        <div class="mt-8"><ContactForm /></div>
      </div>
      <ul class="flex flex-col justify-end gap-3 text-lg md:pb-1">
        <li><a :href="`mailto:${resume.email}`" class="underline decoration-line underline-offset-4 hover:decoration-marquee">{{ resume.email }}</a></li>
        <li><a :href="resume.linkedin" target="_blank" rel="noopener" class="underline decoration-line underline-offset-4 hover:decoration-marquee">LinkedIn</a></li>
        <li><a href="/Tyler_Parker_Resume.pdf" download class="underline decoration-line underline-offset-4 hover:decoration-marquee">Download my resume (PDF)</a></li>
        <li class="text-sm text-dim">{{ resume.location }}</li>
      </ul>
    </div>
    <div class="sprockets h-4 bg-umber" aria-hidden="true" />
  </footer>
</template>
