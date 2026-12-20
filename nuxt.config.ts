import tailwindcss from '@tailwindcss/vite'

const description = 'Tyler Parker, product builder in Portland, Oregon: product management, QA and software engineering. Resume and contact.'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Tyler Parker | Resume',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: description },
        { name: 'theme-color', content: '#0c2a26' },
        { property: 'og:title', content: 'Tyler Parker | Resume' },
        { property: 'og:description', content: description },
        { property: 'og:type', content: 'website' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800&family=Inter+Tight:wght@400;500;600&display=swap' }
      ]
    }
  },
  // The page has nothing interactive, so it ships as plain HTML and CSS with no JavaScript.
  routeRules: { '/': { noScripts: true } },
  nitro: { prerender: { crawlLinks: false, routes: ['/'] } }
})
