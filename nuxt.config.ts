// https://nuxt.com/docs/api/configuration/nuxt-config
// @ts-ignore
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',

  // Enable/disable Nuxt devtools
  devtools: { enabled: false },

  // Register Nuxt modules
  modules: [
    '@pinia/nuxt', // Pinia for state management
    // '@nuxtjs/axios', // If you still need Axios, add it here.
    '@vite-pwa/nuxt',

  ],
  // pwa: {
  //   workbox: {
  //     enabled: true, // فعال کردن Workbox
  //     runtimeCaching: [
  //       {
  //         urlPattern: '/',
  //         handler: 'NetworkFirst', // دریافت پاسخ از شبکه یا کش
  //         options: {
  //           cacheName: 'homepage-cache',
  //           expiration: {
  //             maxEntries: 10,
  //             maxAgeSeconds: 60 * 60 * 24, // یک روز
  //           },
  //         },
  //       },
  //       {
  //         urlPattern: /.*\.(?:js|css|html|png|jpg|jpeg|svg)$/,
  //         handler: 'CacheFirst', // فایل‌های استاتیک از کش
  //         options: {
  //           cacheName: 'static-resources',
  //           expiration: {
  //             maxEntries: 50,
  //             maxAgeSeconds: 7 * 24 * 60 * 60, // یک هفته
  //           },
  //         },
  //       },
  //     ],
  //   },
  // },
  icon: {
    source: 'assets/img/mysto.png', // Path to your icon file
    sizes: [64, 120, 144, 152, 192, 384, 512], // Sizes for icons
  },
  // buildModules: [
  //   // Nuxt 2 only:
  //   '@pinia/nuxt',
  //   "@nuxtjs/axios"
  //
  // ],
  // Register plugins
  plugins: [
    '~/plugins/vuetify.js', // Vuetify plugin
    '~/plugins/axios.config.js', // Axios configuration plugin
  ],
  buildModules: [
    "@nuxtjs/axios"
  ],

  // Transpile dependencies for the build process
  build: {
    transpile: ['vuetify'], // Ensure Vuetify is transpiled correctly
    modern:false,
  },

  // Enable auto-importing of components globally from specified directories
  components: {
    global: true,
    dirs: ['~/components'], // Directory where components are stored
  },

  // Global CSS styles
  css: [
    '@/assets/styles/global.scss', // Custom global CSS
    '@mdi/font/css/materialdesignicons.min.css', // Material Design Icons (optional, based on your project)
  ],
  // Nuxt 3 does not use buildModules anymore
  // For Axios, consider using a fetch alternative, but you can still install it manually if needed:
  ssr: true

  // Axios module configuration (optional, based on your project)
  // axios: {
  //   baseURL: process.env.API_BASE_URL || 'https://api.example.com', // Set the base URL for axios
  // },

})
