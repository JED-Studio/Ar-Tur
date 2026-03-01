<script>
import { defineComponent } from 'vue'

export default defineComponent({
  props: {
    cityHero: {
      type: Object,
      required: true
    }
  },
  setup() {

  },
})
</script>

<template>
     <!-- Hero секция -->
    <section class="app-hero__section">
      <div class="app-hero__overlay">
      </div>
      <NuxtImg 
                 :src="cityHero.image"
                 class="app-hero__image"
                 width="400" 
                 quality="40"
                 format="webp"
                 itemprop="contentUrl"
                :alt="cityHero.name"
            />
      <div class="app-hero__content">
        <h1 class="app-hero__title">{{ cityHero.name }}</h1>
        <p class="app-hero__subtitle">{{ cityHero.description }}</p>
        <div class="app-hero__stats">
          <div class="app-hero__stat-item">
            <span class="app-hero__stat-number">{{ cityHero.year }}</span>
            <span class="app-hero__stat-label">{{ cityHero.history }}</span>
          </div>
          <div class="app-hero__stat-item">
            <span class="app-hero__stat-number">{{ cityHero.quantity }}</span>
            <span class="app-hero__stat-label">{{ cityHero.attractions }}</span>
          </div>
          <div class="app-hero__stat-item">
            <span class="app-hero__stat-number">{{ cityHero.days }}</span>
            <span class="app-hero__stat-label">{{ cityHero.sunnyDays }}</span>
          </div>
        </div>
      </div>
    </section>
</template>

<style>
/* Hero секция */
.app-hero__section {
  height: 70vh;
  min-height: 500px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  text-align: center;
  padding: 20px;
  background: linear-gradient(135deg, #2c5530 0%, #1e3a23 100%);
}

.app-hero__overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7));
  z-index: 1;
}

.app-hero__image {
  position: absolute;

  width: 100%;
  height: 100%;
  object-fit: cover;
}

.app-hero__content {
  position: relative;
  z-index: 2;
  max-width: 800px;
}

.app-hero__title {
  font-size: 4rem;
  font-weight: 800;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}

.app-hero__subtitle {
  font-size: 1.5rem;
  margin-bottom: 3rem;
  opacity: 0.9;
}

.app-hero__stats {
  display: flex;
  justify-content: center;
  gap: 3rem;
  margin-top: 2rem;
}

.app-hero__stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.app-hero__stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  color: #00ce62;
}

.app-hero__stat-label {
  font-size: 0.9rem;
  opacity: 0.8;
  margin-top: 0.5rem;
}

@media (max-width: 768px) {
  .app-hero__stat-number {
    font-size: 1.5rem;
  }
}
</style>