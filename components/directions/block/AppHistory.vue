<script>
import { defineComponent } from 'vue'

export default defineComponent({
  props:{
    historyFacts:{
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
  }
})
</script>

<template>
  <!-- История города с фото -->
  <section class="app-history__section">
    <div class="app-container">
      <app-block-header-center 
        :title="heading[headingIndex].title"  
        :subtitle="heading[headingIndex].subtitle"
      />
      
      <div class="app-history__timeline">
        <div 
          v-for="(fact, index) in historyFacts" 
          :key="index"
          class="app-history__timeline-item"
          :class="{ 'app-history__timeline-item-right': index % 2 === 0 }"
        >
          <div class="app-history__timeline-marker">
            <div class="app-history__marker-number">{{ index + 1 }}</div>
          </div>
          
          <div class="app-history__timeline-content">
            <div class="app-history__timeline-image">
              <NuxtImg 
                :src="fact.image"
                width="200" 
                height="200"
                quality="50"
                format="webp"
                loading="lazy"
                itemprop="contentUrl"
                :alt="fact.imageAlt"
              />
            </div>
            <div class="app-history__timeline-text">
              <div class="app-history__timeline-year">{{ fact.year }}</div>
              <h4 class="app-history__timeline-title">{{ fact.title }}</h4>
              <p class="app-history__timeline-description">{{ fact.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style>
/* История с фото - обновленные стили */
.app-history__section {
  padding: 5rem 0;
  background: var(--background-color-primary);
  transition: background-color 0.3s ease;
}

.app-history__timeline {
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
}

.app-history__timeline::before {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 100%;
  background: linear-gradient(to bottom, #00ce62, #2c5530);
  border-radius: 2px;
}

.app-history__timeline-item {
  display: flex;
  align-items: center;
  margin-bottom: 4rem;
  position: relative;
  min-height: 300px;
}

.app-history__timeline-item-right {
  flex-direction: row-reverse;
}

.app-history__timeline-marker {
  width: 40px;
  height: 40px;
  background: #00ce62;
  border-radius: 50%;
  border: 4px solid var(--background-color-primary);
  box-shadow: 0 0 0 4px #00ce62, 0 4px 15px rgba(0, 206, 98, 0.3);
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.3s ease;
}

.app-history__marker-number {
  color: white;
  font-weight: 700;
  font-size: 1rem;
}

.app-history__timeline-content {
  width: calc(50% - 40px);
  display: flex;
  gap: 1.5rem;
  background: var(--background-color-secondary);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--slider-shadow);
  transition: all 0.3s ease;
  border: 1px solid var(--card-border-color);
}

.app-history__timeline-content:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, var(--light-theme, 0.15, 0.3));
  border-color: var(--card-border-hover-color);
}

.app-history__timeline-item-right .app-history__timeline-content {
  flex-direction: row-reverse;
}

.app-history__timeline-image {
  flex: 0 0 200px;
  overflow: hidden;
  position: relative;
}

.app-history__timeline-image::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    135deg, 
    rgba(0, 206, 98, 0.1) 0%, 
    transparent 50%
  );
  z-index: 1;
  pointer-events: none;
}

.app-history__timeline-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.app-history__timeline-content:hover .app-history__timeline-image img {
  transform: scale(1.05);
}

.app-history__timeline-text {
  flex: 1;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.app-history__timeline-year {
  font-size: 1.3rem;
  font-weight: 700;
  color: #00ce62;
  margin-bottom: 0.5rem;
}

.app-history__timeline-title {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--dropdown-title-color);
  margin-bottom: 1rem;
  line-height: 1.3;
  transition: color 0.3s ease;
}

.app-history__timeline-description {
  font-size: 0.95rem;
  color: var(--text-color-secondary);
  line-height: 1.6;
  transition: color 0.3s ease;
}


@media (max-width: 1024px) {

 .app-history__timeline-content {
  width: auto;
  margin-left: 70px;
    flex-direction: row-reverse;
 }
  .app-history__timeline-item-right {
    flex-direction: column-reverse;
}
.app-history__timeline-item{
  flex-direction: row;
}

    .app-history__timeline::before {
        left: 30px;
    }

    .app-history__timeline-marker {
        left: 30px;
        border-color: var(--background-color-primary);
    }

    
}



/* Медиа-запросы */
@media (max-width: 550px) {
  .app-history__timeline::before {
    left: 30px;
  }

  .app-history__timeline-marker {
    left: 30px;
    border-color: var(--background-color-primary);
  }
  
  .app-history__timeline-item {
    display: block;
  }
  
  .app-history__timeline-content {
    width: auto;
    display: block;
    margin-left: 70px;
  }
  
  .app-history__timeline-image {
    width: 100%;
  }
  
  .app-history__timeline-item-right .app-history__timeline-content {
    flex-direction: column;
  }
}

</style>