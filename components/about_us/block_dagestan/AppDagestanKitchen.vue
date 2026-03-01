<script>
import { defineComponent } from 'vue'

export default defineComponent({
    props: {
        cuisine: {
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
    <!-- Дагестанская кухня -->
                <div class="app-dagestan-category">
                    
                    
                    <div class="app-dagestan-category__grid">
                        <div class="app-dagestan-item" 
                             v-for="dish in cuisine" 
                             :key="dish.id"
                             @click="openDetail(dish, 'cuisine')">
                            <div class="app-dagestan-item__image">
                                <img :src="dish.image" :alt="dish.title">
                                <div class="app-dagestan-item__badge" :class="{'app-dagestan-item__badge--spicy': dish.isSpicy}">
                                    {{ dish.type }}
                                </div>
                            </div>
                            <div class="app-dagestan-item__info">
                                <h4 class="app-dagestan-item__title">{{ dish.title }}</h4>
                                <p class="app-dagestan-item__description">{{ dish.description }}</p>
                                <div class="app-dagestan-item__features">
                                    <span class="app-dagestan-item__feature">👨‍🍳 {{ dish.origin }}</span>
                                    <span class="app-dagestan-item__feature">⏰ {{ dish.preparationTime }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
</template>

<style scoped>
.app-dagestan-item{
    position: relative;
}


</style>