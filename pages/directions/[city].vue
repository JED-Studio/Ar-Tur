<template>
   
  <div class="city-page">
    <h1>{{ cityStore.currentCity }}</h1>
    <!-- Передаем данные через props -->
    <AppCityHero :city-hero="cityStore.cityHeroData" />
    <AppIntroduction :introduction="cityStore.introductionData" :heading="cityStore.headingData" :heading-index="0"/>
    <AppAttractions :attractions="cityStore.attractionsData" :heading="cityStore.headingData" :heading-index="1"/>
    <AppHistory :history-facts="cityStore.historyFactsData" :heading="cityStore.headingData" :heading-index="2" />
    <AppPlaces :interesting-places="cityStore.interestingPlacesData" :heading="cityStore.headingData" :heading-index="3"/>
    <AppInformation :practical-info="cityStore.practicalInfoData" :heading="cityStore.headingData" :heading-index="4"/>
 
    
  </div>
 
</template>

<script>
import { useCityStore } from '~/stores/city'
import { defineComponent } from 'vue'



export default defineComponent({

setup(){

      
const route = useRoute()
const { city } = route.params


const cityStore = useCityStore()
console.log(cityStore.attractionsData)
cityStore.setCity(city)



return{
    route,
    city,
    cityStore
}
}
})
</script>

<style>
/* Анимации для перехода */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: opacity, transform;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

.fade-slide-enter-to,
.fade-slide-leave-from {
  opacity: 1;
  transform: translateY(0);
}
</style>