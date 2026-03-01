<template>
     <transition
    name="fade-slide"
    mode="out-in"
    appear
    @before-enter="onBeforeEnter"
    @after-enter="onAfterEnter"
  >
    <div class="app-padding">
      <app-block-header-center title="Фотогалерея"/>
      <app-gal :limit="100"/>
    </div>
  </transition>
</template>


<script>
import { defineComponent } from 'vue'

export default defineComponent({
  setup() {
useSeoMeta({
  title: 'Фото Дагестана: галерея с туров 2025 - природа, достопримечательности, люди',
  description: 'Фотогалерея туров по Дагестану 2025: более 200 фото Сулакского каньона, Дербента, горных аулов, Сарыкума. Настоящие фото с наших туров, природа Кавказа, местные жители.',
  ogTitle: 'Фотогалерея Дагестана - реальные фото с туров | AR-TUR',
  ogDescription: 'Смотрите реальные фотографии из наших туров по Дагестану. Природа, достопримечательности, моменты из путешествий, улыбки туристов.',
  ogImage: 'https://ar-tur05.ru/img/ar-tur.png',
})

  },
})
</script>

<style>
.app-padding{
    padding-top: 140px;
}
</style>