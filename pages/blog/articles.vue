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
        title="Статьи" 
        subtitle="Полезные материалы для вашего путешествия по Дагестану"
      />
      <app-articles />
    </div>
  </transition>
</template>

<script setup>
useSeoMeta({
  title: 'Статьи о Дагестане: блюда, достопримечательности, история, культура',
  description: 'Полезные статьи о Дагестане: национальная кухня, исторические факты, культурные традиции, лучшие достопримечательности. Советы от местных гидов AR-TUR для туристов.',
  ogTitle: 'Блог о Дагестане - статьи для путешественников | AR-TUR',
  ogDescription: 'Читайте интересные статьи о Дагестане: гастрономия, история, культура, маршруты. Всё, что нужно знать перед поездкой на Кавказ.',
  
  keywords: [
    'статьи о Дагестане',
    'блог про Дагестан',
    'дагестанская кухня статьи',
    'достопримечательности Дагестана статьи',
    'история Дагестана для туристов',
    'культура Дагестана статьи',
    'традиции народов Дагестана',
    'национальные блюда Дагестана рецепты',
    'Сулакский каньон интересные факты',
    'Дербент история и достопримечательности',
    'горные аулы Дагестана описание',
    'дагестанские ремесла и промыслы',
    'климат Дагестана статьи',
    'праздники Дагестана традиции',
    'музыка и танцы Дагестана',
    'архитектура Дагестана',
    'природа Кавказа статьи',
    'путешествие по Дагестану блог',
    'советы туристам Дагестан',
    'что привезти из Дагестана'
  ].join(', '),
  
  ogImage: '/articles-og-image.jpg',
  twitterCard: 'summary_large_image',
  
  // Структурированные данные для блога/статей
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    'name': 'Статьи о Дагестане',
    'description': 'Коллекция статей о культуре, истории, кухне и достопримечательностях Дагестана',
    
    'mainEntity': {
      '@type': 'ItemList',
      'name': 'Категории статей',
      'numberOfItems': 5,
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'Дагестанская кухня',
          'description': 'Статьи о национальных блюдах, рецептах и гастрономических традициях'
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': 'Достопримечательности',
          'description': 'Подробные обзоры главных туристических объектов Дагестана'
        },
        {
          '@type': 'ListItem',
          'position': 3,
          'name': 'История и культура',
          'description': 'Материалы об истории, традициях и культурном наследии Дагестана'
        },
        {
          '@type': 'ListItem',
          'position': 4,
          'name': 'Советы туристам',
          'description': 'Практические рекомендации для путешественников'
        },
        {
          '@type': 'ListItem',
          'position': 5,
          'name': 'Природа и география',
          'description': 'Статьи о природных особенностях и географическом разнообразии региона'
        }
      ]
    },
    
    'breadcrumb': {
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'Главная',
          'item': 'https://ar-tur05.ru'
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': 'Статьи',
          'item': 'https://ar-tur05.ru/articles'
        }
      ]
    },
    
    'publisher': {
      '@type': 'Organization',
      'name': 'AR-TUR - Туры по Дагестану',
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://ar-tur05.ru/logo.png'
      }
    },
    
    'datePublished': '2026-01-21',
    'dateModified': '2026-01-21'
  }
})
</script>

<style scoped>
.app-padding {
  padding-top: 140px;
}
</style>
