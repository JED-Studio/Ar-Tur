<script>
import { defineComponent } from 'vue'

export default defineComponent({
  props: {
    introduction: {
      type: Object,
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
     <!-- Введение -->
    <section class="intro-section">
      <div class="app-container">

        <app-block-header-center :title="heading[headingIndex].title"  :subtitle="heading[headingIndex].subtitle"/>

        <div class="intro-content">
          <p class="intro-text">
             {{ introduction.text }}
          </p>
          <div class="intro-highlights">
            <div class="highlight-item">
              <span class="highlight-icon">🌊</span>
              <div>
                <h4>{{ introduction.name_one }}</h4>
                <p>{{ introduction.description_one }}</p>
              </div>
            </div>
            <div class="highlight-item">
              <span class="highlight-icon">🏔️</span>
              <div>
                <h4>{{ introduction.name_two }}</h4>
                <p>{{ introduction.description_two }}</p>
              </div>
            </div>
            <div class="highlight-item">
              <span class="highlight-icon">🎭</span>
              <div>
                <h4>{{ introduction.name_three }}</h4>
                <p>{{ introduction.description_three }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
</template>

<style scoped>
/* Введение */
.intro-section {
  padding: 5rem 0;
  background: var(--background-color-primary);
}

.intro-content {
  max-width: 800px;
  margin: 0 auto;
}

.intro-text {
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--text-color-secondary);
  margin-bottom: 3rem;
  text-align: center;
}

.intro-highlights {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
}

.highlight-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.5rem;
  background: var(--background-color-tertiary);
  border-radius: 12px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid var(--card-border-color);
}

.highlight-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
  border-color: var(--card-border-hover-color);
}

.highlight-icon {
  font-size: 2rem;
}

.highlight-item h4 {
  font-size: 1.2rem;
  color: var(--dropdown-title-color);
  margin-bottom: 0.5rem;
}

.highlight-item p {
  font-size: 0.9rem;
  color: var(--text-color-tertiary);
  line-height: 1.5;
}

</style>