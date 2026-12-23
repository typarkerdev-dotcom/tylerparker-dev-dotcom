// Light or dark: the visitor's choice is remembered, otherwise their system setting decides.
(() => {
  const root = document.documentElement
  try { const t = localStorage.getItem('theme'); if (t === 'light' || t === 'dark') root.dataset.theme = t } catch (e) {}
  document.addEventListener('DOMContentLoaded', () => {
    const b = document.getElementById('theme-toggle'); if (!b) return
    const cur = () => root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    const label = () => b.setAttribute('aria-label', cur() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode')
    label()
    b.addEventListener('click', () => {
      root.dataset.theme = cur() === 'dark' ? 'light' : 'dark'
      try { localStorage.setItem('theme', root.dataset.theme) } catch (e) {}
      label()
    })
  })
})()
