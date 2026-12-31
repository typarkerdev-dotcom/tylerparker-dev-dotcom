<script setup lang="ts">
import '~/assets/css/case-study.css'

const title = 'Last Frame Standing case study | Tyler Parker'
const description = 'How I designed and built Last Frame Standing, a movie game where you keep one film a year until one is left.'
useHead({
  title,
  meta: [
    { name: 'description', content: description },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { name: 'theme-color', content: '#4a0e13' }
  ]
})
</script>

<template>
  <div class="case">
    <section class="hero">
      <div class="wrap">
        <div>
          <p class="eyebrow"><a href="/">Tyler Parker's portfolio</a> / Case study</p>
          <h1>Last Frame Standing</h1>
          <p class="role">A movie game where you keep one film a year until one is left.</p>
          <p class="sum">I made it for movie fans who care what happens behind the scenes, and took it from an idea to a live game.</p>
          <PlayButton large>Play it now</PlayButton>
        </div>
        <img class="still" src="/case-studies/last-frame-standing/pick-desktop.webp" alt="The pick screen, with a big 1994 marquee sign and six posters to choose from" width="1440" height="900">
        <nav class="toc" aria-label="Sections">
          <a href="#discovery">Discovery</a>
          <a href="#design">Design</a>
          <a href="#build">Build</a>
          <a href="#deploy">Deploy</a>
        </nav>
      </div>
    </section>
    <CaseDiscovery />
    <CaseDesign />
    <CaseBuild />
    <CaseDeploy />
    <section class="closing" aria-label="Play the game or see the code">
      <div class="wrap">
        <div class="cta">
          <PlayButton large>Play Last Frame Standing</PlayButton>
          <a class="btn" href="https://github.com/typarkerdev-dotcom/last-frame-standing">See the code on GitHub</a>
        </div>
      </div>
    </section>
  </div>
</template>
