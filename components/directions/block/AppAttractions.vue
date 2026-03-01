<script>
import { defineComponent } from 'vue'

export default defineComponent({
  props:{
    attractions:{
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
    <!-- Достопримечательности -->
    <section class="app-attractions__section">
      <div class="app-container">
      
        <app-block-header-center :title="heading[headingIndex].title" :subtitle="heading[headingIndex].subtitle"/>
        
        <div class="app-attractions__grid">
          <div 
            v-for="attraction in attractions" 
            :key="attraction.id"
            class="app-attraction__card"
          >
            <div class="app-attraction__image">
              <NuxtImg 
                 :src="attraction.image"
                 quality="50"
                 width="300" 
                 format="webp"
                 loading="lazy"
                 itemprop="contentUrl"
                :alt="attraction.title"
              />
              <span class="app-attraction__category">{{ attraction.category }}</span>
            </div>
            <div class="app-attraction__content">
              <h3 class="app-attraction__title">{{ attraction.title }}</h3>
              <p class="app-attraction__description">{{ attraction.description }}</p>
              
              <div class="app-attraction__facts">
                <div 
                  v-for="(fact, index) in attraction.facts" 
                  :key="index"
                  class="app-attraction__fact-item"
                >
                  <span class="app-attraction__fact-bullet">•</span>
                  <span class="app-attraction__fact-text">{{ fact }}</span>
                </div>
              </div>
              
              <div class="app-attraction__tip">
                <strong>Совет:</strong> {{ attraction.tip }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
</template>

<style scoped>

.app-attractions__section {
  padding: 5rem 0;
}

.app-attractions__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.app-attraction__card {
  background: var(--background-color-secondary);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--slider-shadow);
  transition: all 0.3s ease;
  border: 1px solid var(--card-border-color);
}

.app-attraction__card:hover {
  transform: translateY(-10px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, var(--light-theme, 0.15, 0.3));
  border-color: var(--card-border-hover-color);
}

.app-attraction__image {
  height: 200px;
  position: relative;
  overflow: hidden;
}

.app-attraction__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.app-attraction__card:hover .app-attraction__image img {
  transform: scale(1.05);
}

.app-attraction__category {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: rgba(0, 206, 98, 0.9);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.app-attraction__content {
  padding: 1.5rem;
}

.app-attraction__title {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--dropdown-title-color);
  margin-bottom: 0.75rem;
  transition: color 0.3s ease;
}

.app-attraction__description {
  font-size: 0.95rem;
  color: var(--text-color-secondary);
  line-height: 1.6;
  margin-bottom: 1rem;
  transition: color 0.3s ease;
}

.app-attraction__facts {
  margin: 1rem 0;
  padding: 1rem;
  background: var(--background-color-tertiary);
  border-radius: 8px;
  border: 1px solid var(--card-border-color);
  transition: all 0.3s ease;
}

.app-attraction__fact-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 0.5rem;
  gap: 0.5rem;
}

.app-attraction__fact-bullet {
  color: #00ce62;
  font-weight: bold;
  flex-shrink: 0;
}

.app-attraction__fact-text {
  font-size: 0.85rem;
  color: var(--text-color-tertiary);
  line-height: 1.4;
  transition: color 0.3s ease;
}

.app-attraction__tip {
  padding: 0.75rem;
  background: rgba(0, 206, 98, 0.1);
  border-radius: 8px;
  font-size: 0.9rem;
  color: var(--dropdown-title-color);
  border-left: 4px solid #00ce62;
  transition: all 0.3s ease;
}

.app-attraction__tip strong {
  color: #00ce62;
}

</style>