<script setup lang="ts">
const img = (name: string) => `/case-studies/last-frame-standing/${name}.webp`
const FIGMA = 'Z8n8F0Echo57p52Zlpyfjn'

const steps = [
  { name: 'start', title: 'Set up the run', text: 'Choose a genre track and a start year once, then press Play.', alt: 'Start sheet with a choice of All Genres or Horror, a start year of 1992 and a brass Play button' },
  { name: 'pick', title: 'Pick a film', text: 'Up to six posters from one year. One click keeps a film, or you skip the year.', alt: 'Pick screen with a big 1994 marquee sign, the headline Pick your 1994 film, six posters and a Skip this year button' },
  { name: 'reveal', title: 'See what it cost', text: 'The poster takes over the screen with its director and budget. Then the next year comes in by itself.', alt: 'Reveal with one large poster ringed by marquee bulbs, the director, and a ticket stub that says Budget $14 million' },
  { name: 'decade', title: 'Pick a winner for each decade', text: 'After the last year, the films you kept face each other one decade at a time.', alt: 'Decade final with the headline Pick your 1980s winner above nine posters' },
  { name: 'gauntlet', title: 'Run the gauntlet', text: 'Every film you kept goes into a random bracket, two at a time.', alt: 'Gauntlet round 1 with the headline Which film goes on and two posters side by side' },
  { name: 'crown', title: 'Crown one film', text: 'The last one left is your last frame standing. Then you can look back at every year of the run.', alt: 'Winning poster ringed by marquee bulbs above the words Last Frame Standing' }
]
</script>

<template>
  <section id="design" class="design">
    <div class="wrap">
      <h2>Design</h2>
      <p class="lede">Each screen asks for one decision. The look comes from old movie theaters, with marquee bulbs, velvet red and brass.</p>

      <p class="note">These are the Figma frames for desktop and phone. The films in them are made up.</p>
      <ol class="flow">
        <li v-for="(s, i) in steps" :key="s.name">
          <div class="frames">
            <img class="desk" :src="img(`${s.name}-desktop`)" :alt="s.alt" width="1440" height="900" loading="lazy">
            <img class="phone" :src="img(`${s.name}-phone`)" :alt="`The same screen on a phone: ${s.title}`" width="390" height="844" loading="lazy">
          </div>
          <h3><span aria-hidden="true">{{ i + 1 }}</span> {{ s.title }}</h3>
          <p>{{ s.text }}</p>
        </li>
      </ol>

      <!-- A picture that links to the file. The Figma embed stayed blank on the preview. -->
      <a class="file" :href="`https://www.figma.com/design/${FIGMA}/?node-id=7-340`">
        <img :src="img('figma-cover')" alt="" width="640" height="384" loading="lazy">
        <div>
          <h3>See the whole design file</h3>
          <p>Every screen, component, color and type style is in Figma. The game's code uses the same values.</p>
          <p class="go">Open it in Figma</p>
          <p class="note">You don't need a Figma account to look around.</p>
        </div>
      </a>
    </div>
  </section>
</template>
