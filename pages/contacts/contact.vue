<template>
  <transition
    name="fade-slide"
    mode="out-in"
    appear
    @before-enter="onBeforeEnter"
    @after-enter="onAfterEnter"
  >
    <div class="app-padding">
      <app-block-header-center title="Контакты" subtitle="Свяжитесь с нами"/>
      <app-contact/>
    </div>
  </transition>
</template>

<script setup>
useSeoMeta({
  title: 'Контакты туроператора',
  description: 'Контактная информация туроператора AR-TUR в Дагестане. Телефон, WhatsApp, Telegram для бронирования туров. Адрес офиса в Махачкале. Работаем 24/7.',
  ogTitle: 'Контакты для бронирования туров по Дагестану | AR-TUR',
  ogDescription: 'Свяжитесь с нами для бронирования тура по Дагестану. Телефон, мессенджеры, email. Консультации по программам, ценам и датам.',
  keywords: 'контакты туроператора Дагестан,телефон AR-TUR Дагестан,забронировать тур по Дагестану,WhatsApp туры Дагестан,Телеграм гиды Дагестан,адрес турфирмы Махачкала,туроператор Дагестан контакты,связаться с гидом Дагестан,бронирование туров Дагестан телефон,консультация по туру Дагестан,экскурсии Дагестан заказать,гид в Дагестане контакты,организация туров Дагестан,AR-TUR телефон Махачкала',
  ogImage: 'https://ar-tur05.ru/img/ar-tur.png',
})


useSchemaOrg([
  defineOrganization({
    '@type': 'TravelAgency', 
    name: 'Контакты туроператора AR-TUR',
    description: 'Туроператор по Дагестану, организация экскурсий и туров',
    url: 'https://ar-tur05.ru',
    logo: 'https://ar-tur05.ru/img/logo.png',
    
  
    telephone: '+7-928-519-17-71',
    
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
      latitude: 42.057,
      longitude: 48.290
    },
    
    // Часы работы
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '22:00'
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday'],
        opens: '09:00',
        closes: '22:00'
      }
    ],
    
    // Ценовой диапазон
    priceRange: '₽₽',
    
    // Соцсети и мессенджеры
    sameAs: [
      'https://vk.com/artur_travel05',
      'https://t.me/+79285191771',
      'https://www.instagram.com/ar_tur_travel',
      'https://wa.me/79285191771',
    ],
    
    // Точки контакта
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+7-928-519-17-71',
        contactType: 'Бронирование туров',
        availableLanguage: ['Russian', 'English'],
        areaServed: 'RU'
      },
      {
        '@type': 'ContactPoint',
        telephone: '+7-928-519-17-71',
        contactType: 'customer service',
        availableLanguage: ['Russian'],
        areaServed: 'RU'
      }
    ]
  }),
  
  // 2. Веб-страница контактов
  defineWebPage({
    '@type': 'ContactPage',
    name: 'Контакты туроператора AR-TUR',
    description: 'Контактная информация для бронирования туров по Дагестану',
    isPartOf: {
      '@id': 'https://ar-tur05.ru/#organization' // Связь с организацией
    }
  }),
  
  // 3. Хлебные крошки
  defineBreadcrumb({
    itemListElement: [
      { name: 'Главная', item: '/' },
      { name: 'Контакты', item: '/contacts/contact' }
    ]
  })
])


</script>

<style scoped>
.app-padding {
  padding-top: 140px;
}
</style>