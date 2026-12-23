// The jelly laptop in the hero. A 9 x 9 lattice of nodes kept in shape by cluster shape matching
// (each cell pulls its four corners back toward its rest shape, rotated to fit), drawn on a 2D canvas
// by mapping a painted texture onto the deformed triangles. The screen shows an incoming call you can answer.
(() => {
  const cv = document.getElementById('jelly'); if (!cv) return
  const ctx = cv.getContext('2d')
  const $ = id => document.getElementById(id)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const status = $('jelly-status')
  const hero = cv.closest('.hero')

  // ---------- Lattice ----------
  const COLS = 9, ROWS = 9           // rows 0-6 lid (row 6 is the hinge), row 7 deck front edge, row 8 bottom lip
  const SCREEN_H = 0.64, DECK_D = 0.16, LIP = 0.04, FRONT_W = 1.16
  const N = COLS * ROWS
  const rowY = r => r <= 6 ? -(LIP + DECK_D) - SCREEN_H * (6 - r) / 6 : r === 7 ? -LIP : 0
  const rowW = r => r <= 6 ? 1 : FRONT_W
  // Texture rows in texture pixels: lid on top, keyboard deck under it, then the lip
  const TW = 720, TS = Math.round(TW * SCREEN_H), TD = 250, TL = 40, TH = TS + TD + TL
  const texY = r => r <= 6 ? TS * r / 6 : r === 7 ? TS + TD : TH
  const rx = new Float32Array(N), ry = new Float32Array(N), tu = new Float32Array(N), tv = new Float32Array(N)
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const i = r * COLS + c
    rx[i] = (c / (COLS - 1) - 0.5) * rowW(r); ry[i] = rowY(r)
    tu[i] = c / (COLS - 1) * TW; tv[i] = texY(r)
  }
  // Rest centroid sits at the origin's x; shift so shape matching works from the centre of mass
  let mcx = 0, mcy = 0; for (let i = 0; i < N; i++) { mcx += rx[i]; mcy += ry[i] } mcx /= N; mcy /= N
  const qx = new Float32Array(N), qy = new Float32Array(N)
  for (let i = 0; i < N; i++) { qx[i] = rx[i] - mcx; qy[i] = ry[i] - mcy }
  const cells = []
  for (let r = 0; r < ROWS - 1; r++) for (let c = 0; c < COLS - 1; c++) {
    const a = r * COLS + c, ids = [a, a + 1, a + COLS + 1, a + COLS]
    let cx = 0, cy = 0; ids.forEach(i => { cx += rx[i]; cy += ry[i] }); cx /= 4; cy /= 4
    cells.push({ ids, q: ids.map(i => [rx[i] - cx, ry[i] - cy]) })
  }
  const boundary = []
  for (let c = 0; c < COLS; c++) boundary.push(c)
  for (let r = 1; r < ROWS; r++) boundary.push(r * COLS + COLS - 1)
  for (let c = COLS - 2; c >= 0; c--) boundary.push((ROWS - 1) * COLS + c)
  for (let r = ROWS - 2; r > 0; r--) boundary.push(r * COLS)
  const polyArea = (X, Y) => { let a = 0; for (let k = 0; k < boundary.length; k++) { const i = boundary[k], j = boundary[(k + 1) % boundary.length]; a += X[i] * Y[j] - X[j] * Y[i] } return Math.abs(a) / 2 }
  const restArea = polyArea(rx, ry)

  const x = new Float32Array(N), y = new Float32Array(N), vx = new Float32Array(N), vy = new Float32Array(N)
  const gx = new Float32Array(N), gy = new Float32Array(N), cnt = new Float32Array(N), tx = new Float32Array(N), ty = new Float32Array(N)

  // ---------- Settings ----------
  const COLORS = {
    ocean: ['#8fc2ff', '#3b7dff', '#1d3fae'], mint: ['#9ff0d8', '#1fbf97', '#0b7258'],
    tangerine: ['#ffc59a', '#ff7d3a', '#c2470f'], lilac: ['#d6c6ff', '#8f6bff', '#5232c4'], graphite: ['#b4bac4', '#5b626e', '#2a2f37']
  }
  const set = { tool: 'grab', color: 'ocean', soft: 0.68, wobble: 0.6, damp: 0.3, slow: false, paused: false, mesh: false }

  // ---------- Layout ----------
  let W = 0, H = 0, S = 400, dpr = 1, homeX = 0, floorY = 0, rightWall = 0, stacked = false
  function layout() {
    const r = cv.getBoundingClientRect(); W = r.width; H = r.height
    dpr = Math.min(2, window.devicePixelRatio || 1)
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr)
    stacked = W < 900
    const panel = $('jelly-controls')
    if (stacked) { S = Math.min(W * 0.72, 420); homeX = W / 2; floorY = H - 18; rightWall = W }
    else {
      S = Math.max(300, Math.min(W * 0.34, 500)); floorY = H - 56
      const panelLeft = panel && !panel.classList.contains('collapsed') ? panel.getBoundingClientRect().left - r.left - 24 : W - 24
      rightWall = panelLeft; homeX = Math.min(W * 0.56, rightWall - S * 0.62)
    }
    buildTextures()
  }
  function place(lift) {
    for (let i = 0; i < N; i++) { x[i] = homeX + rx[i] * S; y[i] = floorY - lift + ry[i] * S; vx[i] = 0; vy[i] = 0 }
  }

  // ---------- Textures ----------
  const base = document.createElement('canvas'), tex = document.createElement('canvas')
  let K = 1
  const rr = (g, x0, y0, w, h, r) => { g.beginPath(); g.roundRect(x0, y0, w, h, r) }
  function mix(hex, to, t) {
    const a = parseInt(hex.slice(1), 16), b = parseInt(to.slice(1), 16)
    const ch = s => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t)
    return `rgb(${ch(16)},${ch(8)},${ch(0)})`
  }
  // Display rectangle inside the lid, in texture pixels
  const D = { x: 26, y: 26, w: TW - 52, h: TS - 26 - 30 }
  function buildTextures() {
    K = Math.max(1, Math.min(2, S * dpr / TW))
    for (const c of [base, tex]) { c.width = Math.round(TW * K); c.height = Math.round(TH * K) }
    const g = base.getContext('2d'); g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, TW, TH)
    const [lite, mid, deep] = COLORS[set.color]
    // Lid
    let gr = g.createLinearGradient(0, 0, TW, TS); gr.addColorStop(0, lite); gr.addColorStop(.45, mid); gr.addColorStop(1, deep)
    rr(g, 2, 2, TW - 4, TS + 10, [34, 34, 6, 6]); g.fillStyle = gr; g.fill()
    g.lineWidth = 6; g.strokeStyle = mix(deep, '#000000', .15); g.globalAlpha = .35; g.stroke(); g.globalAlpha = 1
    // Display glass
    rr(g, D.x - 4, D.y - 4, D.w + 8, D.h + 8, 18); g.fillStyle = mix(deep, '#000000', .55); g.fill()
    g.beginPath(); g.arc(TW / 2, 14, 4, 0, 7); g.fillStyle = mix(deep, '#000000', .5); g.fill()
    // Deck
    gr = g.createLinearGradient(0, TS, 0, TS + TD); gr.addColorStop(0, mix(mid, deep, .35)); gr.addColorStop(1, mid)
    g.fillStyle = gr; g.fillRect(2, TS, TW - 4, TD)
    g.fillStyle = mix(deep, '#000000', .25); g.fillRect(2, TS, TW - 4, 14)         // hinge shadow
    const kx = 70, ky = TS + 34, kw = TW - 140, kh = 128, colsK = 13, rowsK = 5
    rr(g, kx - 10, ky - 10, kw + 20, kh + 20, 14); g.fillStyle = mix(deep, '#000000', .2); g.globalAlpha = .45; g.fill(); g.globalAlpha = 1
    const kwid = kw / colsK, khgt = kh / rowsK
    for (let r = 0; r < rowsK; r++) for (let c = 0; c < colsK; c++) {
      if (r === rowsK - 1 && c > 3 && c < 9) { if (c === 4) { rr(g, kx + c * kwid + 3, ky + r * khgt + 3, kwid * 5 - 6, khgt - 6, 6); g.fillStyle = lite; g.globalAlpha = .75; g.fill(); g.globalAlpha = 1 } continue }
      rr(g, kx + c * kwid + 3, ky + r * khgt + 3, kwid - 6, khgt - 6, 6); g.fillStyle = lite; g.globalAlpha = .75; g.fill(); g.globalAlpha = 1
    }
    rr(g, TW / 2 - 110, ky + kh + 22, 220, 54, 12); g.fillStyle = lite; g.globalAlpha = .45; g.fill(); g.globalAlpha = 1
    // Lip with rounded front corners
    gr = g.createLinearGradient(0, TS + TD, 0, TH); gr.addColorStop(0, deep); gr.addColorStop(1, mix(deep, '#000000', .35))
    rr(g, 2, TS + TD - 6, TW - 4, TL + 4, [0, 0, 26, 26]); g.fillStyle = gr; g.fill()
    rr(g, TW / 2 - 60, TS + TD, 120, 10, [0, 0, 8, 8]); g.fillStyle = mix(deep, '#000000', .45); g.fill()
    // Jelly gloss baked into the texture so it moves with the body
    g.save(); rr(g, 2, 2, TW - 4, TH - 4, 34); g.clip()
    gr = g.createLinearGradient(0, 0, TW * .55, TS * .7); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = gr; g.beginPath(); g.moveTo(10, 10); g.lineTo(TW * .62, 10); g.lineTo(10, TS * .62); g.closePath(); g.fill()
    g.fillStyle = 'rgba(255,255,255,.5)'
    for (const [bx, by, br] of [[TW - 70, 46, 7], [TW - 48, 70, 4], [56, TS + TD - 24, 5], [TW - 90, TS + 60, 4]]) { g.beginPath(); g.arc(bx, by, br, 0, 7); g.fill() }
    rr(g, 26, TS + 20, TW - 52, 10, 5); g.fillStyle = 'rgba(255,255,255,.22)'; g.fill()
    // soft inner glow along the lid edge, like light passing through jelly
    g.lineWidth = 14; g.strokeStyle = 'rgba(255,255,255,.16)'; rr(g, 9, 9, TW - 18, TS - 4, 28); g.stroke()
    // bright rim along the top edge and a specular blob
    g.lineWidth = 5; g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,.75)'
    g.beginPath(); g.moveTo(40, 9); g.lineTo(TW * .45, 9); g.stroke()
    g.beginPath(); g.moveTo(9, 40); g.lineTo(9, TS * .4); g.stroke()
    g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(TW - 60, 26, 26, 8, -.15, 0, 7); g.fill()
    // jelly deck: a bright curved highlight across the front
    g.lineWidth = 6; g.strokeStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(60, TS + TD - 14); g.quadraticCurveTo(TW / 2, TS + TD - 26, TW - 60, TS + TD - 14); g.stroke()
    g.restore()
  }

  // ---------- The call on the screen ----------
  let call = 'ringing', callT0 = 0, missedAt = 0
  const BTN = { decline: null, accept: null, say: null, back: null }
  const font = (w, s) => `${w} ${s}px Inter, system-ui, sans-serif`
  function drawScreen(g, now) {
    const [lite, mid, deep] = COLORS[set.color]
    g.save(); rr(g, D.x, D.y, D.w, D.h, 14); g.clip()
    g.fillStyle = '#f3f4f7'; g.fillRect(D.x, D.y, D.w, D.h)
    // A generic team chat app: sidebar, channel list, messages
    const sw = D.w * .26
    g.fillStyle = mix(deep, '#101321', .45); g.fillRect(D.x, D.y, sw, D.h)
    g.fillStyle = 'rgba(255,255,255,.9)'; g.font = font(700, 17); g.fillText('Team', D.x + 18, D.y + 34)
    g.fillStyle = 'rgba(255,255,255,.5)'; g.font = font(500, 14)
    ;['general', 'product', 'qa-team', 'releases', 'design'].forEach((t, k) => {
      if (k === 1) { rr(g, D.x + 8, D.y + 56 + k * 30 - 19, sw - 16, 28, 7); g.fillStyle = 'rgba(255,255,255,.16)'; g.fill(); g.fillStyle = 'rgba(255,255,255,.95)' } else g.fillStyle = 'rgba(255,255,255,.55)'
      g.fillText('# ' + t, D.x + 18, D.y + 56 + k * 30)
    })
    g.fillStyle = '#ffffff'; g.fillRect(D.x + sw, D.y, D.w - sw, 46)
    g.fillStyle = '#1c1f26'; g.font = font(700, 16); g.fillText('# product', D.x + sw + 18, D.y + 29)
    g.fillStyle = '#e3e5ea'; g.fillRect(D.x + sw, D.y + 46, D.w - sw, 1.5)
    for (let k = 0; k < 4; k++) {
      const my = D.y + 70 + k * 62
      g.beginPath(); g.arc(D.x + sw + 34, my + 14, 14, 0, 7); g.fillStyle = [mid, '#c9ccd4', lite, '#c9ccd4'][k]; g.fill()
      rr(g, D.x + sw + 58, my + 2, 90 + (k % 2) * 40, 9, 4); g.fillStyle = '#c4c8d0'; g.fill()
      rr(g, D.x + sw + 58, my + 18, 230 - k * 26, 9, 4); g.fillStyle = '#dde0e6'; g.fill()
    }
    // Call card
    const cw = 300, ch = 196, cx = D.x + D.w - cw - 22, cy = D.y + D.h - ch - 20
    g.shadowColor = 'rgba(20,24,40,.28)'; g.shadowBlur = 24; g.shadowOffsetY = 8
    rr(g, cx, cy, cw, ch, 18); g.fillStyle = '#1b1e27'; g.fill(); g.shadowColor = 'transparent'
    const ax = cx + 52, ay = cy + 64
    if (call === 'ringing') for (let k = 0; k < 3; k++) {
      const p = ((now / 1400) + k / 3) % 1
      g.beginPath(); g.arc(ax, ay, 26 + p * 30, 0, 7); g.strokeStyle = `rgba(${hexRgb(mid)},${(1 - p) * .55})`; g.lineWidth = 3; g.stroke()
    }
    g.beginPath(); g.arc(ax, ay, 26, 0, 7); const ag = g.createLinearGradient(ax - 26, ay - 26, ax + 26, ay + 26); ag.addColorStop(0, lite); ag.addColorStop(1, deep); g.fillStyle = ag; g.fill()
    // a simple person glyph
    g.fillStyle = 'rgba(255,255,255,.92)'; g.beginPath(); g.arc(ax, ay - 7, 8, 0, 7); g.fill()
    g.beginPath(); g.ellipse(ax, ay + 14, 14, 9, 0, Math.PI, 0); g.fill()
    g.fillStyle = 'rgba(255,255,255,.6)'; g.font = font(600, 13)
    const label = call === 'ringing' ? 'Incoming call' : call === 'live' ? 'Connected  ' + clock(Math.max(0, now - callT0)) : 'Missed call'
    g.fillText(label, cx + 92, cy + 54)
    g.fillStyle = '#ffffff'; g.font = font(700, 20); g.fillText('Your next team', cx + 92, cy + 80)
    BTN.decline = BTN.accept = BTN.say = BTN.back = null
    if (call === 'ringing') {
      BTN.decline = circleBtn(g, cx + cw / 2 - 52, cy + 146, '#e5484d', 'down')
      BTN.accept = circleBtn(g, cx + cw / 2 + 52, cy + 146, '#30a46c', 'up', now)
    } else if (call === 'live') {
      g.fillStyle = 'rgba(255,255,255,.7)'; g.font = font(500, 14); g.fillText("Let's talk about what you're building.", cx + 24, cy + 124)
      BTN.say = pillBtn(g, cx + 24, cy + 142, cw - 48, 38, mid, 'Say hi to Tyler')
    } else {
      g.fillStyle = 'rgba(255,255,255,.7)'; g.font = font(500, 14); g.fillText('They can try again, or email.', cx + 24, cy + 124)
      BTN.back = pillBtn(g, cx + 24, cy + 142, cw - 48, 38, '#30a46c', 'Call back')
    }
    // glass reflection
    const gl = g.createLinearGradient(D.x, D.y, D.x + D.w * .7, D.y + D.h); gl.addColorStop(0, 'rgba(255,255,255,.28)'); gl.addColorStop(.45, 'rgba(255,255,255,0)')
    g.fillStyle = gl; g.fillRect(D.x, D.y, D.w, D.h)
    g.restore()
  }
  const hexRgb = h => { const n = parseInt(h.slice(1), 16); return `${n >> 16},${(n >> 8) & 255},${n & 255}` }
  const clock = ms => { const s = Math.floor(ms / 1000); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0') }
  function circleBtn(g, bx, by, col, dir, now) {
    const r = 24, wig = dir === 'up' && now && !reduce ? Math.sin(now / 60) * (Math.sin(now / 700) > .3 ? .25 : 0) : 0
    g.beginPath(); g.arc(bx, by, r, 0, 7); g.fillStyle = col; g.fill()
    g.save(); g.translate(bx, by); g.rotate(dir === 'down' ? 2.36 + Math.PI / 2 : wig)
    // handset
    g.strokeStyle = '#fff'; g.lineWidth = 6; g.lineCap = 'round'
    g.beginPath(); g.arc(0, 2, 10, Math.PI * 1.15, Math.PI * 1.85); g.stroke()
    g.restore()
    return { x: bx - r - 6, y: by - r - 6, w: 2 * r + 12, h: 2 * r + 12 }
  }
  function pillBtn(g, bx, by, w, h, col, text) {
    rr(g, bx, by, w, h, h / 2); g.fillStyle = col; g.fill()
    g.fillStyle = '#fff'; g.font = font(700, 15); g.textAlign = 'center'; g.fillText(text, bx + w / 2, by + h / 2 + 5); g.textAlign = 'left'
    return { x: bx, y: by, w, h }
  }
  function setCall(s, now) {
    call = s; callT0 = now
    if (s === 'missed') missedAt = now
    const label = { ringing: 'Ringing', live: 'On a call', missed: 'Missed call' }[s]
    if (status) status.querySelector('span').textContent = label
    status && status.setAttribute('data-state', s)
    const ans = $('jelly-answer'); if (ans) ans.textContent = s === 'live' ? 'Say hi' : 'Answer the call'
  }

  // ---------- Physics ----------
  const grab = { on: false, ids: [], ox: [], oy: [], w: [], px: 0, py: 0 }
  let buzzUntil = 0, nextBuzz = 0, simT = 0
  function step(dt, now) {
    const alpha = 0.5 - set.soft * 0.42            // firm .5 to squishy .08
    const rel = 0.16 - set.wobble * 0.15           // tight to wobbly
    const visc = set.damp * 0.6                    // lively to syrupy
    const G = 2600
    for (let i = 0; i < N; i++) vy[i] += G * dt
    // goals from overlapping cell clusters
    gx.fill(0); gy.fill(0); cnt.fill(0)
    for (const cl of cells) {
      const ids = cl.ids; let cx = 0, cy = 0
      for (const i of ids) { cx += x[i]; cy += y[i] } cx /= 4; cy /= 4
      let a00 = 0, a01 = 0, a10 = 0, a11 = 0
      for (let k = 0; k < 4; k++) { const i = ids[k], px = x[i] - cx, py = y[i] - cy, qxx = cl.q[k][0] * S, qyy = cl.q[k][1] * S; a00 += px * qxx; a01 += px * qyy; a10 += py * qxx; a11 += py * qyy }
      const th = Math.atan2(a10 - a01, a00 + a11), co = Math.cos(th), si = Math.sin(th)
      for (let k = 0; k < 4; k++) { const i = ids[k], qxx = cl.q[k][0] * S, qyy = cl.q[k][1] * S; gx[i] += co * qxx - si * qyy + cx; gy[i] += si * qxx + co * qyy + cy; cnt[i]++ }
    }
    // a whole-body cluster keeps the overall shape and gently rights the laptop
    let cx = 0, cy = 0; for (let i = 0; i < N; i++) { cx += x[i]; cy += y[i] } cx /= N; cy /= N
    let a00 = 0, a01 = 0, a10 = 0, a11 = 0
    for (let i = 0; i < N; i++) { const px = x[i] - cx, py = y[i] - cy, qxx = qx[i] * S, qyy = qy[i] * S; a00 += px * qxx; a01 += px * qyy; a10 += py * qxx; a11 += py * qyy }
    let th = Math.atan2(a10 - a01, a00 + a11); th *= grab.on ? 1 : 0.985
    const co = Math.cos(th), si = Math.sin(th), GW = 0.22
    for (let i = 0; i < N; i++) {
      const lgx = gx[i] / cnt[i], lgy = gy[i] / cnt[i]
      const ggx = co * qx[i] * S - si * qy[i] * S + cx, ggy = si * qx[i] * S + co * qy[i] * S + cy
      const tgx = lgx * (1 - GW) + ggx * GW, tgy = lgy * (1 - GW) + ggy * GW
      vx[i] += alpha * (tgx - x[i]) / dt; vy[i] += alpha * (tgy - y[i]) / dt
    }
    // when it rests on the floor, it slides slowly back to its spot
    if (!grab.on) { let lowY = -Infinity; for (let i = 0; i < N; i++) lowY = Math.max(lowY, y[i]); if (lowY > floorY - 2) { const pull = (homeX - cx) * 1.6 * dt; for (let i = 0; i < N; i++) vx[i] += pull } }
    // ringing buzz
    if (now < buzzUntil) { const s = Math.sin(simT * 2 * Math.PI * 24) * 70; for (let i = 0; i < COLS * 6; i++) vx[i] += s }
    // relative damping and viscosity
    let mvx = 0, mvy = 0; for (let i = 0; i < N; i++) { mvx += vx[i]; mvy += vy[i] } mvx /= N; mvy /= N
    for (let i = 0; i < N; i++) { vx[i] = mvx + (vx[i] - mvx) * (1 - rel); vy[i] = mvy + (vy[i] - mvy) * (1 - rel) }
    if (visc > 0) {
      tx.set(vx); ty.set(vy)
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c; let sx = 0, sy = 0, n = 0
        if (c > 0) { sx += tx[i - 1]; sy += ty[i - 1]; n++ } if (c < COLS - 1) { sx += tx[i + 1]; sy += ty[i + 1]; n++ }
        if (r > 0) { sx += tx[i - COLS]; sy += ty[i - COLS]; n++ } if (r < ROWS - 1) { sx += tx[i + COLS]; sy += ty[i + COLS]; n++ }
        vx[i] += (sx / n - tx[i]) * visc; vy[i] += (sy / n - ty[i]) * visc
      }
    }
    // grabbed nodes follow the pointer
    if (grab.on) grab.ids.forEach((i, k) => {
      const w = grab.w[k], txx = grab.px + grab.ox[k], tyy = grab.py + grab.oy[k]
      vx[i] = vx[i] * (1 - w) + (txx - x[i]) / dt * w * 0.5; vy[i] = vy[i] * (1 - w) + (tyy - y[i]) / dt * w * 0.5
    })
    const VMAX = 4000
    for (let i = 0; i < N; i++) {
      const sp = Math.hypot(vx[i], vy[i]); if (sp > VMAX) { vx[i] *= VMAX / sp; vy[i] *= VMAX / sp }
      x[i] += vx[i] * dt; y[i] += vy[i] * dt
      if (y[i] > floorY) { y[i] = floorY; if (vy[i] > 0) vy[i] *= -0.25; vx[i] *= 0.86 }
      if (y[i] < 6) { y[i] = 6; if (vy[i] < 0) vy[i] *= -0.3 }
      if (x[i] < 6) { x[i] = 6; if (vx[i] < 0) vx[i] *= -0.4 }
      if (x[i] > rightWall) { x[i] = rightWall; if (vx[i] > 0) vx[i] *= -0.4 }
    }
    simT += dt
  }

  // ---------- Drawing ----------
  function triangle(img, x0, y0, x1, y1, x2, y2, u0, v0, u1, v1, u2, v2) {
    const den = u0 * (v1 - v2) + u1 * (v2 - v0) + u2 * (v0 - v1); if (!den) return
    // grow the clip a little so neighbouring triangles leave no hairline seams
    const mx = (x0 + x1 + x2) / 3, my = (y0 + y1 + y2) / 3, e = 0.9
    const gr = (px, py) => { const dx = px - mx, dy = py - my, l = Math.hypot(dx, dy) || 1; return [px + dx / l * e, py + dy / l * e] }
    const [a0, b0] = gr(x0, y0), [a1, b1] = gr(x1, y1), [a2, b2] = gr(x2, y2)
    ctx.save(); ctx.beginPath(); ctx.moveTo(a0, b0); ctx.lineTo(a1, b1); ctx.lineTo(a2, b2); ctx.closePath(); ctx.clip()
    const a = (x0 * (v1 - v2) + x1 * (v2 - v0) + x2 * (v0 - v1)) / den
    const b = (y0 * (v1 - v2) + y1 * (v2 - v0) + y2 * (v0 - v1)) / den
    const c = (x0 * (u2 - u1) + x1 * (u0 - u2) + x2 * (u1 - u0)) / den
    const d = (y0 * (u2 - u1) + y1 * (u0 - u2) + y2 * (u1 - u0)) / den
    const ee = (x0 * (u1 * v2 - u2 * v1) + x1 * (u2 * v0 - u0 * v2) + x2 * (u0 * v1 - u1 * v0)) / den
    const f = (y0 * (u1 * v2 - u2 * v1) + y1 * (u2 * v0 - u0 * v2) + y2 * (u0 * v1 - u1 * v0)) / den
    ctx.transform(a, b, c, d, ee, f)
    const su = Math.max(0, Math.min(u0, u1, u2) - 3), sv = Math.max(0, Math.min(v0, v1, v2) - 3)
    const sw = Math.min(TW, Math.max(u0, u1, u2) + 3) - su, sh = Math.min(TH, Math.max(v0, v1, v2) + 3) - sv
    ctx.drawImage(img, su * K, sv * K, sw * K, sh * K, su, sv, sw, sh)
    ctx.restore()
  }
  function outline() {
    ctx.beginPath()
    const n = boundary.length
    for (let k = 0; k <= n; k++) {
      const i = boundary[k % n], j = boundary[(k + 1) % n], mx = (x[i] + x[j]) / 2, my = (y[i] + y[j]) / 2
      k === 0 ? ctx.moveTo(mx, my) : ctx.quadraticCurveTo(x[i], y[i], mx, my)
    }
    ctx.closePath()
  }
  function draw(now) {
    const tg = tex.getContext('2d'); tg.setTransform(1, 0, 0, 1, 0, 0); tg.clearRect(0, 0, tex.width, tex.height); tg.drawImage(base, 0, 0)
    tg.setTransform(K, 0, 0, K, 0, 0); drawScreen(tg, now)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H)
    for (let r = 0; r < ROWS - 1; r++) for (let c = 0; c < COLS - 1; c++) {
      const a = r * COLS + c, b = a + 1, d = a + COLS, e = d + 1
      triangle(tex, x[a], y[a], x[b], y[b], x[e], y[e], tu[a], tv[a], tu[b], tv[b], tu[e], tv[e])
      triangle(tex, x[a], y[a], x[e], y[e], x[d], y[d], tu[a], tv[a], tu[e], tv[e], tu[d], tv[d])
    }
    // soft top light across the deformed body, only where the laptop is drawn
    let minY = Infinity, maxY = -Infinity, minX = Infinity, maxX = -Infinity
    for (let i = 0; i < N; i++) { minY = Math.min(minY, y[i]); maxY = Math.max(maxY, y[i]); minX = Math.min(minX, x[i]); maxX = Math.max(maxX, x[i]) }
    ctx.globalCompositeOperation = 'source-atop'
    const gl = ctx.createLinearGradient(0, minY, 0, maxY); gl.addColorStop(0, 'rgba(255,255,255,.18)'); gl.addColorStop(.5, 'rgba(255,255,255,0)'); gl.addColorStop(1, 'rgba(0,0,0,.12)')
    ctx.fillStyle = gl; ctx.fillRect(minX - 4, minY - 4, maxX - minX + 8, maxY - minY + 8)
    outline(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.stroke()
    // contact shadow under it
    ctx.globalCompositeOperation = 'destination-over'
    const h = Math.max(0, floorY - maxY), sw = (maxX - minX) * 0.55 * (1 - Math.min(h / 600, .6)), sc = (minX + maxX) / 2
    const sh = ctx.createRadialGradient(sc, floorY, 0, sc, floorY, sw)
    sh.addColorStop(0, `rgba(${hexRgb(COLORS[set.color][2])},${0.42 * (1 - Math.min(h / 500, .85))})`); sh.addColorStop(1, `rgba(${hexRgb(COLORS[set.color][2])},0)`)
    ctx.fillStyle = sh; ctx.save(); ctx.translate(sc, floorY); ctx.scale(1, .16); ctx.translate(-sc, -floorY); ctx.beginPath(); ctx.arc(sc, floorY, sw, 0, 7); ctx.fill(); ctx.restore()
    ctx.globalCompositeOperation = 'source-over'
    if (set.mesh) {
      ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1; ctx.beginPath()
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c
        if (c < COLS - 1) { ctx.moveTo(x[i], y[i]); ctx.lineTo(x[i + 1], y[i + 1]) }
        if (r < ROWS - 1) { ctx.moveTo(x[i], y[i]); ctx.lineTo(x[i + COLS], y[i + COLS]) }
      }
      ctx.stroke(); ctx.fillStyle = '#fff'
      for (let i = 0; i < N; i++) { ctx.beginPath(); ctx.arc(x[i], y[i], 2.4, 0, 7); ctx.fill() }
    }
  }

  // ---------- Picking ----------
  function pick(px, py) {
    for (let r = 0; r < ROWS - 1; r++) for (let c = 0; c < COLS - 1; c++) {
      const a = r * COLS + c, b = a + 1, d = a + COLS, e = d + 1
      for (const t of [[a, b, e], [a, e, d]]) {
        const [i, j, k] = t
        const den = (y[j] - y[k]) * (x[i] - x[k]) + (x[k] - x[j]) * (y[i] - y[k]); if (!den) continue
        const l1 = ((y[j] - y[k]) * (px - x[k]) + (x[k] - x[j]) * (py - y[k])) / den
        const l2 = ((y[k] - y[i]) * (px - x[k]) + (x[i] - x[k]) * (py - y[k])) / den
        const l3 = 1 - l1 - l2
        if (l1 >= -0.02 && l2 >= -0.02 && l3 >= -0.02) return { u: l1 * tu[i] + l2 * tu[j] + l3 * tu[k], v: l1 * tv[i] + l2 * tv[j] + l3 * tv[k] }
      }
    }
    return null
  }
  const inRect = (p, b) => b && p.u >= b.x && p.u <= b.x + b.w && p.v >= b.y && p.v <= b.y + b.h
  function buttonAt(p) {
    if (!p) return null
    for (const k of ['accept', 'decline', 'say', 'back']) if (inRect(p, BTN[k])) return k
    return null
  }
  function press(k, now) {
    if (k === 'accept') setCall('live', now)
    else if (k === 'decline') setCall('missed', now)
    else if (k === 'back') setCall('ringing', now)
    else if (k === 'say') document.getElementById('contact')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
    kick()
  }
  function poke(px, py, strength) {
    const R = S * 0.3
    for (let i = 0; i < N; i++) {
      const dx = x[i] - px, dy = y[i] - py, d = Math.hypot(dx, dy)
      if (d < R) { const f = (1 - d / R) * strength; vx[i] += dx / (d || 1) * f; vy[i] += dy / (d || 1) * f }
    }
    kick()
  }

  // ---------- Input ----------
  const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
  let down = null
  cv.addEventListener('pointerdown', e => {
    const [px, py] = pos(e), p = pick(px, py); if (!p) return
    e.preventDefault(); cv.setPointerCapture(e.pointerId)
    down = { px, py, t: performance.now(), p, moved: false }
    if (set.tool === 'grab' && !buttonAt(p)) startGrab(px, py)
    kick()
  })
  cv.addEventListener('pointermove', e => {
    const [px, py] = pos(e)
    if (down) { if (Math.hypot(px - down.px, py - down.py) > 6) { down.moved = true; if (set.tool === 'grab' && !grab.on) startGrab(down.px, down.py) } }
    if (grab.on) { grab.px = px; grab.py = py; kick(); return }
    const p = pick(px, py)
    cv.style.cursor = !p ? 'default' : buttonAt(p) ? 'pointer' : set.tool === 'grab' ? 'grab' : 'crosshair'
  })
  const end = e => {
    if (!down) return
    const now = performance.now(), [px, py] = pos(e)
    if (!down.moved && now - down.t < 400) {
      const k = buttonAt(down.p)
      if (k) press(k, now)
      else poke(px, py, set.tool === 'poke' ? 900 : 380)
    }
    grab.on = false; down = null; cv.style.cursor = set.tool === 'grab' ? 'grab' : 'crosshair'
  }
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end)
  // only block page scrolling on touch when the finger lands on the laptop
  cv.addEventListener('touchstart', e => { const t = e.touches[0], r = cv.getBoundingClientRect(); if (pick(t.clientX - r.left, t.clientY - r.top)) e.preventDefault() }, { passive: false })
  function startGrab(px, py) {
    grab.on = true; grab.px = px; grab.py = py; grab.ids = []; grab.ox = []; grab.oy = []; grab.w = []
    const R = S * 0.32
    for (let i = 0; i < N; i++) {
      const d = Math.hypot(x[i] - px, y[i] - py)
      if (d < R) { grab.ids.push(i); grab.ox.push(x[i] - px); grab.oy.push(y[i] - py); grab.w.push(Math.pow(1 - d / R, 1.5)) }
    }
  }

  // ---------- Controls ----------
  document.querySelectorAll('[data-tool]').forEach(b => b.addEventListener('click', () => {
    set.tool = b.dataset.tool; document.querySelectorAll('[data-tool]').forEach(o => o.setAttribute('aria-pressed', String(o === b)))
  }))
  function setColor(name) {
    if (!COLORS[name]) return
    set.color = name; buildTextures(); kick()
    document.querySelectorAll('[data-color]').forEach(o => o.setAttribute('aria-pressed', String(o.dataset.color === name)))
    document.documentElement.style.setProperty('--accent', COLORS[name][1])
    document.documentElement.style.setProperty('--accent-deep', COLORS[name][2])
  }
  document.querySelectorAll('[data-color]').forEach(b => b.addEventListener('click', () => {
    setColor(b.dataset.color); if (b.dataset.scroll) hero.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  }))
  for (const [id, key] of [['jelly-soft', 'soft'], ['jelly-wobble', 'wobble'], ['jelly-damp', 'damp']]) {
    const el = $(id); if (!el) continue
    const out = el.closest('.slider')?.querySelector('output')
    const upd = () => { set[key] = +el.value; if (out) out.textContent = (+el.value).toFixed(2); kick() }
    el.addEventListener('input', upd); set[key] = +el.value
  }
  const toggle = (id, key, on, off) => { const b = $(id); if (!b) return; b.addEventListener('click', () => { set[key] = !set[key]; b.setAttribute('aria-pressed', String(set[key])); if (on) b.textContent = set[key] ? on : off; kick() }) }
  toggle('jelly-slow', 'slow'); toggle('jelly-pause', 'paused', 'Play', 'Pause'); toggle('jelly-mesh', 'mesh', 'Hide mesh', 'Show mesh')
  $('jelly-nudge')?.addEventListener('click', () => {
    const spin = (Math.random() - .5) * 6
    let cx = 0; for (let i = 0; i < N; i++) cx += x[i]; cx /= N
    for (let i = 0; i < N; i++) { vy[i] -= 1250 + Math.random() * 300; vx[i] += (Math.random() - .5) * 200 + (y[i] - floorY) * spin * -0.4 }
    kick()
  })
  $('jelly-reset')?.addEventListener('click', () => { place(0); setCall('ringing', performance.now()); kick() })
  $('jelly-answer')?.addEventListener('click', () => { const now = performance.now(); call === 'live' ? press('say', now) : press('accept', now) })
  const panel = $('jelly-controls'), hideBtn = $('jelly-hide')
  hideBtn?.addEventListener('click', () => {
    const c = panel.classList.toggle('collapsed'); hideBtn.textContent = c ? 'Show' : 'Hide'; hideBtn.setAttribute('aria-expanded', String(!c))
    layout(); kick()
  })

  // ---------- Loop ----------
  const hud = { area: $('hud-area'), energy: $('hud-energy'), frame: $('hud-frame') }
  let running = false, visible = true, last = 0, idleFrames = 0, hudT = 0, frameMs = 0
  function kick() { idleFrames = 0; if (!running && visible) { running = true; last = performance.now(); requestAnimationFrame(loop) } }
  function loop(now) {
    if (!visible) { running = false; return }
    const t0 = performance.now()
    let dtFrame = Math.min(0.05, (now - last) / 1000); last = now
    if (call === 'ringing' && !reduce && !grab.on && now > nextBuzz) { buzzUntil = now + 380; nextBuzz = now + 3200 }
    if (call === 'missed' && now - missedAt > 6000) setCall('ringing', now)
    if (!set.paused) {
      const scale = set.slow ? 0.25 : 1, sub = 3, h = dtFrame * scale / sub
      if (h > 0) for (let s = 0; s < sub; s++) step(h, now)
    }
    draw(now)
    frameMs = frameMs * 0.9 + (performance.now() - t0) * 0.1
    let ke = 0; for (let i = 0; i < N; i++) ke += vx[i] * vx[i] + vy[i] * vy[i]
    ke = ke / N / (S * S) // speed in laptop widths per second, squared
    if (now - hudT > 120) {
      hudT = now
      if (hud.area) hud.area.textContent = (polyArea(x, y) / (restArea * S * S) * 100).toFixed(1)
      if (hud.energy) hud.energy.textContent = ke.toFixed(2)
      if (hud.frame) hud.frame.textContent = frameMs.toFixed(1)
    }
    // keep animating while it moves or rings; otherwise rest to save battery
    const busy = ke > 0.0004 || grab.on || call !== 'ringing' || (!reduce && call === 'ringing') || now < buzzUntil
    idleFrames = busy ? 0 : idleFrames + 1
    if (idleFrames > 30) { running = false; return }
    requestAnimationFrame(loop)
  }
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick() }).observe(cv)
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; if (visible) kick() })
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { layout(); place(0); kick() }, 120) })

  if (innerWidth < 900 && panel && hideBtn) { panel.classList.add('collapsed'); hideBtn.textContent = 'Show'; hideBtn.setAttribute('aria-expanded', 'false') }
  layout(); place(reduce ? 0 : S * 0.5)
  setColor('ocean')
  setCall('ringing', performance.now()); nextBuzz = performance.now() + 1600
  document.fonts?.ready.then(() => kick())
  kick()
})()
