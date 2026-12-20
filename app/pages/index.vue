<script setup lang="ts">
import resume from '~/data/resume.json'

const pad = (n: number) => String(n).padStart(2, '0')
const stories = resume.stories
// The deck starts in order: card 01 on top, the next three peeking out below it.
const depth = (i: number) => (i > 3 ? 'hidden' : String(i))

useHead({ script: [{ src: '/deck.js', defer: true, tagPosition: 'bodyClose' }] })
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="hero">
      <div class="wrap">
        <div>
          <h1>{{ resume.name }}</h1>
          <p class="role">{{ resume.headline }}</p>
          <p v-for="p in resume.summary" :key="p" class="sum">{{ p }}</p>
          <div class="cta">
            <a class="btn solid" :href="`mailto:${resume.email}`">Email me</a>
            <a class="btn" :href="resume.linkedin" target="_blank" rel="noopener">LinkedIn</a>
            <a class="btn" href="/Tyler_Parker_Resume.pdf" download>Resume</a>
          </div>
          <ul class="hats">
            <li v-for="h in resume.hats" :key="h" class="hat">{{ h }}</li>
            <li class="hat">{{ resume.location }}</li>
          </ul>
        </div>
        <div class="art">
          <svg class="ridge" viewBox="0 0 480 400" role="img" aria-label="A pine ridge at dawn with a trail climbing from discovery to ship">
            <g opacity=".85">
              <circle class="star" cx="40" cy="40" r="1.6" /><circle class="star" cx="96" cy="78" r="1.2" /><circle class="star" cx="150" cy="28" r="1.8" />
              <circle class="star" cx="210" cy="96" r="1.2" /><circle class="star" cx="262" cy="44" r="1.5" /><circle class="star" cx="64" cy="132" r="1.1" />
              <circle class="star" cx="300" cy="18" r="1.3" /><circle class="star" cx="452" cy="34" r="1.4" /><circle class="star" cx="130" cy="150" r="1" />
            </g>
            <circle cx="360" cy="120" r="58" fill="#e8553d" opacity=".9" />
            <g class="cloud" fill="#ffffff" opacity=".14"><ellipse cx="40" cy="108" rx="46" ry="11" /><ellipse cx="62" cy="98" rx="24" ry="12" /><ellipse cx="28" cy="100" rx="16" ry="9" /></g>
            <g class="birds" fill="none" stroke="#d9ec9f" stroke-width="2" stroke-linecap="round">
              <path d="M20 70 q6 -6 12 0 q6 -6 12 0" /><path d="M46 58 q5 -5 10 0 q5 -5 10 0" /><path d="M4 54 q4 -4 8 0 q4 -4 8 0" />
            </g>
            <path d="M0 260 L60 200 L110 240 L170 170 L230 230 L290 160 L350 220 L410 180 L480 230 V400 H0Z" fill="#174c3c" />
            <g fill="#0a2c22"><path d="M40 330 l22-70 22 70z M70 340 l26-90 26 90z M140 335 l20-60 20 60z M380 330 l24-80 24 80z M420 345 l20-60 20 60z" /></g>
            <!-- trailhead cabin with smoke from the chimney -->
            <g transform="translate(150 360)">
              <path d="M0 20 L14 6 L28 20Z" fill="#e8553d" /><rect x="4" y="20" width="20" height="16" fill="#d9ec9f" />
              <rect x="11" y="26" width="6" height="10" fill="#0a2c22" /><rect x="18" y="4" width="4" height="10" fill="#0a2c22" />
              <g class="smoke" fill="#ffffff" opacity=".5"><circle cx="20" cy="0" r="3" /><circle cx="20" cy="0" r="3" /><circle cx="20" cy="0" r="3" /></g>
            </g>
            <g class="sign" transform="translate(96 332)"><rect x="3" y="8" width="3" height="30" fill="#0a2c22" /><path d="M0 0 H38 L44 7 L38 14 H0Z" fill="#d9ec9f" /><text x="5" y="11">PDX</text></g>
            <path d="M40 380 C120 360 140 320 200 300 S300 250 330 210 S390 160 420 140" fill="none" stroke="#d9ec9f" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round" />
            <g font-family="Inter, sans-serif" font-size="14" font-weight="600" fill="#fff">
              <circle cx="60" cy="375" r="7" fill="#d9ec9f" /><text x="74" y="380">Discovery</text>
              <circle cx="200" cy="300" r="7" fill="#d9ec9f" /><text x="214" y="305">Design</text>
              <circle cx="330" cy="210" r="7" fill="#d9ec9f" /><text x="250" y="200">Build</text>
              <circle cx="420" cy="140" r="7" fill="#d9ec9f" /><text x="402" y="112">Ship</text>
            </g>
            <!-- the TP badge that climbs the trail -->
            <g class="climber" aria-hidden="true"><g class="bob"><circle r="14" fill="#e8553d" stroke="#fff" stroke-width="2.5" /><text text-anchor="middle" y="4.5">TP</text></g></g>
          </svg>
        </div>
      </div>
      <div class="ground" aria-hidden="true" />
    </section>

    <!-- Perspective -->
    <section id="perspective" class="persp">
      <div class="wrap">
        <div><h2>{{ resume.perspective.title }}</h2></div>
        <div>
          <blockquote>{{ resume.perspective.quote }}</blockquote>
          <p class="lede">{{ resume.perspective.body }}</p>
        </div>
      </div>
    </section>

    <!-- Problems I've solved -->
    <section id="work" class="work">
      <div class="wrap">
        <h2>Problems I've solved</h2>
        <p class="lede">{{ resume.workIntro }}</p>
        <div class="cards">
          <article v-for="(s, i) in stories" :key="s.title" class="card" :data-depth="depth(i)"
            :style="{ '--i': Math.min(i, 3), zIndex: stories.length - i }"
            :inert="i > 0 || undefined" :aria-hidden="i > 0 ? 'true' : 'false'">
            <div class="head">
              <span class="num">{{ pad(i + 1) }}</span>
              <ul class="tags"><li v-for="t in s.tags" :key="t" class="tag">{{ t }}</li></ul>
              <h3>{{ s.title }}</h3>
              <p class="where">{{ s.where }}</p>
            </div>
            <dl>
              <dt>Problem</dt>
              <dd><p>{{ s.problem }}</p></dd>
              <dt>What I did</dt>
              <dd><ul><li v-for="d in s.did" :key="d">{{ d }}</li></ul></dd>
            </dl>
            <p class="result">{{ s.result }}</p>
            <p v-if="s.learned" class="learned">{{ s.learned }}</p>
          </article>
        </div>
        <div class="deckbar">
          <button id="deck-prev" type="button" class="ghost" aria-label="Previous story">&larr;</button>
          <span id="deck-pos" class="pos"><b>01</b> / {{ pad(stories.length) }}</span>
          <button id="deck-next" type="button">Next story <span aria-hidden="true">&rarr;</span></button>
        </div>
        <p id="deck-count" class="upnext note" aria-live="polite">Up next: <b>{{ stories[1]?.title }}</b></p>
      </div>
    </section>

    <!-- Experience -->
    <section id="experience">
      <div class="wrap">
        <h2>Every side of a software team</h2>
        <div class="tl">
          <div v-for="j in resume.jobs" :key="j.role + j.years" class="job">
            <div class="yrs">{{ j.years }}</div>
            <div>
              <h3>{{ j.role }} <span>{{ j.orgShort }}</span></h3>
              <p>{{ j.summary }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Skills and education -->
    <section id="skills" style="padding-top:0">
      <div class="wrap">
        <h2>Skills</h2>
        <div class="skills">
          <div v-for="s in resume.skills" :key="s.group">
            <h3>{{ s.group }}</h3>
            <ul><li v-for="t in s.items" :key="t">{{ t }}</li></ul>
          </div>
        </div>
        <ul class="edu" aria-label="Education and certifications">
          <li v-for="e in resume.education" :key="e.name"><b>{{ e.name }}</b>{{ e.detail }}</li>
        </ul>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="contact">
      <div class="wrap">
        <div>
          <h2>Building something people love? Let's talk.</h2>
          <div class="links">
            <a :href="`mailto:${resume.email}`">{{ resume.email }}</a>
            <a :href="resume.linkedin" target="_blank" rel="noopener">{{ resume.linkedinLabel }}</a>
            <a href="/Tyler_Parker_Resume.pdf" download>Download my resume (PDF)</a>
            <span>{{ resume.location }}</span>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  </div>
</template>
