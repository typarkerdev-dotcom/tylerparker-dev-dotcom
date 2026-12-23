const description = 'Tyler Parker, product builder in Portland, Oregon: product management, QA and software engineering. Resume and contact.'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Tyler Parker | Resume',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: description },
        { name: 'theme-color', content: '#f4f2ed' },
        { property: 'og:title', content: 'Tyler Parker | Resume' },
        { property: 'og:description', content: description },
        { property: 'og:type', content: 'website' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap' }
      ],
      script: [{ src: '/theme.js' }]
    }
  },
  // The page ships as plain HTML and CSS plus two small scripts: public/theme.js (light or dark) and
  // public/jelly.js (the hero laptop). The story cards open with the browser's built-in popover.
  routeRules: { '/': { noScripts: true } },
  nitro: { prerender: { crawlLinks: false, routes: ['/'] } }
})
