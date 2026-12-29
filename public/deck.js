// Story panels for "Problems I've solved": a native sideways scroller with arrow buttons, arrow keys,
// a position count, and links from skills and jobs (or a shared #story-N link) that open one story.
(() => {
  const rail = document.getElementById('rail'); if (!rail) return
  const panels = [...rail.querySelectorAll('.panel')]
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const pos = document.getElementById('rail-pos')
  const pad = n => String(n).padStart(2, '0')
  const current = () => {
    const x = rail.scrollLeft + 8
    let k = 0; panels.forEach((p, i) => { if (p.offsetLeft - panels[0].offsetLeft <= x) k = i })
    if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4) k = panels.length - 1
    return k
  }
  const show = () => { pos.innerHTML = '<b>' + pad(current() + 1) + '</b> / ' + pad(panels.length) }
  const goTo = (k, smooth = !reduce) => {
    const p = panels[Math.max(0, Math.min(panels.length - 1, k))]
    rail.scrollTo({ left: p.offsetLeft - panels[0].offsetLeft, behavior: smooth ? 'smooth' : 'auto' })
  }
  document.getElementById('rail-next').addEventListener('click', () => goTo(current() + 1))
  document.getElementById('rail-prev').addEventListener('click', () => goTo(current() - 1))
  rail.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current() + 1) }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current() - 1) }
  })
  let t; rail.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(show, 60) }, { passive: true })
  const work = document.getElementById('work')
  document.querySelectorAll('[data-story]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault(); const k = +a.dataset.story
    history.replaceState(null, '', '#story-' + (k + 1))
    work.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); goTo(k)
  }))
  const fromHash = () => { const m = /^#story-([1-9])$/.exec(location.hash); if (m && panels[+m[1] - 1]) { work.scrollIntoView(); goTo(+m[1] - 1, false) } }
  window.addEventListener('hashchange', fromHash)
  document.querySelectorAll('.slink').forEach(b => b.addEventListener('click', async () => {
    const url = location.origin + '/#story-' + b.dataset.n
    try { await navigator.clipboard.writeText(url); b.textContent = 'Link copied' } catch (x) { b.textContent = url }
    setTimeout(() => { b.textContent = 'Copy link to this story' }, 2400)
  }))
  show(); fromHash()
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
