<template>
  <transition
    name="fade-slide"
    mode="out-in"
    appear
    @before-enter="onBeforeEnter"
    @after-enter="onAfterEnter"
  >
    <div class="app-padding">
      <app-block-header-center title="Наша команда" subtitle="Организаторы туров"/>
      <app-organizer-tour/>
    </div>
  </transition>
</template>

<script setup>
// Мета-теги для страницы
useSeoMeta({
  title: 'Команда AR-TUR: организаторы туров по Дагестану',
  description: 'Познакомьтесь с командой профессиональных гидов и организаторов туров по Дагестану. Опытные местные эксперты, которые знают все секреты Кавказа.',
  ogTitle: 'Наша команда - гиды и организаторы туров | AR-TUR',
  ogDescription: 'Команда AR-TUR: профессиональные гиды, водители, организаторы. Влюбленные в Дагестан люди, которые покажут вам настоящий Кавказ.',
  ogImage: 'https://ar-tur05.ru/img/team.jpg', // Создайте общее фото команды
})

// Структурированные данные
useSchemaOrg([
  // Информация о компании (организации)
  defineOrganization({
    '@type': 'TravelAgency',
    name: 'AR-TUR - Туры по Дагестану',
    description: 'Туристическая компания по организации туров по Дагестану',
    url: 'https://ar-tur05.ru',
    logo: 'https://ar-tur05.ru/Ar-tur3.svg',
    
    // Руководитель/основатель
    founder: {
      '@type': 'Person',
      name: 'Артур Кафаров',
      jobTitle: 'Основатель и гид'
    },
    
    // Социальные сети
    sameAs: [
      'https://vk.com/artur_travel05',
      'https://t.me/+79285191771'
    ]
  }),
  
  // Страница как WebPage
  defineWebPage({
    '@type': 'WebPage',
    name: 'Команда AR-TUR',
    description: 'Профессиональная команда гидов и организаторов туров по Дагестану',
    isPartOf: {
      '@id': 'https://ar-tur05.ru/#website'
    }
  }),
  
  // Хлебные крошки
  defineBreadcrumb({
    itemListElement: [
      { name: 'Главная', item: '/' },
      { name: 'О нас', item: '/about_us' },
      { name: 'Команда', item: '/about_us/team' }
    ]
  }),
  
  // Список сотрудников (если есть данные о каждом)
  defineItemList({
    name: 'Команда гидов AR-TUR',
    description: 'Наши профессиональные гиды и организаторы',
    itemListElement: [
      {
        '@type': 'Person',
        name: 'Артур Кафаров',
        jobTitle: 'Гид-организатор',
        description: 'Основатель компании, профессиональный гид с 2018 года',
        image: 'https://ar-tur05.ru/img/team/artur.jpg',
        knowsAbout: ['Сулакский каньон', 'Дербент', 'Гамсутль']
      },
    ]
  })
])
</script>

<style scoped>
.app-padding{
    padding-top: 140px;
}
</style>