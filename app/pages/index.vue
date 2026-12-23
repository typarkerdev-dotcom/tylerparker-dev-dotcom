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
          <p v-for="p in resume.intro" :key="p" class="sum">{{ p }}</p>
          <div class="cta">
            <a class="btn solid" :href="`mailto:${resume.email}`">Email me</a>
            <a class="btn" :href="resume.linkedin" target="_blank" rel="noopener">LinkedIn</a>
            <a class="btn" href="/Tyler_Parker_Resume.pdf" download>Resume</a>
          </div>
        </div>
        <div class="art">
          <svg class="ridge scene" viewBox="0 0 480 400" role="img" aria-label="A laptop floating in the sky with an incoming call from your next team on its screen">
            <g opacity=".85">
              <circle class="star" cx="40" cy="40" r="1.6" /><circle class="star" cx="96" cy="88" r="1.2" /><circle class="star" cx="30" cy="190" r="1.8" />
              <circle class="star" cx="452" cy="34" r="1.4" /><circle class="star" cx="440" cy="210" r="1.2" /><circle class="star" cx="20" cy="300" r="1.1" />
              <circle class="star" cx="300" cy="14" r="1.3" /><circle class="star" cx="466" cy="300" r="1.4" /><circle class="star" cx="150" cy="20" r="1" />
            </g>
            <circle cx="240" cy="180" r="170" fill="#d9ec9f" opacity=".07" />
            <ellipse class="float-shadow" cx="240" cy="352" rx="150" ry="11" fill="#06201a" opacity=".55" />
            <g class="float">
              <!-- lid -->
              <rect x="78" y="58" width="324" height="214" rx="16" fill="#e7ece9" />
              <rect x="78" y="58" width="324" height="214" rx="16" fill="none" stroke="#ffffff" stroke-opacity=".7" stroke-width="2" />
              <rect x="90" y="70" width="300" height="190" rx="8" fill="#0a2c22" />
              <circle cx="240" cy="64" r="2.2" fill="#9fb0a8" />
              <!-- screen: a team chat app -->
              <g>
                <rect x="94" y="74" width="292" height="182" rx="5" fill="#f4f7f4" />
                <path d="M99 74h61v182h-61a5 5 0 0 1-5-5V79a5 5 0 0 1 5-5z" fill="#174c3c" />
                <rect x="104" y="84" width="34" height="6" rx="3" fill="#ffffff" opacity=".9" />
                <rect x="104" y="102" width="40" height="5" rx="2.5" fill="#ffffff" opacity=".45" />
                <rect x="100" y="113" width="54" height="13" rx="4" fill="#ffffff" opacity=".16" />
                <rect x="104" y="117" width="34" height="5" rx="2.5" fill="#ffffff" opacity=".9" />
                <rect x="104" y="134" width="44" height="5" rx="2.5" fill="#ffffff" opacity=".45" />
                <rect x="104" y="148" width="30" height="5" rx="2.5" fill="#ffffff" opacity=".45" />
                <rect x="104" y="162" width="38" height="5" rx="2.5" fill="#ffffff" opacity=".45" />
                <rect x="160" y="74" width="226" height="20" fill="#ffffff" />
                <rect x="170" y="81" width="48" height="6" rx="3" fill="#16201c" opacity=".8" />
                <g fill="#dfe6e1"><circle cx="176" cy="112" r="7" fill="#174c3c" /><rect x="188" y="106" width="44" height="5" rx="2.5" fill="#c3ccc7" /><rect x="188" y="115" width="110" height="5" rx="2.5" />
                  <circle cx="176" cy="140" r="7" fill="#c3ccc7" /><rect x="188" y="134" width="36" height="5" rx="2.5" fill="#c3ccc7" /><rect x="188" y="143" width="90" height="5" rx="2.5" />
                  <circle cx="176" cy="168" r="7" fill="#d9ec9f" /><rect x="188" y="162" width="50" height="5" rx="2.5" fill="#c3ccc7" /><rect x="188" y="171" width="70" height="5" rx="2.5" /></g>
                <!-- incoming call card -->
                <g class="call">
                  <rect x="232" y="160" width="146" height="88" rx="10" fill="#16201c" />
                  <circle class="ring-pulse" cx="254" cy="186" r="13" fill="none" stroke="#e8553d" stroke-width="2" />
                  <circle class="ring-pulse late" cx="254" cy="186" r="13" fill="none" stroke="#e8553d" stroke-width="2" />
                  <circle cx="254" cy="186" r="13" fill="#e8553d" />
                  <circle cx="254" cy="182" r="4.2" fill="#fff" /><path d="M246.5 193a7.5 5.5 0 0 1 15 0z" fill="#fff" />
                  <text x="274" y="182" font-family="Inter, sans-serif" font-size="8" font-weight="600" fill="#ffffff" fill-opacity=".6">Incoming call</text>
                  <text x="274" y="195" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#ffffff">Your next team</text>
                  <circle cx="281" cy="226" r="10" fill="#e8553d" /><path d="M275.5 228a8 8 0 0 1 11 0" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none" />
                  <circle class="answer" cx="329" cy="226" r="10" fill="#3aa76d" /><path d="M323.5 225a8 8 0 0 0 11 0" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none" transform="rotate(180 329 225)" />
                </g>
                <path d="M94 74h150l-90 182H99a5 5 0 0 1-5-5z" fill="#ffffff" opacity=".07" />
              </g>
              <!-- base -->
              <path d="M64 272h352l26 22H38z" fill="#d6ddd9" />
              <path d="M96 276h288l10 8H86z" fill="#b9c4bf" opacity=".7" />
              <rect x="38" y="293" width="404" height="9" rx="4.5" fill="#aab6b0" />
              <rect x="210" y="293" width="60" height="4" rx="2" fill="#8d9a94" />
            </g>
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
              <p v-if="j.summary">{{ j.summary }}</p>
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
