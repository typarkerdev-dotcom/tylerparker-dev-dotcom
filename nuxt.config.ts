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
        { name: 'theme-color', content: '#0f3b2e' },
        { property: 'og:title', content: 'Tyler Parker | Resume' },
        { property: 'og:description', content: description },
        { property: 'og:type', content: 'website' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Big+Shoulders+Display:wght@800&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&display=swap' }
      ]
    }
  },
  // The pages ship as plain HTML and CSS. The only JavaScript is the small card-deck script in public/deck.js.
  routeRules: { '/': { noScripts: true }, '/case-studies/**': { noScripts: true } },
  nitro: { prerender: { crawlLinks: false, routes: ['/', '/case-studies/last-frame-standing'] } }
})
