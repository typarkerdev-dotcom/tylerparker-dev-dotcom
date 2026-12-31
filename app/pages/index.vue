<script setup lang="ts">
import resume from '~/data/resume.json'

const pad = (n: number) => String(n).padStart(2, '0')
const stories = resume.stories
// The deck starts in order: card 01 on top, the next three peeking out below it.
const depth = (i: number) => (i > 3 ? 'hidden' : String(i))
// Story numbers (0-based) that show each skill in action, and each job's stories
const skillStory: Record<string, number> = {
  'Requirements': 3, 'User research': 0, 'Stakeholder alignment': 2, 'Agile and Scrum': 1, 'Angular': 0,
  'Legacy .NET migration': 0, 'Cypress': 4, 'SQL Server': 2, 'Data analysis and ETL': 3, 'Jira': 1
}
const jobStories: Record<string, number[]> = {
  'Software Engineer': [0, 1], 'QA Engineer': [4], 'Data Integration Specialist': [3], 'Business Analyst': [2]
}
const storyShort = ['Bank suite rebuild', 'Partner suite and Scrum', 'CMS feed replacement', 'Carrier data integrations', 'Requirements into tests']

// The timeline runs from the first role to this year, oldest lane first.
const timeline = resume.jobs.map(j => { const [a, b] = j.years.split(' to ').map(Number); return { ...j, start: a, end: b } }).reverse()
const y0 = Math.min(...timeline.map(j => j.start)), y1 = Math.max(...timeline.map(j => j.end))
const years = Array.from({ length: y1 - y0 + 1 }, (_, i) => y0 + i)
const pct = (y: number) => +(((y - y0) / (y1 - y0 + 1)) * 100).toFixed(2)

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
          <svg id="laptop" class="ridge scene" viewBox="0 0 480 400" role="group" aria-label="A floating laptop whose screen moves between a user story, a passing test run and code, with an incoming call from your next team">
            <g opacity=".85">
              <circle class="star" cx="40" cy="40" r="1.6" /><circle class="star" cx="96" cy="88" r="1.2" /><circle class="star" cx="30" cy="190" r="1.8" />
              <circle class="star" cx="452" cy="34" r="1.4" /><circle class="star" cx="440" cy="210" r="1.2" /><circle class="star" cx="20" cy="300" r="1.1" />
              <circle class="star" cx="300" cy="14" r="1.3" /><circle class="star" cx="466" cy="300" r="1.4" /><circle class="star" cx="150" cy="20" r="1" />
            </g>
            <circle cx="240" cy="180" r="170" fill="#d3e2c4" opacity=".07" />
            <ellipse class="float-shadow" cx="240" cy="352" rx="150" ry="11" fill="#06201a" opacity=".55" />
            <g class="float">
              <!-- lid -->
              <rect x="78" y="58" width="324" height="214" rx="16" fill="#e7ece9" />
              <rect x="78" y="58" width="324" height="214" rx="16" fill="none" stroke="#ffffff" stroke-opacity=".7" stroke-width="2" />
              <rect x="90" y="70" width="300" height="190" rx="8" fill="#0a2c22" />
              <circle cx="240" cy="64" r="2.2" fill="#9fb0a8" />
              <!-- screen: a team chat app whose main pane cycles through a user story, a test run and code -->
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
                <g class="panes" font-family="Inter, sans-serif">
                  <g class="pane">
                    <rect x="170" y="102" width="42" height="12" rx="6" fill="#d3e2c4" /><text x="191" y="110.5" text-anchor="middle" font-size="7" font-weight="700" fill="#16201c">Product</text>
                    <text x="170" y="127" font-size="11" font-weight="700" fill="#16201c">User story</text>
                    <text x="170" y="139" font-size="7.5" fill="#4c5a54">As a user, I can see what changed before I approve.</text>
                    <text x="170" y="151" font-size="7.5" fill="#16201c"><tspan fill="#2f8a55" font-weight="700">✓</tspan> Given, when, then agreed</text>
                    <text x="170" y="162" font-size="7.5" fill="#16201c"><tspan fill="#2f8a55" font-weight="700">✓</tspan> Ready for sprint</text>
                  </g>
                  <g class="pane">
                    <rect x="170" y="102" width="26" height="12" rx="6" fill="#d3e2c4" /><text x="183" y="110.5" text-anchor="middle" font-size="7" font-weight="700" fill="#16201c">QA</text>
                    <text x="170" y="127" font-size="11" font-weight="700" fill="#16201c">End-to-end run</text>
                    <text x="170" y="140" font-size="7.5" fill="#16201c"><tspan fill="#2f8a55" font-weight="700">✓</tspan> submits a request</text>
                    <text x="170" y="151" font-size="7.5" fill="#16201c"><tspan fill="#2f8a55" font-weight="700">✓</tspan> shows the totals</text>
                    <text x="170" y="162" font-size="7.5" fill="#16201c"><tspan fill="#2f8a55" font-weight="700">✓</tspan> blocks empty fields</text>
                  </g>
                  <g class="pane">
                    <rect x="170" y="102" width="52" height="12" rx="6" fill="#d3e2c4" /><text x="196" y="110.5" text-anchor="middle" font-size="7" font-weight="700" fill="#16201c">Engineering</text>
                    <text x="170" y="127" font-size="10" font-weight="700" fill="#16201c" font-family="ui-monospace, monospace">list.component.ts</text>
                    <rect x="170" y="134" width="120" height="5" rx="2.5" fill="#174c3c" opacity=".55" />
                    <rect x="180" y="143" width="84" height="5" rx="2.5" fill="#bf4a32" opacity=".6" />
                    <rect x="180" y="152" width="140" height="5" rx="2.5" fill="#174c3c" opacity=".35" />
                    <rect x="170" y="161" width="56" height="5" rx="2.5" fill="#9fb0a8" />
                  </g>
                </g>
                <!-- incoming call card: Answer shows Tyler on a video call -->
                <g class="call" font-family="Inter, sans-serif">
                  <rect x="232" y="170" width="146" height="78" rx="10" fill="#16201c" />
                  <circle class="ring-pulse" cx="254" cy="193" r="12" fill="none" stroke="#bf4a32" stroke-width="2" />
                  <circle class="ring-pulse late" cx="254" cy="193" r="12" fill="none" stroke="#bf4a32" stroke-width="2" />
                  <circle cx="254" cy="193" r="12" fill="#bf4a32" />
                  <circle cx="254" cy="189.5" r="4" fill="#fff" /><path d="M247 200a7 5 0 0 1 14 0z" fill="#fff" />
                  <text x="273" y="189" font-size="8" font-weight="600" fill="#ffffff" fill-opacity=".6">Incoming call</text>
                  <text x="273" y="202" font-size="11" font-weight="700" fill="#ffffff">Your next team</text>
                  <circle cx="281" cy="230" r="9" fill="#bf4a32" /><path d="M276 232a7 7 0 0 1 10 0" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none" />
                  <g id="call-answer" class="answer-btn" role="button" tabindex="0" aria-label="Answer the call">
                    <circle class="hit" cx="329" cy="230" r="16" fill="#3aa76d" fill-opacity="0" />
                    <circle class="answer" cx="329" cy="230" r="9" fill="#3aa76d" /><path d="M324 229a7 7 0 0 0 10 0" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none" transform="rotate(180 329 229)" />
                  </g>
                </g>
                <!-- after Answer: a video call with Tyler -->
                <g class="video" font-family="Inter, sans-serif">
                  <rect x="94" y="74" width="292" height="182" rx="5" fill="#0a2c22" />
                  <circle cx="106" cy="87" r="3" fill="#3aa76d" /><text x="113" y="90" font-size="8" font-weight="600" fill="#ffffff" fill-opacity=".75">Connected</text>
                  <clipPath id="tp-photo"><rect x="178" y="94" width="124" height="124" rx="12" /></clipPath>
                  <rect x="178" y="94" width="124" height="124" rx="12" fill="#174c3c" />
                  <image href="/tyler.jpg" x="178" y="94" width="124" height="124" preserveAspectRatio="xMidYMid slice" clip-path="url(#tp-photo)" />
                  <text x="240" y="233" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Tyler Parker</text>
                  <text x="240" y="245" text-anchor="middle" font-size="7.5" fill="#ffffff" fill-opacity=".7">Product builder · Portland, Oregon</text>
                  <g id="call-hangup" class="hangup" role="button" tabindex="0" aria-label="Hang up">
                    <circle cx="360" cy="233" r="14" fill="#bf4a32" fill-opacity="0" />
                    <circle cx="360" cy="233" r="9" fill="#bf4a32" /><path d="M355 235a7 7 0 0 1 10 0" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none" />
                  </g>
                </g>
                <path class="glare" d="M94 74h150l-90 182H99a5 5 0 0 1-5-5z" fill="#ffffff" opacity=".07" pointer-events="none" />
              </g>
              <!-- base -->
              <path d="M64 272h352l26 22H38z" fill="#d6ddd9" />
              <path d="M96 276h288l10 8H86z" fill="#b9c4bf" opacity=".7" />
              <rect x="38" y="293" width="404" height="9" rx="4.5" fill="#aab6b0" />
              <rect x="210" y="293" width="60" height="4" rx="2" fill="#8d9a94" />
            </g>
          </svg>
          <p class="rolecap">Product, QA and engineering on one screen. Answer the call to say hi.</p>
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
              <button type="button" class="slink" :data-n="i + 1">Copy link to this story</button>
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

    <!-- Now building -->
    <section id="building" class="building">
      <div class="wrap">
        <div class="bhead">
          <h2>{{ resume.building.title }}</h2>
          <div>
            <p class="lede">{{ resume.building.body }}</p>
            <div class="tryit">
              <PlayButton large>Play Last Frame Standing</PlayButton>
              <a class="btn" href="/case-studies/last-frame-standing">Read the case study</a>
            </div>
          </div>
        </div>
        <ol class="stages">
          <li v-for="(st, i) in resume.building.stages" :key="st.name" :class="`tone-${i}`">
            <b>{{ st.name }}</b><span>{{ st.detail }}</span>
          </li>
        </ol>
        <ul class="tools" aria-label="Last Frame Standing project links">
          <li v-for="l in resume.building.links" :key="l.url">
            <a :href="l.url" target="_blank" rel="noopener"><b>{{ l.name }}</b><span>{{ l.detail }}</span></a>
          </li>
        </ul>
      </div>
    </section>

    <!-- Experience: a timeline of roles, then each role -->
    <section id="experience">
      <div class="wrap">
        <h2>Every side of a software team</h2>
        <div class="timeline" aria-hidden="true">
          <div class="axis"><span v-for="y in years" :key="y">{{ y }}</span></div>
          <div v-for="(j, i) in timeline" :key="j.role + j.years" class="lane">
            <div class="bar" :class="[`tone-${i}`, { tight: j.end - j.start < 2 }]" :style="{ left: pct(j.start) + '%', width: (pct(j.end + 1) - pct(j.start)).toFixed(2) + '%' }">
              <span>{{ j.role }}</span>
            </div>
          </div>
        </div>
        <div class="roles">
          <div v-for="j in resume.jobs" :key="j.role + j.years" class="job">
            <p class="yrs">{{ j.years }}</p>
            <h3>{{ j.role }} <span>{{ j.orgShort }}</span></h3>
            <p v-if="j.summary">{{ j.summary }}</p>
            <p v-if="jobStories[j.role]" class="lnk">{{ jobStories[j.role].length > 1 ? 'Stories:' : 'Story:' }}
              <a v-for="k in jobStories[j.role]" :key="k" :href="`#story-${k + 1}`" :data-story="k">{{ pad(k + 1) }} {{ storyShort[k] }}</a>
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Skills and education -->
    <section id="skills" style="padding-top:0">
      <div class="wrap">
        <h2>Skills</h2>
        <p class="lede">Underlined skills open the story that shows them in action.</p>
        <div class="skills">
          <div v-for="s in resume.skills" :key="s.group">
            <h3>{{ s.group }}</h3>
            <ul>
              <li v-for="t in s.items" :key="t" :class="{ proof: t in skillStory }">
                <a v-if="t in skillStory" :href="`#story-${skillStory[t] + 1}`" :data-story="skillStory[t]">{{ t }}</a>
                <template v-else>{{ t }}</template>
              </li>
            </ul>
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
