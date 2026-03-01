<script>
    import { defineComponent } from 'vue'

    export default defineComponent({
        props: {
            tour: {
                type: Object,
                required: true
            }
        },

        setup() {
            const images = ref('')

            const getImages = (tour) => {
                images.value = tour
            }

            return {
                images,
                getImages
            }
        }


    })
</script>

<template>
     <!-- Галерея тура -->
        <div class="tour-gallery">
            <div class="main-gallery"> 
            <div class="main-gallery-image">
                <img :src="images || tour.image[1]" alt="">
            </div>
            <div class="gallery-thumbs">
                <div 
                    v-for="n in tour.image" 
                    :key="n"
                    class="gallery-thumb"
                    @click="getImages(n)"
                >
                    <img :src="n" alt="">
                </div>
            </div>
            </div>
        </div>
</template>

<style scoped>

/* Галерея */
.tour-gallery {
    max-width: 1200px;
    margin: 0 auto;
    padding: 24px 16px;
}

.main-gallery-image {
    display: flex;

    width: 100%;
    border-radius: 20px;
    overflow: hidden;
    margin-bottom: 16px;
    background: #e9ecef;
}

.main-gallery-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.gallery-thumbs {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
}

.gallery-thumb {
    
    border-radius: 12px;
    overflow: hidden;
    background: #e9ecef;
    cursor: pointer;
    transition: transform 0.2s;
}

.gallery-thumb:active {
    transform: scale(0.95);
}

.gallery-thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

@media (max-width: 480px) {
    
    
    .tour-gallery {
        padding: 16px 12px;
    }

      .main-gallery-image {
    
    }
    
    .gallery-thumbs {
        grid-template-columns: repeat(2, 1fr);
    }
}
</style>