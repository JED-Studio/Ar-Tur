// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxt/eslint', '@nuxt/icon', '@nuxt/image', '@pinia/nuxt', '@nuxtjs/seo'],
   css: ['~/assets/css/global.css'],

   components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],

   routeRules: {
    '/_robots.txt': { redirect: '/robots.txt' }
  },

  site: {
     url: 'https://ar-tur05.ru',
     name: 'AR-TUR - Туры по Дагестану',
     description: 'Откройте настоящий Дагестан с нами! Мы предлагаем уникальные туры по самому колоритному региону Кавказа. Грандиозные Сулакский каньон и Сарыкум, древний Дербент, самобытные аулы и невероятная кавказская кухня. Погрузитесь в культуру гостеприимства и забудьте о стереотипах.',
     defaultLocale: 'ru',
     identity: { type: 'Organization' },
     trailingSlash: true
},

sitemap: {
    zeroRuntime: true
  },

  ogImage: {
    enabled: true,
  },
  
    app: {
    head: {
      htmlAttrs: {
        lang: 'ru'
      },
       link: [
        // Favicon для разных устройств и браузеров
        { rel: 'icon', type: 'image/png', href: '/favicon/favicon-96x96.png', sizes: '96x96' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon/favicon.svg' },
        { rel: 'shortcut icon', href: '/favicon/favicon.ico' },
        
        // Apple Touch Icons (используем размер из вашего пакета - 180x180)
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicon/apple-touch-icon.png' },
        
        // Дополнительные размеры для лучшей совместимости (если есть в пакете)
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon/favicon-16x16.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon/favicon-32x32.png' },
        
        // Для старых IE
        { rel: 'icon', type: 'image/x-icon', href: '/favicon/favicon.ico' },
        
        // Web App Manifest
        { rel: 'manifest', href: '/favicon/site.webmanifest' },
      ],

      script: [
        {
          innerHTML: `
            (function() {
              const savedTheme = localStorage.getItem('theme') || 'dark';
              const root = document.documentElement;
              root.classList.remove('light-theme', 'dark-theme');
              root.classList.add(savedTheme + '-theme');
              window.__INITIAL_THEME__ = savedTheme;
            })();
          `,
          tagPosition: 'head'
        },
      ],
      meta: [
        { charset: 'utf-8' },
        { 
          name: 'viewport', 
          content: 'width=device-width, initial-scale=1, maximum-scale=5' 
        },
        { name: 'robots', content: 'index, follow, max-image-preview:large' },
        { name: 'googlebot', content: 'index, follow' },
        { name: 'yandex', content: 'index, follow' },

        // Mobile
        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-title', content: 'Туры Дагестан' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'black' },

        
      ],
    }
  }

})