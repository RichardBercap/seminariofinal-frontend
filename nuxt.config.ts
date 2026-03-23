// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    'nuxt-quasar-ui'
  ],
  quasar: {
    plugins: [
      'Dialog',
      'Notify'
    ],
    config: {
      // Opcional: configuraciones globales
    }
  },
  
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  runtimeConfig: {
    // Las variables aquí son PRIVADAS (Solo servidor)
    apiSecret: '', 

    // Las variables dentro de 'public' son PÚBLICAS (Servidor y Cliente)
    public: {
      apiBase: process.env.API_BASE_URL || 'http://localhost:8000',
      appName: process.env.APP_NAME || 'Mi Sistema'
    }
  },
})
