<script setup lang="ts">
const img = (name: string) => `/case-studies/last-frame-standing/${name}.webp`
const FIGMA = 'Z8n8F0Echo57p52Zlpyfjn'

const steps = [
  { name: 'start', title: 'Set up the run', text: 'Choose a genre track and a start year once, then press Play.', alt: 'Start sheet with a choice of All Genres or Horror, a start year of 1992 and a brass Play button' },
  { name: 'pick', title: 'Pick a film', text: 'Up to six posters from one year. One click keeps a film, or you skip the year.', alt: 'Pick screen with a big 1994 marquee sign, the headline Pick your 1994 film, six posters and a Skip this year button' },
  { name: 'reveal', title: 'See what it cost', text: 'The poster takes over the screen with its director and budget. Then the next year comes in by itself.', alt: 'Reveal with one large poster ringed by marquee bulbs, the director, and a ticket stub that says Budget $14 million' },
  { name: 'decade', title: 'Pick a winner for each decade', text: 'After the last year, the films you kept face each other one decade at a time.', alt: 'Decade final with the headline Pick your 1980s winner above nine posters' },
  { name: 'gauntlet', title: 'Run the gauntlet', text: 'Every film you kept goes into a random bracket, two at a time.', alt: 'Gauntlet round 1 with the headline Which film goes on and two posters side by side' },
  { name: 'crown', title: 'Crown one film', text: 'The last one left is your last frame standing.', alt: 'Winning poster ringed by marquee bulbs above the words Last Frame Standing' },
  { name: 'end', title: 'Look back', text: 'Every year of the run, with what you kept and what you skipped.', alt: 'End of run screen with the winning film beside a list of every year from 1980 to 2009' }
]
</script>

<template>
  <section id="design" class="design">
    <div class="wrap">
      <h2>Design</h2>
      <p class="lede">Each screen asks for one decision. The look comes from old movie theaters, with marquee bulbs, velvet red and brass.</p>

      <h3 class="sub">The main flow, screen by screen</h3>
      <p class="lede">These are the Figma frames for desktop and phone. The films in them are made up.</p>
      <ol class="flow">
        <li v-for="(s, i) in steps" :key="s.name">
          <div>
            <span class="num" aria-hidden="true">{{ i + 1 }}</span>
            <h4>{{ s.title }}</h4>
            <p>{{ s.text }}</p>
          </div>
          <div class="frames" :class="{ solo: s.name === 'end' }">
            <img class="desk" :src="img(`${s.name}-desktop`)" :alt="s.alt" width="1440" :height="s.name === 'end' ? 1013 : 900" loading="lazy">
            <img v-if="s.name !== 'end'" class="phone" :src="img(`${s.name}-phone`)" :alt="`The same screen on a phone: ${s.title}`" width="390" height="844" loading="lazy">
          </div>
        </li>
      </ol>

      <h3 class="sub">The design file</h3>
      <p class="lede">The screens share one set of colors, type and components. The colors, spacing and type carry over into the code as CSS variables, so the game matches the file.</p>
      <iframe class="figma" title="Last Frame Standing design file in Figma, view only" :src="`https://embed.figma.com/design/${FIGMA}?node-id=4-5&embed-host=tylerparkerdev`" loading="lazy" allowfullscreen />
      <p class="note"><a :href="`https://www.figma.com/design/${FIGMA}/?node-id=4-5`">Open the file in Figma</a> if it doesn't load here.</p>

      <h3 class="sub">What changed once I played it</h3>
      <p class="lede">I tried early builds on a preview link. Two problems showed up that I hadn't caught in Figma. The pictures are the Figma frames for each version. I haven't tested it with other players yet. That's next, and what it changes will go here.</p>

      <article class="change">
        <h4>Keeping a film took three clicks</h4>
        <p>You clicked a poster, then Keep this film, then Next year. That's 102 clicks if you keep a film in every year of a 34 year run, and I wanted the game to feel snappy. Now one click keeps the film, the reveal plays and the next year follows. Since one click is all it takes, I added an Undo.</p>
        <div class="pair">
          <figure>
            <figcaption><b>Before</b> Three clicks a year</figcaption>
            <img :src="img('pick-v1')" alt="First pick screen, with one poster selected and two buttons at the bottom edge, Skip this year and Keep this film" width="1440" height="900" loading="lazy">
            <img :src="img('reveal-v1')" alt="First reveal, with a smaller poster, a budget ticket beside it and a Next year button" width="1440" height="900" loading="lazy">
          </figure>
          <figure>
            <figcaption><b>After</b> One click a year</figcaption>
            <img :src="img('pick-v2')" alt="Second pick screen, with no Keep button, and Undo 1994 pick and Skip this year right under the posters" width="1440" height="900" loading="lazy">
            <img :src="img('reveal-desktop')" alt="New reveal, with a poster that fills the height of the screen and no buttons" width="1440" height="900" loading="lazy">
          </figure>
        </div>
      </article>

      <article class="change">
        <h4>It wasn't clear what to click</h4>
        <p>I noticed this on the decade final. The instructions were easy to miss and nothing said the posters were buttons. I fixed it there first, then made the same change to the yearly pick, shown here.</p>
        <div class="pair">
          <figure>
            <figcaption><b>Before</b> One small gray line of instructions</figcaption>
            <img :src="img('pick-v2')" alt="Pick screen with a large year sign, a small gray line of instructions and plain posters" width="1440" height="900" loading="lazy">
          </figure>
          <figure>
            <figcaption><b>After</b> A headline, and a Pick label on every poster</figcaption>
            <img :src="img('pick-v3')" alt="Pick screen with a smaller year sign, the headline Pick your 1995 film and a brass Pick label on each poster" width="1440" height="900" loading="lazy">
          </figure>
        </div>
      </article>
    </div>
  </section>
</template>
