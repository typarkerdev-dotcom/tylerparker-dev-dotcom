<script setup lang="ts">
// What the existing game's screens showed on December 18, 2026, and the answer to each.
const lessons = [
  { name: 'Starting', them: 'Seven ways to start, over a moving wall of posters.', me: 'One start sheet with a genre track, a start year and Play.' },
  { name: 'Picking', them: 'Ten posters a year. On a phone, the skip button sits five rows down.', me: 'Up to six posters, and Skip is always on screen.' },
  { name: 'The movies', them: 'Not much about the movies themselves.', me: 'The director and the budget after every pick.' }
]
const rules = [
  { name: 'One decision per screen', text: 'Kept.' },
  { name: 'Five or six posters a year', text: 'Kept.' },
  { name: 'Quiet progress at the edge', text: 'Kept, as a thin strip.' },
  { name: 'Set up once', text: 'Kept, on the start sheet.' },
  { name: 'Phone first', text: 'Kept. The whole pick fits on one screen.' },
  { name: 'Quiet by default', text: 'Kept. The game has no sound at all.' },
  { name: 'Details only after the pick', text: 'Changed. The budget made it into v1, and the film facts come later.' },
  { name: 'Title only until you tap', text: 'Changed. A tap now keeps the film, so the director shows up in the reveal.' }
]
// Planned dates, from the roadmap written on December 23, 2026.
const phases = [
  { when: 'Dec 23 to Jan 1', what: 'Close open reviews, read the data terms and pick what to measure.' },
  { when: 'Jan 4 to 15', what: 'Set up the database, load the films and finish the screens.' },
  { when: 'Jan 19 to Feb 2', what: 'Build the game from first pick to final.' },
  { when: 'Feb 3 to 17', what: 'Test it, fix it and launch.' },
  { when: 'Feb 18 to 24', what: 'Finish this case study.' }
]
</script>

<template>
  <section id="discovery">
    <div class="wrap">
      <h2>Discovery</h2>
      <p class="lede">I found a game where you save one movie from every year. It was fun to play, but it felt bloated, and there wasn't much about the movies themselves. I wanted to make a more streamlined version for people who care how movies get made.</p>
      <p class="lede">It was also a way to show how I work with AI, and how I manage a project from beginning to end.</p>

      <h3 class="sub">Who it's for</h3>
      <div class="facts">
        <p>Deep cinephiles. They enjoy knowing what happened behind the scenes, and they follow the actors and directors they love.</p>
        <p>That's who I had in mind, not something I've proven. I haven't interviewed or surveyed any players yet.</p>
      </div>

      <h3 class="sub">What I learned from the game that already exists</h3>
      <dl class="stack">
        <div v-for="l in lessons" :key="l.name">
          <dt>{{ l.name }}</dt>
          <dd><b>There:</b> {{ l.them }}<br><b>Here:</b> {{ l.me }}</dd>
        </div>
      </dl>
      <p class="note">Based on its start and pick screens on December 18, 2026, at desktop and phone sizes.</p>

      <h3 class="sub">Eight rules for a calmer game</h3>
      <p class="lede">That comparison turned into eight design rules. Six held up, and two changed along the way.</p>
      <ol class="rules">
        <li v-for="r in rules" :key="r.name"><b>{{ r.name }}</b> {{ r.text }}</li>
      </ol>

      <h3 class="sub">The idea I cut</h3>
      <div class="facts">
        <p>My first twist was an AI taste profile. At the end of a run, AI would read the films you kept, describe your taste and suggest what to watch next. It was an opportunity to show I can build AI features, but the movie data it depended on came with limited terms of use. I took it out of v1.</p>
        <p>What makes the game its own now is the focus on what happens behind the scenes: directors, actors, budgets and trivia. Today you see the director and the budget. Actors and trivia aren't in the game yet, and they're where I want to take it next.</p>
      </div>

      <h3 class="sub">Seven modes, and why v1 has one</h3>
      <div class="facts">
        <p>The plan grew to seven game modes that could all run on the same movie database. I kept v1 to the main one, so I could finish a whole game before starting another.</p>
        <p>Several of the others already fit the behind the scenes focus. Box Office Bet is about budgets, Trivia starts with questions about the cast and crew, and Career Gauntlet follows one director or actor. They're all on <a href="#roadmap">the roadmap</a>.</p>
      </div>

      <h3 class="sub">How I managed it</h3>
      <p class="lede">I split the work into tickets in Jira and gave each one a release. By December 30, 2026, 43 of the 53 tickets for v1 were done. Most new ideas went to a later release instead of into v1.</p>
      <p class="lede">I planned five phases, with launch on February 17, 2027. The game went live early, on December 30.</p>
      <dl class="stack">
        <div v-for="p in phases" :key="p.when"><dt>{{ p.when }}</dt><dd>{{ p.what }}</dd></div>
      </dl>

      <h4 class="after">Three calls I made along the way</h4>
      <dl class="stack">
        <div><dt>End with a winner</dt><dd>A run used to end on a list of the films you kept, which felt flat. I added finals that leave one film standing, and planned about two more days for them.</dd></div>
        <div><dt>Scan for security from the start</dt><dd>I moved the planned launch from February 12 to February 17 to fit regular security scans into v1.</dd></div>
        <div><dt>Choose what to measure first</dt><dd>I picked the numbers to watch before I built the game screens. <a href="#measuring">They're listed in Deploy</a>.</dd></div>
      </dl>

      <h3 class="sub">What players say</h3>
      <div class="facts">
        <p>Coming soon. I plan to survey people who play v1, and what I learn will go here. I want to know if six films feels like a real choice, and which behind the scenes details people care about most.</p>
      </div>
    </div>
  </section>
</template>
