<script setup lang="ts">
// What the existing game's screens showed on December 18, 2026, and the answer to each.
const lessons = [
  { name: 'Starting', them: 'Seven ways to start, over a moving wall of posters.', me: 'One start sheet with a genre track, a start year and Play.' },
  { name: 'Picking', them: 'Ten posters a year. On a phone, the skip button sits five rows down.', me: 'Up to six posters, and Skip is always on screen.' },
  { name: 'The movies', them: 'Not much about the movies themselves.', me: 'The director and the budget after every pick.' }
]
const rules = [
  { name: 'One decision per screen' },
  { name: 'Five or six posters a year' },
  { name: 'Quiet progress at the edge' },
  { name: 'Set up once' },
  { name: 'Phone first' },
  { name: 'Quiet by default' },
  { name: 'Details only after the pick', changed: 'The budget made it into v1. The film facts come later.' },
  { name: 'Title only until you tap', changed: 'A tap now keeps the film, so the director shows up in the reveal.' }
]
</script>

<template>
  <section id="discovery">
    <div class="wrap">
      <h2>Discovery</h2>
      <p class="lede">I found a game where you save one movie from every year. It was fun to play, but it felt bloated, and there wasn't much about the movies themselves.</p>
      <p class="lede">I wanted a more streamlined version for deep cinephiles, the people who enjoy knowing what happened behind the scenes and follow the actors and directors they love. It was also a way to show how I work with AI, and how I manage a project from beginning to end.</p>

      <h3 class="sub">What I learned from the game that already exists</h3>
      <table class="versus">
        <thead><tr><td /><th scope="col">The existing game</th><th scope="col">My version</th></tr></thead>
        <tbody>
          <tr v-for="l in lessons" :key="l.name"><th scope="row">{{ l.name }}</th><td>{{ l.them }}</td><td>{{ l.me }}</td></tr>
        </tbody>
      </table>
      <p class="note">Based on its start and pick screens on December 18, 2026, at desktop and phone sizes.</p>

      <h3 class="sub">Eight rules for a calmer game</h3>
      <p class="lede">That comparison turned into eight design rules. Six held up, and two changed along the way.</p>
      <ol class="rules">
        <li v-for="r in rules" :key="r.name"><b>{{ r.name }}</b><template v-if="r.changed"> Changed. {{ r.changed }}</template></li>
      </ol>

      <h3 class="sub">What I left out of v1</h3>
      <div class="facts">
        <p>My first twist was an AI taste profile. It would read the films you kept, describe your taste and suggest what to watch next. It was an opportunity to show I can build AI features, but the movie data it depended on came with limited terms of use, so I cut it.</p>
        <p>The plan had also grown to seven game modes on the same movie database. I kept v1 to the main one, so I could finish a whole game before starting another.</p>
        <p>What makes the game its own now is the focus on what happens behind the scenes. Today you see the director and the budget. Actors and trivia aren't in the game yet, and they're next on <a href="#roadmap">the roadmap</a>.</p>
      </div>

      <h3 class="sub">How I managed it</h3>
      <p class="lede">I planned five phases, split the work into tickets in Jira and gave each one a release. By December 30, 2026, 43 of the 53 tickets for v1 were done. Most new ideas went to a later release. I made three calls along the way.</p>
      <dl class="stack">
        <div><dt>End with a winner</dt><dd>A run used to end on a list of the films you kept, which felt flat. I added about two days of work for finals that leave one film standing.</dd></div>
        <div><dt>Scan for security from the start</dt><dd>I moved the planned launch from February 12 to February 17 to fit regular scans into v1.</dd></div>
        <div><dt>Choose what to measure first</dt><dd>I picked <a href="#measuring">the numbers to watch</a> before I built the game screens.</dd></div>
      </dl>
    </div>
  </section>
</template>
