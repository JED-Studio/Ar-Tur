<template>
  <transition
    name="fade-slide"
    mode="out-in"
    appear
    @before-enter="onBeforeEnter"
    @after-enter="onAfterEnter"
  >
    <div class="app-padding">
      <app-block-header-center 
        title="Наши отзывы" 
        subtitle="Реальные мнения с Авито, ВКонтакте и Яндекс"
      />
      <app-reviews/>
      <app-review-stats/>
      <app-review-cta/>
    </div>
  </transition>
</template>

<script setup>
// SEO Meta-теги для страницы отзывов
useSeoMeta({
  title: 'Отзывы о турах по Дагестану',
  description: 'Реальные отзывы туристов о турах по Дагестану от AR-TUR. Фото и видео отчеты, впечатления о поездках, оценка гидов и программ на Авито, VK, Яндекс.',
  ogTitle: 'Отзывы о турах по Дагестану | AR-TUR',
  ogDescription: 'Посмотрите, что говорят наши туристы о путешествиях по Дагестану. 98% положительных отзывов, реальные фото и видео.',
  keywords: 'отзывы о турах Дагестан,отзывы AR-TUR,туры Дагестан отзывы туристов,отзывы об экскурсиях Дагестан,мнения туристов Дагестан,отзывы гиды Дагестан,отзывы Авито Дагестан,отзывы VK Дагестан,отзывы Яндекс Дагестан,впечатления о Дагестане',
  ogImage: 'https://ar-tur05.ru/img/ar-tur.png',
})

// Структурированные данные для отзывов
useSchemaOrg([
  // Веб-страница отзывов
  defineWebPage({
    '@type': 'CollectionPage',
    name: 'Отзывы о турах по Дагестану',
    description: 'Реальные отзывы туристов о турах по Дагестану',
    isPartOf: {
      '@id': 'https://ar-tur05.ru/#organization'
    }
  }),

  // Агрегированный рейтинг (будет заполнен данными из компонента)
  defineSchema({
    '@type': 'Product',
    '@id': 'https://ar-tur05.ru/#product',
    name: 'Туры по Дагестану от AR-TUR',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: 4.9,
      reviewCount: 156,
      bestRating: 5,
      worstRating: 1
    }
  })
])
</script>

<style scoped>
.app-padding {
  padding-top: 140px;
}
</style>