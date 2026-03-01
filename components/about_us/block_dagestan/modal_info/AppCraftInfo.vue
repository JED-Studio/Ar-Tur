<script>
import { defineComponent } from 'vue'

export default defineComponent({
    props: {
        selectedItem: {
            type: Object,
            required: true
        }
    },
    
})
</script>

<template>
     <!-- Ремесла -->
                <div class="app-dagestan-modal__craft">
                    <div class="app-dagestan-modal__image">
                        <img :src="selectedItem.image" :alt="selectedItem.title">
                    </div>
                    
                    <div class="app-dagestan-modal__info">
                        <div class="app-dagestan-modal__category">⚒️ Народное ремесло</div>
                        <h3 class="app-dagestan-modal__title">{{ selectedItem.title }}</h3>
                        
                        <div class="app-dagestan-modal__section">
                            <h4 class="app-dagestan-modal__section-title">📜 Исторические корни</h4>
                            <p class="app-dagestan-modal__text">{{ selectedItem.history }}</p>
                        </div>
                        
                        <div class="app-dagestan-modal__section">
                            <h4 class="app-dagestan-modal__section-title">🔧 Технология изготовления</h4>
                            <p class="app-dagestan-modal__text">{{ selectedItem.manufacturingTechnology }}</p>
                        </div>
                        
                        <div class="app-dagestan-modal__section">
                            <h4 class="app-dagestan-modal__section-title">🎨 Художественные особенности</h4>
                            <p class="app-dagestan-modal__text">{{ selectedItem.artisticFeatures }}</p>
                        </div>
                        
                        <div class="app-dagestan-modal__section" v-if="selectedItem.secrets">
                            <h4 class="app-dagestan-modal__section-title">🤫 Секреты мастеров</h4>
                            <p class="app-dagestan-modal__text">{{ selectedItem.secrets }}</p>
                        </div>
                        
                        <div class="app-dagestan-modal__features">
                            <div class="app-dagestan-modal__feature" v-for="(value, key) in selectedItem.features" :key="key">
                                <strong>{{ key }}:</strong> {{ value }}
                            </div>
                        </div>
                        
                        <div class="app-dagestan-modal__footer">
                            <p class="app-dagestan-modal__tip">{{ selectedItem.modernStatus }}</p>
                        </div>
                    </div>
                </div>
</template>

<style>

</style>