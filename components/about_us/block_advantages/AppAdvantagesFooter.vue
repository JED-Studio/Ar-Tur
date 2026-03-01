<script>
import { defineComponent,ref } from 'vue'

export default defineComponent({
    setup() {
          const statistics = ref([
      { id: 1, value: "1000", suffix: "+", label: "Довольных туристов" },
      { id: 2, value: "5", suffix: " лет", label: "Опыта работы" },
      { id: 3, value: "98", suffix: "%", label: "Положительных отзывов" },
      { id: 4, value: "20", suffix: "", label: "Уникальных маршрутов" }
    ])

        return {
            statistics
    }
    },
})
</script>

<template>
     <!-- Статистика внизу -->
      <div class="app-container">
        <div class="why-choose-stats">
          <div 
            v-for="stat in statistics" 
            :key="stat.id"
            class="stat-card"
          >
            <div class="stat-value">{{ stat.value }}<span class="stat-suffix">{{ stat.suffix }}</span></div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>
        </div>
    </div>
</template>

<style>

.why-choose-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  background: var(--background-color-secondary);
  border-radius: 16px;
  padding: 24px;
  border: 1px solid var(--card-border-color);
  margin-bottom: 100px;
}

.stat-card {
  text-align: center;
  padding: 16px;
  border-radius: 12px;
  background: var(--background-color-tertiary);
  border: 1px solid var(--card-border-color);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
  border-color: #00ce62;
}

.stat-card .stat-value {
  font-size: 1.8rem;
  font-weight: 800;
  color: var(--text-color-tertiary);
  line-height: 1;
  margin-bottom: 6px;
}

.stat-card .stat-suffix {
  color: #00ce62;
  font-size: 1.2rem;
}

.stat-card .stat-label {
  font-size: 0.8rem;
  color: var(--text-color-secondary);
  font-weight: 500;
}



/* Адаптивность */
@media (max-width: 1024px) {
  .why-choose-stats {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) { 
  .why-choose-stats {
    padding: 20px 16px;
    gap: 16px;
  }
  
  .stat-card .stat-value {
    font-size: 1.5rem;
  }
}

@media (max-width: 480px) {
  
 
  
  .why-choose-stats {
    grid-template-columns: 1fr;
  }
  
 
  
}
</style>