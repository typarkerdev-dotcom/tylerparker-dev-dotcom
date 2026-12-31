<script setup lang="ts">
const REPO = 'https://github.com/typarkerdev-dotcom/last-frame-standing'

const stack = [
  { name: 'Nuxt and TypeScript', why: 'The game and its API live in one repo, and this site runs on Nuxt too.' },
  { name: 'Postgres on Neon', why: 'It sleeps when nobody is playing, has a free plan and connects to Vercel. I compared it with Turso, Supabase and plain JSON files first.' },
  { name: 'Drizzle', why: 'Tables and queries are written in TypeScript, and every change to the tables is kept in the repo.' },
  { name: 'Vercel', why: 'This site was already there, and every pull request gets a preview link I can play.' }
]
const tests = [
  { name: 'Unit tests', text: '226 tests cover the rules of the game, the film loader and the database queries. They run on every pull request.' },
  { name: 'Browser tests', text: '51 Playwright tests play the real build at a desktop size and a phone size. They use made-up films, so they never call TMDB. I already use Cypress, so I picked Playwright to get hands on with both.' },
  { name: 'Accessibility', text: 'An axe scan checks every screen, and one test plays a run by keyboard alone. The goal is WCAG 2.2 AA. I haven\'t tried it with a real screen reader yet.', link: { label: 'What it found', url: `${REPO}/blob/main/docs/accessibility.md` } },
  { name: 'Security', text: 'Scans check the packages, the code and the git history for known holes and leaked keys. They found two high severity package problems, and both are fixed.', link: { label: 'Threat model and scan results', url: `${REPO}/blob/main/docs/security.md` } }
]

// The data model picture. Each table is a box: x, y, width and its main columns.
const tables = [
  { name: 'genres', x: 0, y: 10, w: 230, cols: ['id', 'name', 'slug', 'is_track'] },
  { name: 'movie_genres', x: 310, y: 34, w: 230, cols: ['movie_id', 'genre_id'] },
  { name: 'movies', x: 620, y: 90, w: 210, cols: ['id', 'title', 'release_year', 'director', 'poster_path', 'vote_count', 'budget_usd', 'updated_at'] },
  { name: 'shortlists', x: 0, y: 270, w: 230, cols: ['id', 'year', 'genre_id', 'built_at'] },
  { name: 'shortlist_movies', x: 310, y: 282, w: 230, cols: ['shortlist_id', 'movie_id', 'rank, 1 to 6'] },
  { name: 'play_counts', x: 890, y: 126, w: 190, cols: ['day', 'signal', 'track', 'year', 'count'] }
]
const boxHeight = (cols: string[]) => 44 + cols.length * 24
</script>

<template>
  <section id="build" class="build">
    <div class="wrap">
      <h2>Build</h2>
      <p class="lede">The films are loaded into a database ahead of time, so the game never waits on an outside service for its lists.</p>
      <p class="lede">I built it with Claude Code. I set the scope, the rules and the design direction, and it wrote most of the code. Nothing reaches the main version until I merge it.</p>

      <h3 class="sub">The stack, and why</h3>
      <dl class="stack">
        <div v-for="s in stack" :key="s.name"><dt>{{ s.name }}</dt><dd>{{ s.why }}</dd></div>
      </dl>

      <h3 class="sub">How the data fits together</h3>
      <p class="lede">A script asks TMDB for the most voted films of each year from 1980 to 2025 and saves the top six for each year and genre track. Each year's list is cached, so a pick can load without touching the database. Runs stay in the player's browser. The server only keeps daily totals, like how many runs were started.</p>
      <div class="model" tabindex="0" role="region" aria-label="Data model diagram">
        <svg viewBox="0 0 1080 422" role="img" aria-labelledby="model-title model-desc">
          <title id="model-title">Data model</title>
          <desc id="model-desc">Six tables. Movies link to genres through movie_genres. Movies link to shortlists through shortlist_movies, which stores each film's rank from 1 to 6. A shortlist belongs to one genre, or to none for All Genres. play_counts stands alone.</desc>
          <g class="links">
            <path d="M230 80H310M540 80H580V150H620M230 340H310M540 340H580V280H620M115 150V270" />
          </g>
          <g class="ends">
            <text x="236" y="72">1</text><text x="272" y="72">many</text>
            <text x="546" y="72">many</text><text x="604" y="142">1</text>
            <text x="236" y="332">1</text><text x="272" y="332">many</text>
            <text x="546" y="332">many</text><text x="604" y="272">1</text>
            <text x="124" y="168">0 or 1</text><text x="124" y="262">many</text>
          </g>
          <g v-for="t in tables" :key="t.name" :transform="`translate(${t.x} ${t.y})`">
            <rect class="box" x="1" y="1" :width="t.w - 2" :height="boxHeight(t.cols) - 2" rx="10" />
            <path class="head" :d="`M1 34V11a10 10 0 0 1 10-10H${t.w - 11}a10 10 0 0 1 10 10V34Z`" />
            <text class="tname" x="14" y="23">{{ t.name }}</text>
            <text v-for="(c, i) in t.cols" :key="c" class="col" x="14" :y="58 + i * 24">{{ c }}</text>
          </g>
        </svg>
      </div>
      <p class="note">Main columns only. <a :href="`${REPO}/blob/main/docs/data-model.md`">See the full data model</a>. A missing budget is saved as empty, not zero, so the game can say it wasn't reported.</p>

      <h3 class="sub">Film facts, and why they're not in v1</h3>
      <div class="facts">
        <p>The plan was to show a short behind the scenes fact after each pick. AI would write two or three per film, once, using only the film's Wikipedia article. I'd check a sample by hand against the source.</p>
        <p>Then I read TMDB's terms. They don't allow its data in connection with an AI application, so I moved the facts to a later release. The game has no AI features today.</p>
        <p>On December 30, 2026, I asked TMDB in writing if AI facts from Wikipedia would fit its terms, and I'm waiting for an answer. I can build them in the meantime, but they stay out of the live game until I hear back. If the answer is no, I'll pick short Wikipedia quotes by hand instead. Either way, each one will link to its article and the CC BY-SA 4.0 license, and anything AI wrote will say so.</p>
      </div>

      <h3 class="sub">How it was tested</h3>
      <ul class="tests">
        <li v-for="t in tests" :key="t.name">
          <h4>{{ t.name }}</h4>
          <p>{{ t.text }}</p>
          <a v-if="t.link" :href="t.link.url">{{ t.link.label }}</a>
        </li>
      </ul>
      <p class="note">Test counts are from December 30, 2026. All of it is in <a :href="REPO">the GitHub repo</a>.</p>
    </div>
  </section>
</template>
