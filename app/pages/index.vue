<script setup lang="ts">
import resume from '~/data/resume.json'
</script>

<template>
  <div>
    <!-- Intro -->
    <section class="relative overflow-hidden">
      <div class="pointer-events-none absolute inset-0" aria-hidden="true">
        <div class="absolute -top-40 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-marquee/12 blur-[110px]" />
        <div class="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cedar/20 blur-[100px]" />
        <div class="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-moss/15 blur-[110px]" />
      </div>
      <ForestBackdrop />
      <div class="relative z-10 mx-auto grid max-w-5xl items-center gap-10 px-5 pb-40 pt-12 md:grid-cols-[1.6fr_1fr] md:pb-56 md:pt-20">
        <div>
          <p class="rise flex items-center gap-2.5 text-sm font-medium text-marquee">
            <span class="bulb" aria-hidden="true" />Now showing in {{ resume.location }}
          </p>
          <h1 class="rise rise-2 mt-5 font-display font-extrabold uppercase text-6xl leading-[0.92] tracking-tight md:text-7xl lg:text-8xl">
            Tyler Parker<span class="text-marquee">.</span>
          </h1>
          <p class="rise rise-3 mt-4 text-xl font-medium text-ember md:text-2xl">{{ resume.headline }}</p>
          <div class="rise rise-4 mt-6 space-y-4 text-lg leading-relaxed text-paper/80">
            <p v-for="p in resume.summary" :key="p">{{ p }}</p>
          </div>
          <div class="no-print mt-8 flex flex-wrap gap-3">
            <a href="/Tyler_Parker_Resume.pdf" download class="rounded-full bg-marquee px-6 py-3 font-medium text-ink transition hover:bg-paper">Download resume</a>
            <a :href="`mailto:${resume.email}`" class="rounded-full border border-line px-6 py-3 font-medium transition hover:border-marquee hover:text-marquee">Email me</a>
            <a :href="resume.linkedin" target="_blank" rel="noopener" class="rounded-full border border-line px-6 py-3 font-medium transition hover:border-marquee hover:text-marquee">LinkedIn</a>
          </div>
        </div>
        <figure class="no-print mx-auto w-56 sm:w-64 md:w-full md:max-w-xs">
          <img src="/tyler.webp" alt="Tyler Parker smiling, wearing a red flannel shirt" width="400" height="500"
            fetchpriority="high" decoding="async" class="block h-auto w-full select-none" draggable="false" />
        </figure>
      </div>
    </section>

    <!-- Perspective -->
    <section id="perspective" class="relative scroll-mt-16 overflow-hidden border-t border-line/60 bg-film">
      <SideDecor side="left"><DecorFerns /></SideDecor>
      <SideDecor side="right"><DecorRays /></SideDecor>
      <div class="relative z-10 mx-auto max-w-3xl px-5 py-16 md:py-20">
        <p class="text-sm font-medium text-marquee">{{ resume.perspective.label }}</p>
        <h2 class="reveal mt-3 font-display font-extrabold uppercase text-4xl leading-none md:text-5xl">{{ resume.perspective.title }}</h2>
        <div class="mt-8 space-y-5 text-lg leading-relaxed text-paper/85 md:text-xl">
          <p v-for="p in resume.perspective.paragraphs" :key="p">{{ p }}</p>
        </div>
      </div>
    </section>

    <!-- Selected work -->
    <section class="relative overflow-hidden border-t border-cedar/40 bg-bark">
      <SideDecor side="left" wide><DecorTrunkOwl /></SideDecor>
      <SideDecor side="right" wide><DecorSunShower /></SideDecor>
      <div class="relative z-10 mx-auto max-w-5xl px-5 py-16 md:py-20">
        <p class="text-sm font-medium text-marquee">Selected work</p>
        <h2 class="reveal mt-3 font-display font-extrabold uppercase text-4xl leading-none md:text-5xl">Problems I've solved.</h2>
        <div class="mt-10 space-y-10">
          <article v-for="h in resume.highlights" :key="h.title" class="border-t border-cedar/50 pt-7">
            <h3 class="max-w-3xl font-display font-extrabold uppercase text-3xl leading-none md:text-4xl">{{ h.title }}</h3>
            <p class="mt-2 text-ember/80">{{ h.role }}</p>
            <ul class="mt-4 max-w-3xl list-disc space-y-2.5 pl-5 text-lg text-paper/85 marker:text-marquee">
              <li v-for="pt in h.points" :key="pt">{{ pt }}</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <!-- Experience -->
    <section id="experience" class="relative scroll-mt-16 overflow-hidden border-t border-line/60">
      <SideDecor side="left" wide><DecorBough /></SideDecor>
      <SideDecor side="right" wide><DecorFilmStrip /></SideDecor>
      <div class="relative z-10 mx-auto max-w-5xl px-5 py-16 md:py-20">
        <p class="text-sm font-medium text-marquee">Experience</p>
        <h2 class="reveal mt-3 font-display font-extrabold uppercase text-4xl leading-none md:text-5xl">Every side of a software team.</h2>
        <div class="mt-10 space-y-10">
          <article v-for="j in resume.jobs" :key="j.role + j.years" class="grid gap-2 border-t border-line pt-7 md:grid-cols-[11rem_1fr] md:gap-6">
            <p class="text-sm font-medium text-dim md:pt-2">{{ j.years }}</p>
            <div>
              <h3 class="font-display font-extrabold uppercase text-3xl">{{ j.role }}</h3>
              <p class="text-marquee">{{ j.org }}</p>
              <ul class="mt-4 list-disc space-y-2 pl-5 text-paper/80 marker:text-marquee">
                <li v-for="pt in j.points" :key="pt">{{ pt }}</li>
              </ul>
            </div>
          </article>
          <article class="grid gap-2 border-t border-line pt-7 md:grid-cols-[11rem_1fr] md:gap-6">
            <p class="text-sm font-medium text-dim md:pt-2">Now</p>
            <div>
              <h3 class="font-display font-extrabold uppercase text-3xl">Current project</h3>
              <p class="mt-3 text-paper/80">{{ resume.current }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Skills and education -->
    <section id="skills" class="relative scroll-mt-16 overflow-hidden border-t border-line/60 bg-reel">
      <SideDecor side="left" wide><DecorMoss /></SideDecor>
      <SideDecor side="right" wide><DecorLichen /></SideDecor>
      <div class="relative z-10 mx-auto max-w-5xl px-5 py-16 md:py-20">
        <p class="text-sm font-medium text-marquee">Skills</p>
        <h2 class="reveal mt-3 font-display font-extrabold uppercase text-4xl leading-none md:text-5xl">Tools of the trade.</h2>
        <div class="mt-10 grid gap-8 md:grid-cols-3">
          <div v-for="s in resume.skills" :key="s.group">
            <h3 class="text-sm font-medium text-dim">{{ s.group }}</h3>
            <ul class="mt-3 flex flex-wrap gap-2">
              <li v-for="t in s.items" :key="t" class="rounded-full border border-cedar/50 bg-umber/40 px-3.5 py-1.5 text-sm">{{ t }}</li>
            </ul>
          </div>
        </div>
        <div class="mt-14 grid gap-3 border-t border-line pt-7 md:grid-cols-[11rem_1fr] md:gap-6">
          <h3 class="text-sm font-medium text-dim">Education and certifications</h3>
          <ul class="space-y-2 text-paper/80"><li v-for="e in resume.education" :key="e">{{ e }}</li></ul>
        </div>
      </div>
    </section>
  </div>
</template>
