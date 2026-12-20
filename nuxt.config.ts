// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  nitro: {
    preset: 'static'
  },

  modules: [
    '@nuxtjs/sitemap',
    'nuxt-gtag'
  ],

  app: {
    head: {
      htmlAttrs: { lang: 'da' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      meta: [
        { name: 'theme-color', content: '#F6F4EF' }
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/favicon_io/apple-touch-icon.png' },
        { rel: 'manifest', href: '/favicon_io/site.webmanifest' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&display=swap'
        }
      ]
    }
  },

  routeRules: {
    '/': { prerender: true }
  },
  site: {
    url: 'https://holbaek3dprint.dk',
  },

  // Google Analytics indlæses først, når brugeren har accepteret i cookiebanneret
  // (se components/CookieConsent.vue, som kalder initialize()).
  gtag: {
    id: 'G-VC4KLM1PJT',
    initMode: 'manual',
    initCommands: [
      ['consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'granted'
      }]
    ]
  },
  compatibilityDate: '2024-07-04'
})
