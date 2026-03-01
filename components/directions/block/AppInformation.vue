<script>
import { defineComponent } from 'vue'

export default defineComponent({
  props:{
    practicalInfo:{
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
    
  }
})
</script>

<template>
     <!-- Практическая информация -->
    <section class="app-info__section">
      <div class="app-container">
       <app-block-header-center :title="heading[headingIndex].title"  :subtitle="heading[headingIndex].subtitle"/>

        <div class="app-info__grid">
          <div 
            v-for="(info, index) in practicalInfo" 
            :key="index"
            class="app-info__card"
          >
            <h4 class="app-info__title">{{ info.title }}</h4>
            <p class="app-info__content">{{ info.content }}</p>
          </div>
        </div>
      </div>
    </section>
</template>

<style scoped>
/* Практическая информация */
.app-info__section {
  padding: 5rem 0;
  background: var(--background-color-primary);
}

.app-info__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.app-info__card {
  background: var(--background-color-tertiary);
  padding: 2rem;
  border-radius: 12px;
  border-left: 4px solid #00ce62;
  transition: all 0.3s ease;
  border: 1px solid var(--card-border-color);
}

.app-info__card:hover {
  background: var(--dropdown-social-item-hover-background);
  transform: translateY(-5px);
  border-color: var(--card-border-hover-color);
}

.app-info__title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--dropdown-title-color);
  margin-bottom: 1rem;
}

.app-info__content {
  font-size: 0.95rem;
  color: var(--text-color-secondary);
  line-height: 1.6;
}

</style>