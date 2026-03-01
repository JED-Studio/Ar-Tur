<script>
import { defineComponent } from 'vue'

export default defineComponent({
    props: {
        selectedItem: {
            type: Object,
            required: true
        }   
    },
    setup() {
        
    },
})
</script>


<template>
    <!-- Кухня -->
                <div  class="app-dagestan-modal__cuisine">
                    <div class="app-dagestan-modal__image">
                        <img :src="selectedItem.image" :alt="selectedItem.title">
                    </div>
                    
                    <div class="app-dagestan-modal__info">
                        <div class="app-dagestan-modal__category">🍲 Национальная кухня</div>
                        <h3 class="app-dagestan-modal__title">{{ selectedItem.title }}</h3>
                        
                        <div class="app-dagestan-modal__section">
                            <h4 class="app-dagestan-modal__section-title">📜 История блюда</h4>
                            <p class="app-dagestan-modal__text">{{ selectedItem.dishHistory }}</p>
                        </div>
                        
                        <div class="app-dagestan-modal__section">
                            <h4 class="app-dagestan-modal__section-title">👨‍🍳 Традиции приготовления</h4>
                            <p class="app-dagestan-modal__text">{{ selectedItem.preparationTraditions }}</p>
                        </div>
                        
                        <div class="app-dagestan-modal__section">
                            <h4 class="app-dagestan-modal__section-title">🎯 Особенности вкуса</h4>
                            <p class="app-dagestan-modal__text">{{ selectedItem.tasteFeatures }}</p>
                        </div>
                        
                        <div class="app-dagestan-modal__section" v-if="selectedItem.recipe">
                            <h4 class="app-dagestan-modal__section-title">📝 Рецепт (основные ингредиенты)</h4>
                            <div class="app-dagestan-modal__recipe">
                                <div class="app-dagestan-modal__ingredient" v-for="ingredient in selectedItem.recipe" :key="ingredient">
                                    • {{ ingredient }}
                                </div>
                            </div>
                        </div>
                        
                        <div class="app-dagestan-modal__features">
                            <div class="app-dagestan-modal__feature" v-for="(value, key) in selectedItem.features" :key="key">
                                <strong>{{ key }}:</strong> {{ value }}
                            </div>
                        </div>
                    </div>
                </div>
</template>

<style>

</style>