<script setup lang="ts">
// From the Jira board on December 30, 2026. Update it when a release ships.
const roadmap = [
  { name: 'Live now', note: 'v1', items: [
    { name: 'Keep one film per year', text: 'With an Undo, and a Skip for weak years.' },
    { name: 'Genre tracks', text: 'Play every genre, or stay in one.' },
    { name: 'Budgets', text: 'See what a film cost after you pick it.' },
    { name: 'Decade finals and the gauntlet', text: 'Your keepers face off until one film is left.' },
    { name: 'Saved runs', text: 'Close the tab and pick up where you left off.' },
    { name: 'A short tutorial', text: 'Three steps before your first run.' }
  ] },
  { name: 'Next', note: 'After v1', items: [
    { name: 'Film details', text: 'See who wrote, shot, scored and starred in a film you kept.' },
    { name: 'Shared people', text: 'Find out which people your kept films have in common.' },
    { name: 'Box Office Bet', text: 'Four films from one year. Tap the one that cost the most.' },
    { name: 'Trivia', text: 'Guess which of four films a cast or crew question is about.' },
    { name: 'Career Gauntlet', text: 'One director or actor, from first film to latest.' },
    { name: 'Film facts', text: 'A short story from behind the scenes, once the source is settled.' },
    { name: 'Past runs', text: 'Look back at the films you crowned, with no account.' }
  ] },
  { name: 'Later', note: 'Not scheduled', items: [
    { name: 'Taste profile', text: 'A short read on your taste in films, based on your keepers.' },
    { name: 'Timeline', text: 'Test how well you know when films came out.' },
    { name: 'Era Relay', text: 'A different director or actor for each era.' },
    { name: 'Genre Gauntlet', text: 'One genre, with a taste profile to match. It may end up as part of genre tracks.' }
  ] }
]
</script>

<template>
  <section id="deploy" class="deploy">
    <div class="wrap">
      <h2>Deploy</h2>
      <p class="lede">The game went live on December 30, 2026. The plan was February 17, 2027. <a href="/last-frame-standing">You can play it here</a>, on a phone or a computer, with no account.</p>
      <p class="lede">It runs as its own project with its own database, and this site passes visitors through to it. I can update the game without touching the portfolio.</p>

      <h3 class="sub">What moved, and why</h3>
      <dl class="stack">
        <div><dt>Taste profile</dt><dd>Moved to Later. The movie data it depended on has limited terms of use, and its film suggestions need a search project I haven't built yet.</dd></div>
        <div><dt>Film facts</dt><dd>Moved to Next, because of the TMDB terms <a href="#build">covered in Build</a>.</dd></div>
        <div><dt>Security hardening</dt><dd>Moved to Next to make room for the decade finals, then finished in time for launch after all. That covers the threat model, security headers and request limits.</dd></div>
      </dl>

      <h3 id="roadmap" class="sub">The roadmap</h3>
      <p class="lede">The next version leans further into what happens behind the scenes, for the movie fans I had in mind from the start.</p>
      <div class="roadmap">
        <div v-for="r in roadmap" :key="r.name">
          <h4>{{ r.name }} <span>{{ r.note }}</span></h4>
          <ul>
            <li v-for="i in r.items" :key="i.name"><b>{{ i.name }}</b> {{ i.text }}</li>
          </ul>
        </div>
      </div>
      <p class="note">Taken from my Jira board on December 30, 2026. Next and Later are plans, and they can change.</p>

      <h3 id="measuring" class="sub">What I'm measuring</h3>
      <div class="facts">
        <p>The game keeps daily totals for runs started and finished, years skipped, decade finals finished, gauntlets started and completed, and how often people play again. They're anonymous counts, with nothing stored about the player.</p>
        <p>It's too early to say what they show. The game just launched, and some of the first plays are my own. I haven't set targets either, because I want to see what normal looks like first.</p>
        <p>The first things I'll look at are how many people finish a run, and which years get skipped the most. A year with a lot of skips may need a better list of films.</p>
      </div>
    </div>
  </section>
</template>
