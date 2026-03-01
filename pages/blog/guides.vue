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
        title="Полезные гайды" 
        subtitle="Советы и рекомендации для комфортного путешествия"
      />
      <app-guide />
    </div>
  </transition>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
  setup() {
    useSeoMeta({
      title: 'Гайд по Дагестану 2026: что посмотреть, советы туристам',
      description: 'Полный гид по Дагестану 2025-2026: лучшие места, маршруты, климат, цены, традиции. Советы по подготовке к поездке, что взять, как одеваться в Дагестане.',
      ogTitle: 'Путеводитель по Дагестану - советы для туристов | AR-TUR',
      ogDescription: 'Все, что нужно знать перед поездкой в Дагестан: климат, культура, достопримечательности, еда, безопасность. Полный гид от местных экспертов.',
      ogImage: 'https://ar-tur05.ru/img/ar-tur.png',
    })

    // ✅ ИСПРАВЛЕНО: убрали defineSpeakable, оставили только доступные методы
    useSchemaOrg([
      // Статья/гид
      defineArticle({
        '@type': 'Article',
        headline: 'Полный гид по Дагестану 2026: от Сулакского каньона до древнего Дербента',
        description: 'Исчерпывающее руководство для путешественников по Дагестану с практическими советами от местных гидов.',
        image: 'https://ar-tur05.ru/Ar-tur3.svg',
        
        author: {
          '@type': 'Organization',
          name: 'AR-TUR - Туры по Дагестану',
          url: 'https://ar-tur05.ru'
        },
        
        publisher: {
          '@type': 'Organization',
          name: 'AR-TUR',
          logo: {
            '@type': 'ImageObject',
            url: 'https://ar-tur05.ru/Ar-tur3.svg'
          }
        },
        
        datePublished: '2026-01-21',
        dateModified: '2026-01-21',
        
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://ar-tur05.ru/blog/guides'
        },
        
        articleSection: 'Путешествия, Туризм, Дагестан',
        keywords: 'Дагестан, путеводитель, туризм, Кавказ, гид',
      }),
      
      // Хлебные крошки для навигации
      defineBreadcrumb({
        itemListElement: [
          { name: 'Главная', item: '/' },
          { name: 'Гайды', item: '/blog/guides' }
        ]
      }),
      
      // Организация (для контекста)
      defineOrganization({
        name: 'AR-TUR',
        url: 'https://ar-tur05.ru',
        logo: 'https://ar-tur05.ru/Ar-tur3.svg'
      })
    ])
  },
})
</script>

<style scoped>
.app-padding {
  padding-top: 140px;
}
</style>