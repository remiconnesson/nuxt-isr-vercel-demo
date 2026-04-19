// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({

  modules: [
    '@nuxt/eslint',
    '@nuxt/ui'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  // Expose the BYPASS_TOKEN to server-side code via runtimeConfig
  runtimeConfig: {
    bypassToken: '' // Set via NUXT_BYPASS_TOKEN env var
  },

  routeRules: {
    // Home page: pre-rendered at build time (pure static)
    '/': { prerender: true },

    // ISR page pre-rendered at build: generated at build time,
    // then revalidated every 15 seconds in the background (SWR/ISR)
    '/isr-prerendered': { isr: 15, prerender: true },

    // ISR page NOT pre-rendered: generated on first request,
    // then revalidated every 15 seconds in the background (SWR/ISR)
    '/isr-on-demand': { isr: 15 }
  },
  compatibilityDate: '2025-01-15',

  nitro: {
    prerender: {
      // Only pre-render the routes we explicitly mark
      crawlLinks: false,
      routes: ['/', '/isr-prerendered']
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})
