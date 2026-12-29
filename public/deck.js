// Card deck for "Problems I've solved": Next story or a tap sends the top card to the back,
// the back arrow brings the last card forward, and swipes and arrow keys do the same.
(() => {
  const wrap = document.querySelector('.work .cards'); if (!wrap) return
  const all = [...wrap.querySelectorAll('.card')]; let deck = all.slice(); let busy = false
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const count = document.getElementById('deck-count'); const pos = document.getElementById('deck-pos')
  const pad = n => String(n).padStart(2, '0')
  const seen = () => wrap.classList.add('seen')
  function layout() {
    deck.forEach((c, i) => {
      c.style.setProperty('--i', Math.min(i, 3)); c.style.zIndex = deck.length - i
      c.dataset.depth = i > 3 ? 'hidden' : String(i); c.inert = i > 0; c.setAttribute('aria-hidden', i > 0 ? 'true' : 'false')
    })
    const k = all.indexOf(deck[0])
    pos.innerHTML = '<b>' + pad(k + 1) + '</b> / ' + pad(all.length)
    const nx = deck[1]; count.textContent = ''
    const b = document.createElement('b'); b.textContent = nx ? nx.querySelector('h3').textContent : ''
    count.append('Up next: ', b)
  }
  function next() {
    if (busy) return; busy = true; seen(); const top = deck[0]
    if (reduce) { deck.push(deck.shift()); layout(); busy = false; return }
    top.classList.add('out')
    setTimeout(() => { deck.push(deck.shift()); layout(); top.classList.remove('out'); setTimeout(() => (busy = false), 250) }, 380)
  }
  // Jump straight to one story (from a skill, a job or a shared #story-N link)
  function goTo(k) {
    if (!all[k]) return; seen()
    while (deck[0] !== all[k]) deck.push(deck.shift())
    layout()
  }
  window.deckGo = goTo
  function prev() {
    if (busy) return; seen(); const c = deck.pop(); deck.unshift(c)
    if (reduce) { layout(); return }
    c.style.transition = 'none'; c.classList.add('out'); layout(); void c.offsetWidth; c.style.transition = ''; c.classList.remove('out')
  }
  document.getElementById('deck-next').addEventListener('click', next)
  document.getElementById('deck-prev').addEventListener('click', prev)
  let sx = null, swiped = false
  wrap.addEventListener('touchstart', e => { sx = e.touches[0].clientX; swiped = false }, { passive: true })
  wrap.addEventListener('touchend', e => {
    if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null
    if (Math.abs(dx) > 45) { swiped = true; dx < 0 ? next() : prev() }
  })
  document.querySelector('.work').addEventListener('keydown', e => {
    if (e.target.closest('input,textarea')) return
    if (e.key === 'ArrowRight') { e.preventDefault(); next() } else if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
  })
  // Story links: skills and jobs open the story that shows them; each card can copy its own link
  const work = document.getElementById('work')
  document.querySelectorAll('[data-story]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault(); goTo(+a.dataset.story)
    history.replaceState(null, '', '#story-' + (+a.dataset.story + 1))
    work.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  }))
  const fromHash = () => { const m = /^#story-([1-9])$/.exec(location.hash); if (m && all[+m[1] - 1]) { goTo(+m[1] - 1); work.scrollIntoView() } }
  window.addEventListener('hashchange', fromHash)
  document.querySelectorAll('.slink').forEach(b => b.addEventListener('click', async e => {
    e.stopPropagation()
    const url = location.origin + '/#story-' + b.dataset.n
    try { await navigator.clipboard.writeText(url); b.textContent = 'Link copied' } catch (x) { b.textContent = url }
    setTimeout(() => { b.textContent = 'Copy link to this story' }, 2400)
  }))
  all.forEach(c => c.addEventListener('click', () => { if (swiped) { swiped = false; return } if (c === deck[0]) next() }))
  // The tipping nudge on the top card runs twice, and stops for good once the cursor reaches the deck
  wrap.addEventListener('mouseenter', () => wrap.classList.add('calm'), { once: true })
  layout(); wrap.classList.add('ready'); fromHash()
  // Cards drop in one at a time the first time the deck scrolls into view
  if (!reduce && 'IntersectionObserver' in window) {
    wrap.classList.add('loose')
    const io = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return; io.disconnect()
      const order = deck.slice().reverse(); order.forEach((c, j) => { c.style.transitionDelay = (j * 140) + 'ms' })
      requestAnimationFrame(() => { wrap.classList.remove('loose'); setTimeout(() => order.forEach(c => (c.style.transitionDelay = '')), order.length * 140 + 600) })
    }, { threshold: .25 })
    io.observe(wrap)
  }
})()

// The laptop's incoming call: Answer shows Tyler on a video call, the red button hangs up
;(() => {
  const scene = document.getElementById('laptop'); if (!scene) return
  const on = (id, fn) => { const el = document.getElementById(id); if (!el) return
    el.addEventListener('click', fn)
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn() } }) }
  on('call-answer', () => { scene.classList.add('answered'); document.getElementById('call-hangup')?.focus({ preventScroll: true }) })
  on('call-hangup', () => { scene.classList.remove('answered'); document.getElementById('call-answer')?.focus({ preventScroll: true }) })
})()
