<script>
import { defineComponent } from 'vue'

export default defineComponent({
  setup() {
    useSeoMeta({
  title: 'Туры по Дагестану 2025-2026: 3, 4, 5, 6 дней',
  description: 'Выберите идеальный тур по Дагестану: программы на 3, 4, 5, 6 дней. Сулакский каньон, Дербент, Сарыкум, горные аулы. Индивидуальные и групповые туры с профессиональными гидами. Гарантия лучшей цены!',
  ogTitle: 'Туры по Дагестану на 3-6 дней 2025 | AR-TUR',
  ogDescription: 'Полный каталог туров по Дагестану: от коротких 3-дневных программ до полноценных 6-дневных путешествий. Все включено: транспорт, проживание, питание, экскурсии.',
  ogImage: 'https://ar-tur05.ru/img/ar-tur.png',
})    

useSchemaOrg([
  defineItemList({
    name: 'Туры по Дагестану',
    description: 'Каталог туров по Республике Дагестан разной продолжительности',
    itemListElement: [
      {
        '@type': 'TouristTrip',
        'name': 'Тур по Дагестану на 3 дня',
        'description': 'Короткая программа по главным достопримечательностям Дагестана',
        'url': '/tours/3-days-express-hit',
        'image': '/img/ar-tur.png',
        'offers': {
          '@type': 'Offer',
          'category': 'Туры на 3 дня',
          'price': '26000',
          'priceCurrency': 'RUB'
        }
      },
      {
        '@type': 'TouristTrip', 
        'name': 'Тур по Дагестану на 4 дня',
        'description': 'Расширенная программа с посещением Сулакского каньона и Дербента',
        'url': '/tours/4-days-dagestan-popular',
        'image': '/img/ar-tur.png',
        'offers': {
          '@type': 'Offer',
          'category': 'Туры на 4 дня',
          'price': '32000',
          'priceCurrency': 'RUB'
        }
      },
      {
        '@type': 'TouristTrip',
        'name': 'Тур по Дагестану на 5 дней',
        'description': 'Полноценное путешествие по всему Дагестану',
        'url': '/tours/5-days-premium-dagestan',
        'image': '/img/ar-tur.png',
        'offers': {
          '@type': 'Offer',
          'category': 'Туры на 5 дней',
          'price': '40000',
          'priceCurrency': 'RUB'
        }
      },
      {
        '@type': 'TouristTrip',
        'name': 'Тур по Дагестану на 6 дней',
        'description': 'Глубокое погружение в культуру и природу Дагестана',
        'url': '/tours/6-days-luxury-dagestan',
        'image': '/img/ar-tur.png',
        'offers': {
          '@type': 'Offer',
          'category': 'Туры на 6 дней',
          'price': '48000',
          'priceCurrency': 'RUB'
        }
      }
    ]
  })
])



  },
})
</script>

<template>
     <transition
    name="fade-slide"
    mode="out-in"
    appear
    @before-enter="onBeforeEnter"
    @after-enter="onAfterEnter"
  >
    <div class="app-padding">
      <app-block-header-center title="Наши туры"/>
      <app-tours/>
    </div>
  </transition>
</template>

<style>
.app-padding{
    padding-top: 140px;
}
</style>

