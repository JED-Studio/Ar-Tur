<script>
import { defineComponent } from 'vue'

export default defineComponent({
    props: {
        selectedItem: {
            type: Object,
            required: true
        }
    }
    
})
</script>


<template>
     <!-- Достопримечательности -->
                <div  class="app-dagestan-modal__attraction">
                    <div class="app-dagestan-modal__image">
                        <img :src="selectedItem.image" :alt="selectedItem.title">
                        <div class="app-dagestan-modal__image-caption">{{ selectedItem.imageCaption }}</div>
                    </div>
                    
                    <div class="app-dagestan-modal__info">
                        <div class="app-dagestan-modal__category">🏔️ Достопримечательность</div>
                        <h3 class="app-dagestan-modal__title">{{ selectedItem.title }}</h3>
                        
                        <div class="app-dagestan-modal__section">
                            <h4 class="app-dagestan-modal__section-title">📖 Историческая справка</h4>
                            <p class="app-dagestan-modal__text">{{ selectedItem.history }}</p>
                        </div>
                        
                        <div class="app-dagestan-modal__section">
                            <h4 class="app-dagestan-modal__section-title">🎯 Что интересного?</h4>
                            <p class="app-dagestan-modal__text">{{ selectedItem.interestingFacts }}</p>
                        </div>
                        
                        <div class="app-dagestan-modal__section">
                            <h4 class="app-dagestan-modal__section-title">📅 Когда лучше посещать?</h4>
                            <p class="app-dagestan-modal__text">{{ selectedItem.bestTime }}</p>
                        </div>
                        
                        <div class="app-dagestan-modal__features">
                            <div class="app-dagestan-modal__feature" v-for="(value, key) in selectedItem.features" :key="key">
                                <strong>{{ key }}:</strong> {{ value }}
                            </div>
                        </div>
                        
                        <div class="app-dagestan-modal__footer">
                            <p class="app-dagestan-modal__tip">{{ selectedItem.travelTip }}</p>
                        </div>
                    </div>
                </div>
</template>

<style>


</style>