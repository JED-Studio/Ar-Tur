<template>
  <section class="why-choose-section" :style="{'margin-bottom':`${indent}px`}">
    <div class="app-container">
    <div class="why-choose-cards">
      <div 
        v-for="advantage in advantages" 
        :key="advantage.id"
        class="why-choose-card"
        :class="{ 'featured': advantage.featured }"
        @click="selectAdvantage(advantage)"
      >
        <div class="card-icon-wrapper">
          <div class="card-icon">
            <span class="card-icon-emoji">{{ advantage.icon }}</span>
          </div>
          <div class="card-number">0{{ advantage.id }}</div>
        </div>

        <div class="card-content">
          <h3 class="card-title">{{ advantage.title }}</h3>
          <p class="card-description">{{ advantage.description }}</p>
          
          <div class="card-features">
            <span 
              v-for="(feature, index) in advantage.features.slice(0, 2)" 
              :key="index"
              class="feature-tag"
            >
              {{ feature }}
            </span>
            <span v-if="advantage.features.length > 2" class="feature-more">
              +{{ advantage.features.length - 2 }}
            </span>
          </div>

          <div class="card-footer">
            <div class="card-stats">
              <div class="stat-item" v-for="stat in advantage.stats" :key="stat.label">
                <span class="stat-value">{{ stat.value }}</span>
                <span class="stat-label">{{ stat.label }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  </section>
</template>

<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  emits: ['advantage-click'],

  props: {
    indent: {
      type: Number,
      default: 0
    }
  },

  setup(props, { emit }) {
    const primaryColor = '#00ce62'
    const hoveredCard = ref(null)

   const advantages = ref([
  {
    id: 1,
    title: "Локальные гиды",
    description: "Только местные гиды, которые знают каждый уголок Дагестана и могут показать настоящий, а не туристический регион.",
    features: ["Лицензированные гиды", "Носители языка", "Историки"],
    stats: [
      { value: "5+", label: "гидов" },
      { value: "98%", label: "рейтинг" }
    ],
    icon: "👨‍🏫",
    featured: true
  },
  {
    id: 2,
    title: "Авторские маршруты",
    description: "Уникальные программы, разработанные нашими экспертами специально для погружения в культуру и природу Дагестана.",
    features: ["Эксклюзивные маршруты", "Скрытые места", "Гибкие программы"],
    stats: [
      { value: "45", label: "маршрутов" },
      { value: "200+", label: "точек" }
    ],
    icon: "🗺️",
    featured: false
  },
  {
    id: 3,
    title: "Полное сопровождение",
    description: "От встречи в аэропорту до проводов — мы заботимся о каждом аспекте вашего путешествия.",
    features: ["Трансферы", "Проживание", "Питание", "Экскурсии"],
    stats: [
      { value: "24/7", label: "поддержка" },
      { value: "100%", label: "безопасность" }
    ],
    icon: "⚙️",
    featured: true
  },
  {
    id: 4,
    title: "Аутентичный опыт",
    description: "Встречи с местными жителями, мастер-классы и дегустации — настоящее погружение в культуру.",
    features: ["Мастер-классы", "Дегустации", "Встречи", "Традиции"],
    stats: [
      { value: "15+", label: "мастер-классов" },
      { value: "50+", label: "хозяев" }
    ],
    icon: "⭐",
    featured: false
  },
  {
    id: 5,
    title: "Туры не отменяются",
    description: "Мы гарантируем проведение туров независимо от количества участников. Ваше путешествие состоится на 100%.",
    features: ["Гарантия проведения", "Независимо от группы", "Надежность"],
    stats: [
      { value: "100%", label: "гарантия" },
      { value: "0", label: "отмен" }
    ],
    icon: "✅",
    featured: true
  }
])

  

    
    const selectAdvantage = (advantage) => {
      emit('advantage-click', advantage)
    }

    return {
      advantages,
      primaryColor,
      hoveredCard,
      selectAdvantage
    }
  }
})


</script>

<style scoped>
.why-choose-section {
  background: var(--background-color-primary);
}

.why-choose-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.why-choose-card {
  background: var(--background-color-secondary);
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  position: relative;
  border: 1px solid var(--card-border-color);
}

.why-choose-card:hover {
  transform: translateY(-0.5rem);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 
                0 10px 10px -5px rgba(0, 0, 0, 0.04);
  border-color: var(--card-border-hover-color);
}


.why-choose-card:active {
  transform: scale(0.98);
}

.card-icon-wrapper {
  position: relative;
  padding: 20px 20px 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.card-icon {
  width: 60px;
  height: 60px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  border: 2px solid #00ce62;
  background: rgba(0, 206, 98, 0.1);
}

.card-icon-emoji {
  font-size: 28px;
  line-height: 1;
}

.why-choose-card:hover .card-icon {
  transform: scale(1.05);
  background: rgba(0, 206, 98, 0.15);
}

.card-number {
  font-size: 1.5rem;
  font-weight: 800;
  color: #00ce62;
  opacity: 0.2;
  line-height: 1;
}

.card-content {
  padding: 0 20px 20px;
}

.card-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-color-tertiary);
  margin-bottom: 8px;
  line-height: 1.2;
}

.card-description {
  font-size: 0.85rem;
  color: var(--text-color-secondary);
  margin-bottom: 16px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-features {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 16px;
}

.feature-tag {
  background: rgba(0, 206, 98, 0.1);
  color: #00ce62;
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 0.7rem;
  font-weight: 500;
  white-space: nowrap;
  border: 1px solid rgba(0, 206, 98, 0.2);
}

.feature-more {
  background: var(--background-color-tertiary);
  color: var(--text-color-secondary);
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 0.7rem;
  font-weight: 500;
  border: 1px solid var(--card-border-color);
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding-top: 16px;
  border-top: 1px solid var(--card-border-color);
}

.card-stats {
  display: flex;
  gap: 16px;
}

.stat-item {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 1.1rem;
  font-weight: 700;
  color: #00ce62;
  line-height: 1;
}

.stat-label {
  font-size: 0.7rem;
  color: var(--text-color-secondary);
  margin-top: 2px;
  white-space: nowrap;
}




/* Адаптивность */
@media (max-width: 1024px) {
  .why-choose-cards {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {

  
  .card-title {
    font-size: 1.1rem;
  }
  
  .card-description {
    font-size: 0.8rem;
  }
  
}

@media (max-width: 480px) {
  .why-choose-cards {
    gap: 16px;
  }
  
  .why-choose-card {
    border-radius: 14px;
  }
  
  .card-icon-wrapper {
    padding: 16px 16px 0;
  }
  
  .card-content {
    padding: 0 16px 16px;
  }
  
  .card-icon {
    width: 50px;
    height: 50px;
  }
  
  .card-icon-emoji {
    font-size: 24px;
  }  
  .card-footer {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  .card-stats {
    width: 100%;
    justify-content: space-between;
  }
  
}
</style>