<script>
import { defineComponent } from 'vue'

export default defineComponent({
    props: {
        attractions: {
            type: Array,
            required: true
        }
    },
    setup(props,{emit}) {
        const openDetail = (item, type) => {
            emit('openDetail', item, type);
        }
        return {
            openDetail
        }
    },
})
</script>


<template>
                    <div class="app-dagestan-category__grid">
                        <div class="app-dagestan-item" 
                             v-for="attraction in attractions" 
                             :key="attraction.id"
                             @click="openDetail(attraction, 'attraction')">
                            <div class="app-dagestan-item__image">
                                <img :src="attraction.image" :alt="attraction.title">
                                <div class="app-dagestan-item__badge">{{ attraction.distance }}</div>
                            </div>
                            <div class="app-dagestan-item__info">
                                <h4 class="app-dagestan-item__title">{{ attraction.title }}</h4>
                                <p class="app-dagestan-item__description">{{ attraction.description }}</p>
                                <div class="app-dagestan-item__features">
                                    <span class="app-dagestan-item__feature">📍 {{ attraction.location }}</span>
                                    <span class="app-dagestan-item__feature">⏱️ {{ attraction.time }}</span>
                                </div>
                            </div>
                        </div>
                    </div> 
</template>