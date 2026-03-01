<script>
import { defineComponent } from 'vue'

export default defineComponent({
    props: {
        culturalFeatures: {
            type: Array,
            required: true
        }
    }
   
})
</script>


<template>
     <!-- Культурные особенности -->
                <div class="app-dagestan-category">
                    <div class="app-dagestan-features">
                        <div class="app-dagestan-feature" v-for="feature in culturalFeatures" :key="feature.id">
                            <div class="app-dagestan-feature__icon">{{ feature.icon }}</div>
                            <div class="app-dagestan-feature__content">
                                <h4 class="app-dagestan-feature__title">{{ feature.title }}</h4>
                                <p class="app-dagestan-feature__description">{{ feature.description }}</p>
                            </div>
                        </div>
                    </div>
                </div>
</template>