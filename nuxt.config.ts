export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/tokens.css', '~/assets/css/base.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: '%s — Akadi: Student Hub',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Akadi: Student Hub (Copper Finch) — student-first Philippine academic planner and compliance portal.',
        },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },
  runtimeConfig: {
    // Server-only: never move these into `public`.
    copperFinchApiBase: process.env.COPPER_FINCH_API_BASE || '',
    copperFinchWebProxyKey: process.env.COPPER_FINCH_WEB_PROXY_KEY || '',
    copperFinchApiProxyKey: process.env.COPPER_FINCH_API_PROXY_KEY || '',
    public: {
      appName: process.env.NUXT_PUBLIC_APP_NAME || 'Akadi: Student Hub',
      appUrl: process.env.NUXT_PUBLIC_APP_URL || 'https://akadi-student-hub.vercel.app',
      contactEmail: process.env.NUXT_PUBLIC_CONTACT_EMAIL || 'pjmmadijanon@gmail.com',
      effectiveDate: process.env.NUXT_PUBLIC_EFFECTIVE_DATE || '2026-12-22',
      companyName: 'Akadi',
      projectCodeName: 'Copper Finch',
    },
  },
  routeRules: {
    '/': { prerender: true },
    '/privacy': { prerender: true },
    '/terms': { prerender: true },
    '/cookies': { prerender: true },
    '/data-deletion': { prerender: true },
    '/about': { prerender: true },
    '/contact': { prerender: true },
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [
        '/',
        '/privacy',
        '/terms',
        '/cookies',
        '/data-deletion',
        '/about',
        '/contact',
      ],
    },
    vercel: {
      functions: {
        maxDuration: 10,
      },
    },
  },
  typescript: {
    strict: true,
  },
})
