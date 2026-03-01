<template>
    <section class="app-news-slider__section" aria-labelledby="gallery-heading">
        <div class="app-container">
            <div class="app-news-slider">
                <div class="slider-wrapper"
                itemscope 
                itemtype="https://schema.org/ItemList"
                role="region" 
                aria-label="Галерея туров"
                aria-live="polite">
                    <div class="slider-track" :style="`transform: translateX(-${currentSlide * 100}%)`">
                        <div 
                            v-for="(image, index) in newsItems" 
                            :key="index"
                            class="news-card"
                            itemprop="associatedMedia"
                            itemscope 
                            itemtype="https://schema.org/ImageObject"
                            :aria-hidden="currentSlide !== index"
                            role="group"
                            :aria-label="`Фото тура ${index + 1}`"

                        >
                            <!-- Изображение -->
                            <div class="news-image">
                                    <NuxtImg 
                                       :src="image" 
                                       quality="80"
                                       sizes="xs:320px sm:600px md:768px lg:980px xl:1166px"
                                       format="webp"
                                       loading="lazy"
                                       itemprop="contentUrl"
                                       :alt="`Фотография из тура ${index + 1}`"
                                  />
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Контролы -->
                <div class="news-controls">
                    <button class="control-btn" @click="handlePrevSlide" aria-label="Предыдущий слайд">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2"/>
                        </svg>
                    </button>
                    <button class="control-btn" @click="handleNextSlide" aria-label="Следующий слайд">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2"/>
                        </svg>
                    </button>
                </div>

                <!-- Индикаторы -->
                <div class="slider-indicators">
                    <div 
                        v-for="(image, index) in newsItems" 
                        :key="index"
                        class="indicator"
                        :class="{ 'indicator--active': currentSlide === index }"
                        @click="handleGoToSlide(index)"
                        :aria-label="`Перейти к слайду ${index + 1}`"
                    >
                        <div class="indicator-progress"></div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script>
import { defineComponent, ref, onMounted, onUnmounted } from 'vue'

export default defineComponent({
    setup() {
        const currentSlide = ref(0)
        let slideInterval = null
        const AUTO_SLIDE_INTERVAL = 5000

        const newsItems = [
            
            '/img/header-slider/ar-turSite.png',
            '/img/header-slider/Tour1.jpg',
            '/img/header-slider/Gamsutl.jpg',
            '/img/header-slider/Sulak.jpg',
        ]

        const nextSlide = () => {
            currentSlide.value = (currentSlide.value + 1) % newsItems.length
        }

        const prevSlide = () => {
            currentSlide.value = (currentSlide.value - 1 + newsItems.length) % newsItems.length
        }

        const goToSlide = (index) => {
            currentSlide.value = index
        }

        const startAutoSlide = () => {
            // Очищаем предыдущий интервал
            if (slideInterval) {
                clearInterval(slideInterval)
            }
            
            // Запускаем новый интервал
            slideInterval = setInterval(() => {
                nextSlide()
            }, AUTO_SLIDE_INTERVAL)
        }

        const handleNextSlide = () => {
            nextSlide()
            startAutoSlide()
        }

        const handlePrevSlide = () => {
            prevSlide()
            startAutoSlide()
        }

        const handleGoToSlide = (index) => {
            goToSlide(index)
            startAutoSlide()
        }

        onMounted(() => {
            startAutoSlide()
        })
       
        onUnmounted(() => {
            if (slideInterval) {
                clearInterval(slideInterval)
            }
        })

        return {
            currentSlide,
            handleNextSlide,
            handlePrevSlide,
            handleGoToSlide,
            newsItems
        }
    }
})
</script>

<style scoped>
.app-news-slider__section {
    padding: 60px 0;
    position: relative;
    padding-top: 150px;
    background: var(--slider-section-background, transparent);
}

.app-news-slider {
    position: relative;
}


.slider-wrapper {
    position: relative;
    overflow: hidden;
    border-radius: var(--slider-border-radius, 20px);
    border: var(--slider-border, 1px solid rgba(0, 0, 0, 0.08));
    box-shadow: var(--slider-shadow, 0 4px 20px rgba(0, 0, 0, 0.1));
    aspect-ratio: 1166 / 400;
}

.slider-track {
    display: flex;
    transition: transform 0.6s ease;
    height: 100%;
}

.news-card {
    flex: 0 0 100%;
    height: 100%;
}


.news-image {
    width: 100%;
    height: 100%;
}

.news-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}


.news-controls {
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 95%;
    pointer-events: none;
}

.control-btn {
    width: 48px;
    height: 48px;
    background: var(--slider-btn-background, white);
    border: var(--slider-btn-border, 2px solid rgba(0, 0, 0, 0.1));
    border-radius: var(--slider-btn-radius, 12px);
    color: var(--slider-btn-color, #2c5530);
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: auto;
}

.control-btn:hover {
    background: var(--slider-btn-hover-background);
    color: var(--slider-btn-hover-color, white);
    border-color: var(--slider-btn-hover-border-color);
    transform: translateY(-2px);
    box-shadow: var(--slider-btn-hover-shadow, 0 4px 12px rgba(0, 0, 0, 0.15));
}

.control-btn:active {
    transform: scale(0.95);
}

/* Индикаторы */
.slider-indicators {
    display: flex;
    justify-content: center;
    gap: 8px;
    position: absolute;
    top: 90%;
    width: 100%;
    pointer-events: none;
}

.indicator {
    width: 40px;
    height: 4px;
    background: rgb(255, 255, 255, 0.2);
    border-radius: 2px;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
    pointer-events: auto;
}

.indicator:hover {
    background: var(--slider-indicator-hover-background, #ced4da);
}



.indicator-progress {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 0%;
    background: #00ce62;
    border-radius: 2px;
}

.indicator--active .indicator-progress {
    animation: progress 5s linear;
}

@keyframes progress {
    from { width: 0%; }
    to { width: 100%; }
}

/* Адаптивность */
@media (max-width: 768px) {
    .app-news-slider__section {
        padding-bottom: 40px;
        padding-top: 140px;
    }
    
    .slider-indicators {
        gap: 6px;
    }
    
    .indicator {
        width: 30px;
    }
    
    .news-controls {
        width: 100%;
    }
    
    .control-btn {
        width: 40px;
        height: 40px;
    }
}

@media (max-width: 480px) {    
    .news-controls {
        width: 100%;
    }
    
    .control-btn {
        width: 36px;
        height: 36px;
    }
    
    .indicator {
        width: 25px;
        height: 3px;
    }
}
</style>
