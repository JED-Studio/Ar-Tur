import { defineStore } from 'pinia'
import { cityHero } from '~/data/cities/сityHero'
import { heading } from '~/data/cities/heading'
import { attractions } from '~/data/cities/attractions'
import { historyFacts } from '~/data/cities/historyFacts'
import { interestingPlaces } from '~/data/cities/interestingPlaces'
import { practicalInfo } from '~/data/cities/practicalInfo'
import { galleryImages } from '~/data/cities/galleryImages'
import { introduction } from '~/data/cities/introduction'

export const useCityStore = defineStore('city', () => {

const currentCity = ref('')

    const cityHeroData = computed(() => cityHero[currentCity.value] || {}) 
    const headingData = computed(() => heading[currentCity.value] || {}) 
    const introductionData = computed(() => introduction[currentCity.value] || {})
    const attractionsData = computed(() => attractions[currentCity.value] || [])
    const historyFactsData = computed(() => historyFacts[currentCity.value] || [])
    const interestingPlacesData = computed(() => interestingPlaces[currentCity.value] || [])
    const practicalInfoData = computed(() => practicalInfo[currentCity.value] || [])
    const galleryImagesData = computed(() => galleryImages[currentCity.value] || [])

const setCity = (city) =>{
  currentCity.value = city
} 




return{
    currentCity,
    attractionsData,
    historyFactsData,
    interestingPlacesData,
    practicalInfoData,
    galleryImagesData,
    introductionData,
    headingData,
    setCity,
    cityHeroData

}

})