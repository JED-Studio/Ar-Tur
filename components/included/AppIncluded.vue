<template>
  <section class="included-interactive-section">
    <div class="app-container">
    <!--
      <div class="included-header">
        <h2 class="included-title" style="font-family: 'FuturaRoundBold', sans-serif; color: #00ce62;font-size: 2rem; font-weight: 700;color: var(--text-color-tertiary); margin-bottom: 10px;">Что включено в стоимость тура</h2>
        <p class="included-subtitle" style="font-size: 1.1rem; color: var(--text-color-secondary); max-width: 500px;margin: 0 auto;">Все самое важное уже входит в цену — просто наслаждайтесь!</p>
      </div>
    -->
      <div class="included-content">
        <!-- Левая часть: компактный список услуг -->
        <div class="included-list">
          <div 
            v-for="item in includedItems" 
            :key="item.id"
            class="included-item"
            :class="{ 'active': activeItem === item.id }"
            @mouseenter="setActiveItem(item.id)"
            @click="selectItem(item)"
          >
            <div class="item-icon-wrapper">
              <div class="item-icon">
                <span class="icon-emoji">{{ item.icon }}</span>
              </div>
            </div>
            
            <div class="item-content">
              <div class="item-header">
                <h3 class="item-title">{{ item.title }}</h3>
              </div>
              
              <div class="item-features">
                <span 
                  v-for="(feature, index) in item.features.slice(0, 2)" 
                  :key="index"
                  class="feature-tag"
                >
                  {{ feature }}
                </span>
                <span v-if="item.features.length > 2" class="feature-more">
                  +{{ item.features.length - 2 }}
                </span>
              </div>
              
              
            </div>
            <div class="item-badge-container">
                <div class="item-badge"><span class="stat-included">✓</span> включено </div>
              </div>
          </div>
        </div>
        
        <!-- Правая часть: фотография -->
        <div class="included-photo">
          <div class="photo-container">
            <NuxtImg 
              :src="activePhoto" 
              :alt="activeItemTitle"
              class="main-photo"
              quality="80"
              sizes="xs:300px lg:500px"
              loading="lazy"
              format="webp"
            />
            <div class="photo-overlay">
              <div class="photo-info">
                <h3 class="photo-title">{{ activeItemTitle }}</h3>
                <p class="photo-description">{{ activeItemDescription }}</p>
                <div class="photo-badge" v-if="activeItemBadge">
                  {{ activeItemBadge }}
                </div>
              </div>
            </div>
          </div>
          
          <!-- Статистика -->
          <div class="photo-stats">
            <div class="stats-item">
              <div class="stats-icon">💰</div>
              <div class="stats-content">
                <div class="stats-label">Экономия</div>
                <div class="stats-value">~ {{ totalSavings.toLocaleString() }} ₽</div>
              </div>
            </div>
            <div class="stats-item">
              <div class="stats-icon">🎯</div>
              <div class="stats-content">
                <div class="stats-label">Услуг включено</div>
                <div class="stats-value">{{ includedItems.length }}</div>
              </div>
            </div>
            <div class="stats-item">
              <div class="stats-icon">✅</div>
              <div class="stats-content">
                <div class="stats-label">Гарантия</div>
                <div class="stats-value">100% включено</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'default'
  }
})

const emit = defineEmits(['item-click'])

const activeItem = ref(1)

// Компактные данные о включенных услугах
const includedItems = ref([
  {
    id: 1,
    title: 'Проживание',
    description: 'Комфортные отели и гостевые дома в горах Дагестана',
    icon: '🏨',
    features: ['2-3 местные номера', 'Собственная ванная'],
    photo: '/img/habitation/hotel_4.jpg'
  },
  {
    id: 2,
    title: 'Питание',
    description: 'Полноценное 3-разовое питание с блюдами национальной кухни',
    icon: '🍽️',
    features: ['Завтраки', 'Обеды', 'Ужины'],
    photo: '/img/habitation/hotel_5.jpg'
  },
  {
    id: 3,
    title: 'Трансфер',
    description: 'Все переезды по программе на комфортном транспорте',
    icon: '🚗',
    features: ['Встреча в аэропорту', 'Все переезды'],
    photo: '/img/car.jpg'
  },
  {
    id: 4,
    title: 'Профессиональный гид',
    description: 'Сопровождение опытным гидом-краеведом',
    icon: '👨‍🏫',
    features: ['Лицензированный гид', 'Ответы 24/7'],
    photo: '/img/IMG_0526.jpg'
  },
  {
    id: 5,
    title: 'Фотосессии',
    description: 'Профессиональные фото в самых живописных локациях',
    icon: '📸',
    features: ['У Сулакского каньона', 'В древних аулах'],
    photo: '/img/photo.jpg'
  },
  {
    id: 6,
    title: 'Кофе-брейки',
    description: 'Привалы в живописных местах с горячими напитками',
    icon: '☕',
    features: ['На смотровых площадках', 'Чай/кофе'],
    photo: '/img/sulak_canyon/attractions/cafe.webp'
  },
  {
    id: 7,
    title: 'Входные билеты',
    description: 'Вход на все достопримечательности и музеи по программе',
    icon: '🎟️',
    features: ['Музеи Дербента', 'Смотровые площадки'],
    photo: '/img/derbent/attractions/carpet_museum.webp'
  },
  {
    id: 8,
    title: 'Прогулка на катере',
    description: 'Незабываемое путешествие по Сулакскому каньону',
    icon: '🛥️',
    features: ['1 час прогулки', 'Фотосессия с воды'],
    photo: '/img/cater.jpg'
  }
])

// Вычисляемые свойства
const activeItemData = computed(() => {
  return includedItems.value.find(item => item.id === activeItem.value) || includedItems.value[0]
})

const activePhoto = computed(() => {
  return activeItemData.value.photo || '/img/card-tours/Sulac.webp'
})

const activeItemTitle = computed(() => {
  return activeItemData.value.title
})

const activeItemDescription = computed(() => {
  return activeItemData.value.description
})

const activeItemBadge = computed(() => {
  return activeItemData.value.badge
})

const totalSavings = computed(() => {
  return includedItems.value.reduce((sum, item) => {
    const price = parseFloat(item.price?.match(/\d+/)?.[0] || 600)
    return sum + price
  }, 0)
})

// Методы
const setActiveItem = (itemId) => {
  activeItem.value = itemId
}

const selectItem = (item) => {
  emit('item-click', item)
}

// JSON-LD для SEO
useSchemaOrg([
  defineItemList({
    name: 'Услуги, включенные в стоимость тура',
    description: 'Полный список услуг, которые включены в стоимость туров по Дагестану',
    itemListElement: includedItems.value.map((item, index) => ({
      '@type': 'Service',
      name: item.title,
      description: item.description,
      provider: {
        '@type': 'TravelAgency',
        name: 'AR-TUR'
      }
    }))
  })
])
</script>

<style scoped>
.included-interactive-section {
  background: var(--background-color-primary);
  margin-bottom: 100px;
}

.app-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.included-header {
  text-align: center;
  margin-bottom: 40px;
}



.included-content {
  display: flex;
  gap: 30px;
  align-items: start;
}

/* Левая часть: компактный список услуг */
.included-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 50%;
}

.included-item {
  background: var(--background-color-secondary);
  border-radius: 12px;
  padding: 15px;
  border: 1px solid var(--card-border-color);
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 70px;
}

.included-item:hover {
  border-color: #00ce62;
  box-shadow: 0 4px 12px rgba(0, 206, 98, 0.1);
  transform: translateY(-2px);
}

.included-item.active {
  border-color: #00ce62;
  background: linear-gradient(90deg, rgba(0, 206, 98, 0.08) 0%, transparent 100%);
  box-shadow: 0 6px 16px rgba(0, 206, 98, 0.15);
}

.item-icon-wrapper {
  flex-shrink: 0;
}

.item-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  background: rgba(0, 206, 98, 0.1);
  border: 2px solid #00ce62;
  transition: all 0.3s ease;
}

.included-item.active .item-icon {
  background: #00ce62;
  color: white;
  transform: scale(1.1);
}

.item-content {
  flex: 1;
  min-width: 0; /* Для правильного обрезания текста */
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
}

.item-badge-container {
 
}

.item-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-color-tertiary);
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-badge {
  background: #00ce62;
  color: white;
  padding: 2px 8px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  margin-left: 8px;
  flex-shrink: 0;
  gap: 4px;
  display: flex;
  align-items: center;

}

.item-features {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.feature-tag {
  background: rgba(0, 206, 98, 0.08);
  color: #00a854;
  padding: 2px 6px;
  border-radius: 6px;
  font-size: 0.7rem;
  font-weight: 500;
  border: 1px solid rgba(0, 206, 98, 0.2);
  white-space: nowrap;
}

.feature-more {
  background: var(--background-color-tertiary);
  color: var(--text-color-secondary);
  padding: 2px 6px;
  border-radius: 6px;
  font-size: 0.7rem;
  font-weight: 500;
  border: 1px solid var(--card-border-color);
}


.stat-included {
  font-weight: 600;
  color: white;
  font-size: 0.9rem;
}

/* Правая часть: фотография */
.included-photo {
  position: sticky;
  top: 120px;
  flex: 50%;
}

.photo-container {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  margin-bottom: 20px;
  height: 350px;
}

.main-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.photo-container:hover .main-photo {
  transform: scale(1.03);
}

.photo-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
  padding: 20px;
  color: white;
}

.photo-info {
  max-width: 80%;
}

.photo-title {
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 5px;
  line-height: 1.2;
}

.photo-description {
  font-size: 0.9rem;
  opacity: 0.9;
  margin-bottom: 10px;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.photo-badge {
  display: inline-block;
  background: #00ce62;
  color: white;
  padding: 4px 12px;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 600;
}

/* Статистика */
.photo-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.stats-item {
  background: var(--background-color-secondary);
  border-radius: 12px;
  padding: 15px;
  border: 1px solid var(--card-border-color);
  display: flex;
  align-items: center;
  gap: 12px;
  transition: all 0.2s ease;
}

.stats-item:hover {
  border-color: #00ce62;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 206, 98, 0.1);
}

.stats-icon {
  font-size: 24px;
  width: 40px;
  height: 40px;
  background: rgba(0, 206, 98, 0.1);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #00ce62;
  border: 2px solid rgba(0, 206, 98, 0.3);
  flex-shrink: 0;
}

.stats-content {
  flex: 1;
}

.stats-label {
  font-size: 0.75rem;
  color: var(--text-color-secondary);
  margin-bottom: 4px;
}

.stats-value {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text-color-tertiary);
}

/* Адаптивность */
@media (max-width: 992px) {
  .included-content {
    flex-direction: column-reverse;
    gap: 30px;
  }

  .included-list {
    width: 100%;
  }
  
  .included-photo {
    position: static;
    width: 100%;
  }
}

@media (max-width: 768px) {
  .included-title {
    font-size: 1.8rem;
  }
  
  .main-photo {
  }
  
  .photo-stats {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 576px) {
  .included-header {
    margin-bottom: 30px;
  }
  
  .included-item {
    padding: 12px;
    min-height: 65px;
  }
  
  .item-icon {
    width: 36px;
    height: 36px;
    font-size: 16px;
  }
  
  .item-title {
    font-size: 0.95rem;
  }
  
  .main-photo {
    
  }
  
  .photo-overlay {
    padding: 15px;
  }
  
  .photo-title {
    font-size: 1.1rem;
  }
  
  .photo-stats {
    grid-template-columns: 1fr;
    gap: 10px;
  }
  
  .stats-item {
    padding: 12px;
  }
}


</style>