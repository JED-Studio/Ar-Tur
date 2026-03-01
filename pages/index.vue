<template>
  <!-- Один корневой элемент -->
  <main id="main-content">
    <!-- Критический контент без анимации -->
    <section aria-labelledby="hero-heading">
      <h1 id="hero-heading" class="sr-only">Туры по Дагестану</h1>
      <AppBannerV2 />
    </section>
    
    
    <section aria-labelledby="tours-heading">
      <div class="container">
        <app-block-header-mobile :to="'/tours-block'" :indent="0" title="Наши туры" seeAll="Все"  seeAllLabel="Смотреть все туры"/>
        <AppTours />
      </div>
    </section>

    <section aria-labelledby="organizer-heading">
      <div class="container">
        <app-block-header-mobile :to="'/tours-block'" :indent="20" title="Организатор туров" seeAll="Подробнее" seeAllLabel="Об организаторе"/>
        <AppOrganizerTour />
      </div>
    </section>
    
    <section aria-labelledby="advantages-heading">
      <div class="container">
        <app-block-header-mobile :to="'/tours-block'" :indent="20" title="Почему мы" seeAll="Подробнее" seeAllLabel="Все преимущества"/>
        <AppAdvantages :indent="100" />
      </div>
    </section>

     <section aria-labelledby="habitation-heading">
      <div class="container">
        <app-block-header-mobile :to="'/about_us/advantages'" :indent="20" title="Проживание"  seeAllLabel="Подробнее"/>
        <AppHabitation />
      </div>
    </section>

     <section aria-labelledby="included-heading">
      <div class="container">
        <app-block-header-mobile :to="'/about_us/advantages'" :indent="20" title="Что включено" seeAllLabel="Подробнее"/>
        <AppIncluded />
      </div>
    </section>

     <section aria-labelledby="gallery-heading">
      <div class="container">
        <app-block-header-mobile :to="'/about_us/gallery'" :indent="20" title="Фотогалерея" seeAll="Все" seeAllLabel="Галерея"/>
        <app-gal :limit="12" /> 
      </div>
    </section>

    <section aria-labelledby="reviews-heading">
      <div class="container">
       <app-block-header-mobile :to="'/about_us/reviews'" :indent="20" title="Отзывы" seeAll="Подробнее" seeAllLabel="Все отзывы"/>
        <AppReviews />
      </div>
    </section>
    
    </main>
</template>

<script>
import { defineComponent } from 'vue'


export default defineComponent({
 
  setup() {
    useSeoMeta({
      title: 'Лучшие туры по Дагестану 2025-2026',
      description: '✅ Лучшие туры по Дагестану 2025-2026. Сулакский каньон, Дербент, Сарыкум, горные аулы. Индивидуальные маршруты, профессиональные гиды, полная организация.',
      ogTitle: 'AR-TUR - Эксклюзивные туры по Дагестану | Официальный сайт',
      ogDescription: 'Откройте настоящий Дагестан с местными гидами. Сулакский каньон, древний Дербент, горные аулы и кавказское гостеприимство.',
      ogImage: 'https://ar-tur05.ru/img/ar-tur.png',
    })

    

useSchemaOrg([
  defineOrganization({
    '@type': 'TravelAgency',
    name: 'AR-TUR',
    description: 'Туристическая компания по организации туров по Дагестану',
    url: 'https://ar-tur05.ru',
    logo: 'https://ar-tur05.ru/img/logo.png',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'RU',
      addressRegion: 'Дагестан',
      addressLocality: 'Махачкала'
    },
    telephone: '+7-928-519-17-71',
    sameAs: [
      'https://vk.com/artur_travel05',
      'https://t.me/+79285191771',
      'https://www.instagram.com/ar_tur_travel?igsh=MXdyb3FwdGp5YTE3cw%3D%3D&utm_source=qr'
    ],
    foundingDate: '2018',
    founder: {
      '@type': 'Person',
      name: 'Артур Кафаров',
      jobTitle: 'Профессиональный гид и организатор туров'
    },
    priceRange: '₽₽',
    areaServed: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: 42.983,
        longitude: 47.483
      },
      geoRadius: '500000'
    }
  }),
  
  // 2. Веб-сайт
  defineWebSite({
    name: 'AR-TUR Туры по Дагестану',
    url: 'https://ar-tur05.ru',
    description: 'Официальный сайт туристической компании AR-TUR. Туры по Дагестану на 3, 4, 5, 6 дней.',
  }),
  
  // 3. Главная страница как WebPage
  defineWebPage({
    '@type': 'WebPage',
    name: 'Главная страница - Туры по Дагестану',
    description: 'Лучшие туры по Дагестану 2025-2026. Сулакский каньон, Дербент, Сарыкум, горные аулы.',
    primaryImageOfPage: 'https://ar-tur05.ru/img/ar-tur.png',
    isPartOf: {
      '@id': 'https://ar-tur05.ru/#website'
    }
  }),
  
  // 4. Локальный бизнес (для Google My Business)
  defineLocalBusiness({
    '@type': 'TravelAgency',
    name: 'AR-TUR Туры по Дагестану',
    image: 'https://ar-tur05.ru/img/ar-tur.png',
    '@id': 'https://ar-tur05.ru',
    url: 'https://ar-tur05.ru',
    telephone: '+7-928-519-17-71',
    priceRange: '₽₽',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'ул. Ленина 90',
      addressLocality: 'Дербент',
      addressRegion: 'Дагестан',
      postalCode: '368600',
      addressCountry: 'RU'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 42.983,
      longitude: 47.483
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '09:00',
      closes: '21:00'
    }
  }),
  
  
])
  }
})
</script>

<style scoped>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
</style>