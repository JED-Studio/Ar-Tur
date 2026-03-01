<template>
  <transition
    name="fade-slide"
    mode="out-in"
    appear
    @before-enter="onBeforeEnter"
    @after-enter="onAfterEnter"
  >
    <div class="app-padding">
      <app-block-header-center title="Дагестан" subtitle="Полная информация о Дагестане для туристов"/>
      <Dagestan />
    </div>
  </transition>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
  setup() {
    useSeoMeta({
      title: 'Дагестан: информация для туристов 2025 - достопримечательности, климат, культура',
      description: 'Полная информация о Дагестане для туристов: география, климат, культура, традиции, кухня. Главные достопримечательности - Сулакский каньон, Дербент, Сарыкум, горные аулы. Советы по посещению.',
      ogTitle: 'Информация о Дагестане - все для туристов | AR-TUR',
      ogDescription: 'Узнайте все о Дагестане перед поездкой: природа, история, культура, климат, достопримечательности, традиции. Полный гид по региону.',
      ogImage: 'https://ar-tur05.ru/img/ar-tur.png',
    })

    // ✅ ИСПРАВЛЕНО: Структурированные данные через useSchemaOrg
    useSchemaOrg([
      // Основной объект - Дагестан как туристическое направление
      {
        '@type': ['TouristDestination', 'AdministrativeArea'],
        name: 'Республика Дагестан',
        description: 'Самый южный субъект Российской Федерации, расположенный в северо-восточной части Кавказа.',
        url: 'https://ar-tur05.ru/dagestan',
        
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'Россия',
          addressRegion: 'Дагестан',
          addressLocality: 'Махачкала'
        },
        
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 42.98,
          longitude: 47.50
        },
        
        containedInPlace: {
          '@type': 'Country',
          name: 'Россия'
        },
        
        containsPlace: [
          {
            '@type': 'City',
            name: 'Махачкала',
            description: 'Столица Республики Дагестан',
            url: 'https://ar-tur05.ru/directions/mahachkala'
          },
          {
            '@type': 'City',
            name: 'Дербент',
            description: 'Древнейший город России, основан в 438 году',
            url: 'https://ar-tur05.ru/directions/derbent'
          },
          {
            '@type': 'TouristAttraction',
            name: 'Сулакский каньон',
            description: 'Самый глубокий каньон в Европе (1920 метров)',
            url: 'https://ar-tur05.ru/directions/sulak_canyon'
            
          },
          {
            '@type': 'TouristAttraction',
            name: 'Бархан Сарыкум',
            description: 'Крупнейший песчаный бархан в Евразии',
            url: 'https://ar-tur05.ru/directions/sarykum_dune'
          },
        ],
        
        touristType: [
          'Культурный туризм',
          'Экотуризм',
          'Горный туризм',
          'Исторический туризм',
          'Гастрономический туризм'
        ],
        
        climate: 'Умеренно-континентальный, засушливый',
        
        // Свойства региона
        additionalProperty: [
          {
            '@type': 'PropertyValue',
            name: 'Площадь',
            value: '50 300 км²'
          },
          {
            '@type': 'PropertyValue',
            name: 'Население',
            value: '3 200 000 человек'
          },
          {
            '@type': 'PropertyValue',
            name: 'Столица',
            value: 'Махачкала'
          },
          {
            '@type': 'PropertyValue',
            name: 'Часовой пояс',
            value: 'UTC+3 (Московское время)'
          },
          {
            '@type': 'PropertyValue',
            name: 'Лучшее время для посещения',
            value: 'Май-октябрь'
          }
        ],
        
        image: [
          'https://ar-tur05.ru/img/Sulac_can.jpg',
          'https://ar-tur05.ru/img/Xuzansciy.webp',
          'https://ar-tur05.ru/img/Gamsutl-aul.webp',
        
        ]
      },
      
      // Веб-страница
      defineWebPage({
        '@type': 'WebPage',
        name: 'Дагестан - информация для туристов',
        description: 'Полный гид по Республике Дагестан для путешественников',
        isPartOf: {
          '@id': 'https://ar-tur05.ru/#website'
        },
        primaryImageOfPage: 'https://ar-tur05.ru/img/Gamsutl-aul.webp'
      }),
      
      // Организация (контекст)
      defineOrganization({
        name: 'AR-TUR - Туры по Дагестану',
        url: 'https://ar-tur05.ru',
        logo: 'https://ar-tur05.ru/Ar-tur3.svg',
        areaServed: {
          '@type': 'State',
          name: 'Республика Дагестан'
        }
      }),
      
      // Хлебные крошки
      defineBreadcrumb({
        itemListElement: [
          { name: 'Главная', item: '/' },
          { name: 'Дагестан', item: '/about_us/dagInfo' }
        ]
      })
    ])
  },
})
</script>

<style scoped>
.app-padding{
    padding-top: 140px;
}
</style>