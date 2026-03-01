<template>
       <transition
    name="fade-slide"
    mode="out-in"
    appear
    @before-enter="onBeforeEnter"
    @after-enter="onAfterEnter"
  >
    <div class="app-padding">
      <app-block-header-center title="Описание тура"/>
      <app-description-tour :tour="toursInfo" />
    </div>
  </transition>
</template>

<script>
import { defineComponent, ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { toursData } from '~/data/tours/tours_info'

export default defineComponent({
    setup() {
        const route = useRoute()
        const tourCard = ref('')

        const { tours } = route.params

        tourCard.value = tours

        const toursInfo = computed(() => toursData[tourCard.value])


        return {
            route,
            tours,
            toursInfo,
            tourCard
        }
    },
})
</script>

<style scoped>
    .app-padding{
        padding-top: 140px;
    }
</style>
