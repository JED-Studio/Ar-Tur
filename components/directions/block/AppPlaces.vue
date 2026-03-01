<script>
import { defineComponent } from 'vue'

export default defineComponent({
  props:{
    interestingPlaces:{
      type: Array,
      required: true
    },
    heading: {
      type: Object,
      required: true
    },
    headingIndex:{
      type: Number,
      required: true
    }
  },
  setup() {
    
  },
})
</script>

<template>
    <!-- Интересные места с фото -->
    <section class="app-places__section">
      <div class="app-container">
        <div class="app-section__header">
       <app-block-header-center :title="heading[headingIndex].title"  :subtitle="heading[headingIndex].subtitle"/>
        </div>
        
        <div class="app-places__grid">
          <div 
            v-for="place in interestingPlaces" 
            :key="place.id"
            class="app-place__card"
          >
            <div class="app-place__image-container">
              <NuxtImg 
                 :src="place.image"
                 class="app-place__image"
                 width="300" 
                 height="200"
                 quality="50"
                 format="webp"
                 loading="lazy"
                 itemprop="contentUrl"
                :alt="place.imageAlt"
            />
              <div class="app-place__icon">{{ place.icon }}</div>
            </div>
            
            <div class="app-place__content">
              <div class="app-place__type">{{ place.type }}</div>
              <h4 class="app-place__name">{{ place.name }}</h4>
              <p class="app-place__description">{{ place.description }}</p>
              
              <div class="app-place__details">
                <div class="app-place__distance">
                  <span class="app-place__detail-label">Расстояние:</span>
                  <span class="app-place__detail-value">{{ place.distance }}</span>
                </div>
                <div class="app-place__time">
                  <span class="app-place__detail-label">Время в пути:</span>
                  <span class="app-place__detail-value">{{ place.travelTime }}</span>
                </div>
              </div>
              
              <button class="app-place__explore-btn">
                Скоро
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
</template>

<style scoped>
/* Интересные места с фото - обновленные стили */
.app-places__section {
  padding: 5rem 0;
  background: var(--background-color-tertiary);
}

.app-places__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.app-place__card {
  background: var(--background-color-secondary);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--slider-shadow);
  transition: all 0.3s ease;
  border: 1px solid var(--card-border-color);
}

.app-place__card:hover {
  transform: translateY(-10px);
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.3);
  border-color: var(--card-border-hover-color);
}

.app-place__image-container {
  height: 200px;
  position: relative;
  overflow: hidden;
}

.app-place__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.app-place__card:hover .app-place__image {
  transform: scale(1.05);
}

.app-place__icon {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: rgba(255, 255, 255, 0.9);
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(5px);
}

.app-place__content {
  padding: 1.5rem;
}

.app-place__type {
  font-size: 0.8rem;
  color: #00ce62;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 0.5rem;
}

.app-place__name {
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--dropdown-title-color);
  margin-bottom: 1rem;
  line-height: 1.3;
}

.app-place__description {
  font-size: 0.95rem;
  color: var(--text-color-secondary);
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.app-place__details {
  display: flex;
  gap: 2rem;
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: var(--background-color-tertiary);
  border-radius: 8px;
  border: 1px solid var(--card-border-color);
}

.app-place__detail-label {
  font-size: 0.8rem;
  color: var(--text-color-tertiary);
  display: block;
  margin-bottom: 0.25rem;
}

.app-place__detail-value {
  font-size: 0.95rem;
  font-weight: 600;
  color: #00ce62;
}

.app-place__explore-btn {
  width: 100%;
  padding: 0.75rem;
  background: #00ce62;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.app-place__explore-btn:hover {
  background: #00b854;
  transform: translateY(-2px);
}

</style>