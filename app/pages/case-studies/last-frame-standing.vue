<script setup lang="ts">
import '~/assets/css/case-study.css'

const title = 'Last Frame Standing case study | Tyler Parker'
const description = 'How I designed and built Last Frame Standing, a movie game where you keep one film a year until one is left.'
useHead({
  title,
  meta: [
    { name: 'description', content: description },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description }
  ]
})
</script>

<template>
  <div class="case">
    <section class="hero">
      <div class="wrap">
        <div>
          <p class="eyebrow">Case study</p>
          <h1>Last Frame Standing</h1>
          <p class="role">A movie game where you keep one film a year until one is left.</p>
          <p class="sum">I made it for movie fans who care what happens behind the scenes, and took it from an idea to a live game. This page covers how it started, how the screens were designed, how it was built and tested, and what comes next.</p>
          <PlayButton large>Play it now</PlayButton>
        </div>
        <nav class="toc" aria-label="On this page">
          <a href="#discovery"><b>Discovery</b><span>The idea, and who it's for</span></a>
          <a href="#design"><b>Design</b><span>The screens, and what changed</span></a>
          <a href="#build"><b>Build</b><span>Stack, data and testing</span></a>
          <a href="#deploy"><b>Deploy</b><span>What shipped, and what's next</span></a>
        </nav>
      </div>
    </section>
    <div class="ground" aria-hidden="true" />
    <CaseDiscovery />
    <CaseDesign />
    <CaseBuild />
    <CaseDeploy />
    <section class="closing">
      <div class="wrap">
        <h2>See it for yourself</h2>
        <p>Play a run, or read the code behind it.</p>
        <div class="cta">
          <PlayButton large>Play Last Frame Standing</PlayButton>
          <a class="btn" href="https://github.com/typarkerdev-dotcom/last-frame-standing">See the code on GitHub</a>
        </div>
      </div>
    </section>
  </div>
</template>
