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
    { name: 'theme-color', content: '#eef2fa' }
  ],
  link: [
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Literata:opsz,wght@7..72,500;7..72,600&display=swap' }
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
          <p class="sum">I made it for movie fans who care what happens behind the scenes, and took it from an idea to a live game.</p>
          <div class="cta">
            <a class="btn solid" href="/last-frame-standing">Play the game</a>
            <a class="btn" href="https://github.com/typarkerdev-dotcom/last-frame-standing">See the code</a>
          </div>
        </div>
        <img src="/case-studies/last-frame-standing/pick-desktop.webp" alt="The pick screen, with a big 1994 marquee sign and six posters to choose from" width="1440" height="900">
        <dl class="glance">
          <div><dt>My part</dt><dd>The scope, the rules, the design direction and every merge</dd></div>
          <div><dt>Built with</dt><dd>Nuxt, TypeScript, Postgres and Claude Code</dd></div>
          <div><dt>Went live</dt><dd>December 30, 2026, ahead of a February 17 plan</dd></div>
        </dl>
      </div>
    </section>
    <div class="wrap read">
      <nav class="toc" aria-label="On this page">
        <a href="#discovery">Discovery</a>
        <a href="#design">Design</a>
        <a href="#build">Build</a>
        <a href="#deploy">Deploy</a>
      </nav>
      <div>
        <CaseDiscovery />
        <CaseDesign />
        <CaseBuild />
        <CaseDeploy />
        <section class="closing" aria-label="Where to go next">
          <div class="cta">
            <a class="btn solid" href="/last-frame-standing">Play the game</a>
            <a class="btn" href="/">Back to my portfolio</a>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
