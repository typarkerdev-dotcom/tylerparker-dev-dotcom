<script setup lang="ts">
import resume from '~/data/resume.json'

const pad = (n: number) => String(n).padStart(2, '0')
const stories = resume.stories
const jobLine = (j: any) => j.summary || (j.points || []).map((t: string) => t.replace(/\s*\(see Selected work\)/, '')).join(' ')
// Split the perspective into short beats, the way the page reads best
const quoteBeats = resume.perspective.quote.split(/(?<=\.)\s+/)
const bodyBeats = resume.perspective.body.split(/(?<=\.)\s+/)

// Simple line icons drawn on each story card's jelly block
const glyphs = [
  'M14 26v-4a10 10 0 0 1 20 0v4M14 26h4v8h-4zM30 26h4v8h-4zM34 34c0 3-3 5-8 5',
  'M10 12h8v24h-8zM20 12h8v14h-8zM30 12h8v19h-8z',
  'M15 9h13l6 6v24H15zM28 9v6h6M19 22h11M19 27h11M19 32h7',
  'M11 18h22l-5-5M37 30H15l5 5',
  'M24 8a16 16 0 1 0 0 32 16 16 0 0 0 0-32zM17 24l5 5 9-10'
]
const swatches = [
  { id: 'ocean', label: 'Ocean' },
  { id: 'mint', label: 'Mint' },
  { id: 'tangerine', label: 'Tangerine' },
  { id: 'lilac', label: 'Lilac' },
  { id: 'graphite', label: 'Graphite' }
]
const seats = [
  { color: 'ocean', role: 'Analyst' },
  { color: 'mint', role: 'Data' },
  { color: 'tangerine', role: 'QA' },
  { color: 'lilac', role: 'Engineer' },
  { color: 'graphite', role: 'Scrum Master' }
]
const sliders = [
  { id: 'jelly-soft', label: 'Softness', lo: 'firm', hi: 'squishy', value: 0.68 },
  { id: 'jelly-wobble', label: 'Wobble', lo: 'tight', hi: 'wobbly', value: 0.6 },
  { id: 'jelly-damp', label: 'Internal damping', lo: 'lively', hi: 'syrupy', value: 0.3 }
]

useHead({ script: [{ src: '/jelly.js', defer: true, tagPosition: 'bodyClose' }] })
</script>

<template>
  <div>
    <!-- Hero: the jelly laptop -->
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-text">
        <p class="kicker">Product builder / Portland, Oregon</p>
        <h1 id="hero-title">{{ resume.name }}</h1>
        <p class="beats"><span>Discovery to release.</span><span>Product, QA and code.</span><span>Answer the call.</span></p>
      </div>

      <div class="stage">
        <canvas id="jelly" role="img" aria-label="A glossy jelly laptop with an incoming call on its screen. Drag it, toss it or poke it." />
      </div>

      <p id="jelly-status" class="status" data-state="ringing"><i aria-hidden="true" /><span>Warming up</span></p>

      <aside id="jelly-controls" class="controls" aria-label="Laptop controls">
        <div class="c-head">
          <span>Controls</span>
          <button id="jelly-hide" type="button" class="tiny" aria-expanded="true" aria-controls="jelly-body">Hide</button>
        </div>
        <div id="jelly-body" class="c-body">
          <div class="c-row">
            <span class="c-label">Tool</span>
            <div class="seg" role="group" aria-label="Tool">
              <button type="button" data-tool="grab" aria-pressed="true">Grab</button>
              <button type="button" data-tool="poke" aria-pressed="false">Poke</button>
            </div>
          </div>
          <div class="c-row">
            <span class="c-label">Color</span>
            <div class="swatches" role="group" aria-label="Color">
              <button v-for="s in swatches" :key="s.id" type="button" :data-color="s.id" :aria-pressed="s.id === 'ocean' ? 'true' : 'false'" :aria-label="s.label" :class="['sw', s.id]" />
            </div>
          </div>
          <div class="c-row">
            <label v-for="s in sliders" :key="s.id" class="slider">
              <span class="s-top"><span class="c-label">{{ s.label }}</span><output>{{ s.value.toFixed(2) }}</output></span>
              <input :id="s.id" type="range" min="0" max="1" step="0.01" :value="s.value">
              <span class="s-ends"><i>{{ s.lo }}</i><i>{{ s.hi }}</i></span>
            </label>
          </div>
          <div class="c-actions">
            <button id="jelly-answer" type="button" class="wide accent">Answer the call</button>
            <button id="jelly-nudge" type="button" class="wide">Give it a nudge</button>
            <button id="jelly-reset" type="button">Reset</button>
            <button id="jelly-slow" type="button" aria-pressed="false">¼ speed</button>
            <button id="jelly-mesh" type="button" aria-pressed="false">Show mesh</button>
            <button id="jelly-pause" type="button" aria-pressed="false">Pause</button>
          </div>
        </div>
      </aside>

      <div class="hud">
        <p class="how">Drag it. Toss it. Poke it. Answer the call.</p>
        <dl class="readout">
          <div><dt>Nodes</dt><dd>81</dd></div>
          <div><dt>Area</dt><dd><span id="hud-area">100.0</span><small>%</small></dd></div>
          <div><dt>Motion</dt><dd><span id="hud-energy">0.00</span></dd></div>
          <div><dt>Frame</dt><dd><span id="hud-frame">0.0</span><small>ms</small></dd></div>
        </dl>
        <p class="fine">A 9 × 9 lattice of nodes that each cell pulls back into shape. Area and motion are read live from the mesh, and frame is the time this browser spends on each frame.</p>
      </div>
    </section>

    <!-- fig. 1 How I work -->
    <section id="work-style" class="fig-sec">
      <div class="wrap">
        <div class="fig-head"><h2>How I work</h2><span class="fig">fig. 1</span></div>
        <div class="figures">
          <figure>
            <div class="art">
              <svg viewBox="0 0 320 200" aria-hidden="true">
                <rect x="52" y="128" width="26" height="44" rx="8" class="jf o6" /><rect x="90" y="100" width="26" height="72" rx="8" class="jf o8" />
                <rect x="128" y="76" width="26" height="96" rx="8" class="jf" /><rect x="166" y="112" width="26" height="60" rx="8" class="jf o7" />
                <circle cx="206" cy="82" r="40" class="lens" /><circle cx="206" cy="82" r="40" class="ring" />
                <rect x="232" y="112" width="18" height="58" rx="9" transform="rotate(-40 241 141)" class="jf deep" />
                <ellipse cx="192" cy="66" rx="14" ry="7" class="shine" transform="rotate(-30 192 66)" />
              </svg>
            </div>
            <figcaption><b>Discover</b><i>Shadow the people who use it and query the data before deciding what to build.</i></figcaption>
          </figure>
          <figure>
            <div class="art">
              <svg viewBox="0 0 320 200" aria-hidden="true">
                <rect x="86" y="26" width="148" height="150" rx="20" class="jf" />
                <rect x="104" y="46" width="70" height="10" rx="5" class="paper" /><rect x="104" y="64" width="104" height="8" rx="4" class="paper o5" />
                <g class="paper"><circle cx="112" cy="98" r="9" /><circle cx="112" cy="124" r="9" /><circle cx="112" cy="150" r="9" /></g>
                <path d="M107 98l4 4 7-8M107 124l4 4 7-8M107 150l4 4 7-8" class="tick" />
                <rect x="130" y="94" width="78" height="8" rx="4" class="paper o7" /><rect x="130" y="120" width="62" height="8" rx="4" class="paper o7" /><rect x="130" y="146" width="70" height="8" rx="4" class="paper o7" />
                <ellipse cx="110" cy="38" rx="16" ry="6" class="shine" />
              </svg>
            </div>
            <figcaption><b>Specify</b><i>Requirements, user stories and acceptance criteria that engineering and QA can build from.</i></figcaption>
          </figure>
          <figure>
            <div class="art">
              <svg viewBox="0 0 320 200" aria-hidden="true">
                <rect x="60" y="34" width="200" height="132" rx="18" class="jf deep" />
                <circle cx="80" cy="52" r="5" class="paper o5" /><circle cx="96" cy="52" r="5" class="paper o5" /><circle cx="112" cy="52" r="5" class="paper o5" />
                <rect x="80" y="78" width="96" height="8" rx="4" class="paper o7" /><rect x="80" y="98" width="120" height="8" rx="4" class="paper o7" /><rect x="80" y="118" width="80" height="8" rx="4" class="paper o7" />
                <circle cx="226" cy="130" r="26" class="jf pass" /><path d="M214 130l8 8 16-17" class="tick wide" />
                <ellipse cx="88" cy="44" rx="16" ry="5" class="shine" />
              </svg>
            </div>
            <figcaption><b>Ship</b><i>Build it, test it end to end and keep the backlog honest, so the work shows where it stands.</i></figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- fig. 2 Perspective -->
    <section id="perspective" class="fig-sec">
      <div class="wrap">
        <div class="fig-head"><h2>{{ resume.perspective.title }}</h2><span class="fig">fig. 2</span></div>
        <div class="persp">
          <div class="beats-col">
            <p v-for="b in quoteBeats" :key="b" class="big">{{ b }}</p>
            <p v-for="(b, i) in bodyBeats" :key="b" :class="{ accent: i === bodyBeats.length - 1 }">{{ b }}</p>
          </div>
          <figure class="seats">
            <div class="pucks">
              <button v-for="s in seats" :key="s.role" type="button" :data-color="s.color" data-scroll="1" :class="['puck', s.color]" :aria-label="`${s.role}: color the laptop ${s.color}`">
                <span class="blob" aria-hidden="true" /><span class="name">{{ s.role }}</span>
              </button>
            </div>
            <figcaption>Five seats on one team. Tap one to color the laptop.</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- Statement -->
    <section class="statement">
      <div class="wrap">
        <div>
          <p class="kicker">Product builder · {{ resume.location }}</p>
          <h2>Every side of a software team.</h2>
        </div>
        <div class="st-copy">
          <p><strong>{{ resume.summary[0] }}</strong></p>
          <p>{{ resume.summary[1] }}</p>
        </div>
      </div>
    </section>

    <!-- fig. 3 Problems I've solved -->
    <section id="work" class="fig-sec">
      <div class="wrap">
        <div class="fig-head"><h2>Problems I've solved</h2><span class="fig">fig. 3</span></div>
        <div class="cards">
          <article v-for="(s, i) in stories" :key="s.title" class="card">
            <div :class="['card-art', ['ocean', 'lilac', 'mint', 'tangerine', 'graphite'][i % 5]]" aria-hidden="true">
              <span class="num">{{ pad(i + 1) }}</span><span class="blob b1" /><span class="blob b2" />
              <svg class="glyph" viewBox="0 0 48 48"><path :d="glyphs[i % glyphs.length]" /></svg>
            </div>
            <p class="ck">{{ s.tags.join(' · ') }}</p>
            <h3>{{ s.title }}</h3>
            <p class="cd">{{ s.result }}</p>
            <button class="more" type="button" :popovertarget="`story-${i}`">Read the story <span aria-hidden="true">↗</span></button>

            <div :id="`story-${i}`" popover class="sheet" role="dialog" :aria-label="s.title">
              <button class="close" type="button" :popovertarget="`story-${i}`" popovertargetaction="hide" aria-label="Close">×</button>
              <p class="ck">{{ s.tags.join(' · ') }}</p>
              <h3>{{ s.title }}</h3>
              <p class="where">{{ s.where }}</p>
              <dl>
                <dt>Problem</dt>
                <dd><p>{{ s.problem }}</p></dd>
                <dt>What I did</dt>
                <dd><ul><li v-for="d in s.did" :key="d">{{ d }}</li></ul></dd>
                <dt>Result</dt>
                <dd><p>{{ s.result }}</p></dd>
              </dl>
              <p v-if="s.learned" class="learned">{{ s.learned }}</p>
            </div>
          </article>
          <article class="card">
            <div class="card-art paperish" aria-hidden="true"><span class="num">PDF</span><span class="blob b1" />
              <svg class="glyph" viewBox="0 0 48 48"><path d="M24 10v20m-8-8 8 8 8-8M13 38h22" /></svg></div>
            <p class="ck">Resume</p>
            <h3>One page, every role</h3>
            <p class="cd">My roles, skills and education on a single page.</p>
            <a class="more" href="/Tyler_Parker_Resume.pdf" download>Download the resume <span aria-hidden="true">↗</span></a>
          </article>
        </div>
      </div>
    </section>

    <!-- fig. 4 Experience -->
    <section id="experience" class="fig-sec">
      <div class="wrap">
        <div class="fig-head"><h2>Experience</h2><span class="fig">fig. 4</span></div>
        <ol class="jobs">
          <li v-for="j in resume.jobs" :key="j.role + j.years">
            <span class="yrs">{{ j.years }}</span>
            <div><h3>{{ j.role }}</h3><p class="org">{{ j.org }}</p></div>
            <p class="txt">{{ jobLine(j) }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- fig. 5 Skills -->
    <section id="skills" class="fig-sec">
      <div class="wrap">
        <div class="fig-head"><h2>Skills and education</h2><span class="fig">fig. 5</span></div>
        <div class="skills">
          <div v-for="s in resume.skills" :key="s.group">
            <p class="ck">{{ s.group }}</p>
            <ul><li v-for="t in s.items" :key="t">{{ t }}</li></ul>
          </div>
          <div>
            <p class="ck">Education</p>
            <ul class="edu"><li v-for="e in resume.education" :key="e.name">{{ e.name }}<i>{{ e.detail }}</i></li></ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="contact">
      <div class="wrap">
        <div class="contact-copy">
          <p class="kicker">Email · LinkedIn · {{ resume.location }}</p>
          <h2>Let's talk.</h2>
          <p>Building something people love? Send me a note, or reach me by email or LinkedIn.</p>
          <div class="pills">
            <a class="pill" :href="`mailto:${resume.email}`">{{ resume.email }} <span aria-hidden="true">↗</span></a>
            <a class="pill" :href="resume.linkedin" target="_blank" rel="noopener">LinkedIn <span aria-hidden="true">↗</span></a>
            <a class="pill" href="/Tyler_Parker_Resume.pdf" download>Resume PDF <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  </div>
</template>
