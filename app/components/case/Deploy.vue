<script setup lang="ts">
// From the Jira board on December 30, 2026. Update it when a release ships.
const roadmap = [
  { name: 'Live now', note: 'v1', items: [
    { name: 'Keep one film per year' },
    { name: 'Genre tracks' },
    { name: 'Directors and budgets' },
    { name: 'Decade finals and the gauntlet' },
    { name: 'Saved runs' },
    { name: 'A short tutorial' }
  ] },
  { name: 'Next', note: 'After v1', items: [
    { name: 'Film details', text: 'See who wrote, shot, scored and starred in a film you kept.' },
    { name: 'Shared people', text: 'Find out which people your kept films have in common.' },
    { name: 'Box Office Bet', text: 'Four films from one year. Tap the one that cost the most.' },
    { name: 'Trivia', text: 'Guess which of four films a cast or crew question is about.' },
    { name: 'Career Gauntlet', text: 'One director or actor, from first film to latest.' },
    { name: 'Film facts', text: 'A short story from behind the scenes, once I hear back from TMDB.' },
    { name: 'Past runs', text: 'Look back at the films you crowned, with no account.' }
  ] },
  { name: 'Later', note: 'Not scheduled', items: [
    { name: 'Taste profile', text: 'A short read on your taste in films, based on your keepers.' },
    { name: 'Timeline', text: 'Test how well you know when films came out.' },
    { name: 'Era Relay', text: 'A different director or actor for each era.' },
    { name: 'Genre Gauntlet', text: 'One genre, with a taste profile to match.' }
  ] }
]
</script>

<template>
  <section id="deploy" class="deploy">
    <div class="wrap">
      <h2>Deploy</h2>
      <p class="lede">The game went live on December 30, 2026. The plan was February 17, 2027. It runs as its own project with its own database, so I can update the game without touching this site.</p>

      <h3 id="roadmap" class="sub">The roadmap</h3>
      <p class="lede">The next version leans further into what happens behind the scenes.</p>
      <div class="roadmap">
        <div v-for="r in roadmap" :key="r.name">
          <h4>{{ r.name }} <span>{{ r.note }}</span></h4>
          <ul>
            <li v-for="i in r.items" :key="i.name"><b>{{ i.name }}</b><template v-if="i.text"> {{ i.text }}</template></li>
          </ul>
        </div>
      </div>
      <p class="note">Taken from my Jira board on December 30, 2026. Next and Later are plans, and they can change.</p>

      <h3 id="measuring" class="sub">What I'm measuring</h3>
      <div class="facts">
        <p>The game keeps anonymous daily totals, like runs started and finished, years skipped and how often people play again. Nothing is stored about the player. It's too early to say what they show. The first things I'll look at are how many people finish a run, and which years get skipped the most.</p>
      </div>
    </div>
  </section>
</template>
