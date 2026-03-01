<script>
import { defineComponent } from 'vue'

export default defineComponent({
    props: {
            crafts: {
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
    }
})
</script>

<template>
    <div class="app-dagestan-category">
                    
                    
                    <div class="app-dagestan-category__grid">
                        <div class="app-dagestan-item" 
                             v-for="craft in crafts" 
                             :key="craft.id"
                             @click="openDetail(craft, 'craft')">
                            <div class="app-dagestan-item__image">
                                <img :src="craft.image" :alt="craft.title">
                                <div class="app-dagestan-item__badge">{{ craft.village }}</div>
                            </div>
                            <div class="app-dagestan-item__info">
                                <h4 class="app-dagestan-item__title">{{ craft.title }}</h4>
                                <p class="app-dagestan-item__description">{{ craft.description }}</p>
                                <div class="app-dagestan-item__features">
                                    <span class="app-dagestan-item__feature">👨‍🎨 {{ craft.masterName }}</span>
                                    <span class="app-dagestan-item__feature">📜 {{ craft.centuries }}+ веков</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
</template>