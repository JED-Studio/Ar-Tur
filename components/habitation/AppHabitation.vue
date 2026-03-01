<template>
  <section class="simple-accommodation-section">
    <div class="app-container">
      <div class="simple-accommodation-card">
        <!-- Фотографии в сетке -->
        <div class="photos-grid" v-if="accommodation.photos && accommodation.photos.length">
          <div class="main-photo-container">
            <NuxtImg 
              :src="accommodation.photos[0]" 
              :alt="accommodation.title"
              class="main-photo"
              quality="70"
              sizes="xs:300px sm:576px md:690px lg:774px"
              format="webp"
              itemprop="contentUrl"
              loading="lazy"
              @click="openFullScreenGallery(0)"
              
            />

          </div>
          <div class="additional-photos" v-if="accommodation.photos.length > 1">
            <div 
              v-for="(photo, index) in accommodation.photos.slice(1, 5)" 
              :key="index"
              class="additional-photo-wrapper"
              @click="openFullScreenGallery(index + 1)"
            >
              <NuxtImg 
                :src="photo" 
                :alt="`Фото ${index + 2}`"
                class="additional-photo"
                quality="70"
                sizes="xs:30px sm:60px md:100px lg:151px"
                loading="lazy"
                format="webp"
              />

              <div class="photo-overlay" v-if="index === 3 && accommodation.photos.length > 5">
                +{{ accommodation.photos.length - 5 }} фото
              </div>
            </div>
          </div>
        </div>

        <!-- Контент -->
        <div class="accommodation-content">
          <!-- Заголовок и рейтинг -->
          <div class="accommodation-header">
            <div class="title-section">
              <h1 class="accommodation-title">{{ accommodation.title }}</h1>
              <div class="accommodation-subtitle">{{ accommodation.subtitle }}</div>
            </div>
            
            <div class="rating-section">
              <div class="accommodation-rating">
                <span class="rating-stars">★★★★★</span>
                <span class="rating-value">{{ accommodation.rating }}</span>
                <span class="reviews-count">({{ accommodation.reviews }} отзывов)</span>
              </div>
              <div class="accommodation-location">
                <span class="location-icon">📍</span>
                {{ accommodation.location }}
              </div>
            </div>
          </div>

          <!-- Основные характеристики 
          <div class="highlights-section">
            <div class="highlights-grid">
              <div 
                v-for="highlight in accommodation.highlights" 
                :key="highlight.title"
                class="highlight-item"
              >
                <div class="highlight-icon">{{ highlight.icon }}</div>
                <div class="highlight-content">
                  <div class="highlight-title">{{ highlight.title }}</div>
                  <div class="highlight-value">{{ highlight.value }}</div>
                </div>
              </div>
            </div>
          </div>-->

          <!-- Описание -->
          <div class="description-section">
            <h3 class="section-title">Описание</h3>
            <p class="accommodation-description">{{ accommodation.description }}</p>
            
            <!-- Основные особенности -->
            <div class="main-features">
              <div class="features-grid">
                <div 
                  v-for="feature in accommodation.mainFeatures" 
                  :key="feature"
                  class="main-feature-item"
                >
                  <span class="feature-icon">{{ getFeatureIcon(feature) }}</span>
                  <span class="feature-text">{{ feature }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Питание -->
          <div class="meal-plan-section" v-if="accommodation.mealPlan">
            <h3 class="section-title">
              <span class="meal-icon">🍽️</span> Питание
            </h3>
            <div class="meal-plan-details">
              <div class="meal-types">
                <div 
                  v-for="meal in accommodation.mealPlan" 
                  :key="meal.name"
                  class="meal-type-card"
                  @mouseenter="hoveredMeal = meal.name"
                  @mouseleave="hoveredMeal = null"
                >
                  <div class="meal-header">
                    <span class="meal-name-icon">{{ meal.icon || getMealIcon(meal.name) }}</span>
                    <span class="meal-name">{{ meal.name }}</span>
                    <!-- Всегда показываем бейдж "Включено" -->
                    <span class="included-badge">✓ Включено</span>
                  </div>
                  <div class="meal-details" v-if="meal.time || meal.description">
                    <span class="meal-time" v-if="meal.time">{{ meal.time }}</span>
                    <span class="meal-description" v-if="meal.description">{{ meal.description }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          
        </div>
      </div>

      <!-- Модальное окно для полноэкранной галереи -->
      <AppModalWindow v-if="showModal" @close="closeModal">
        <div class="modal-content">
          <button class="nav-button prev-button" @click="prevImage">
            ‹
          </button>
          
          <div class="modal-image-container">
            <NuxtImg 
              :src="accommodation.photos[currentImageIndex]" 
              class="modal-image"
              quality="90"
              width="450"
              format="webp"
              loading="lazy"
              :alt="`Фото ${currentImageIndex + 1}`"
            />
            <div class="image-counter" v-if="accommodation.photos.length > 1">
              {{ currentImageIndex + 1 }} / {{ accommodation.photos.length }}
            </div>
          </div>
          
          <button class="nav-button next-button" @click="nextImage">
            ›
          </button>
        </div>
      </AppModalWindow>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import AppModalWindow from '../modal_window/AppModalWindow.vue'

const props = defineProps({
  accommodation: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['gallery-open'])

// Состояния для галереи
const showModal = ref(false)
const currentImageIndex = ref(0)
const hoveredMeal = ref(null)

// Используем переданные данные или дефолтные
const accommodation = computed(() => {
  const defaultData = {
    id: 1,
    title: "Мини гостиницы в горах",
    subtitle: "Проживание с панорамным видом на Кавказские горы",
    photos: [
      '/img/habitation/hotel_11.jpg',
      '/img/habitation/hotel_3.jpg',
      '/img/habitation/hotel_1.jpg',
      '/img/habitation/hotel_2.jpg',
      '/img/habitation/hotel_4.jpg',
      '/img/habitation/hotel_5.jpg',
      '/img/habitation/hotel_6.jpg',
      '/img/habitation/hotel_8.jpg',
      '/img/habitation/hotel_9.jpg',
      '/img/habitation/hotel_10.jpg',
    ],
    rating: 4.9,
    reviews: 156,
    location: "Дагестан, Россия",
    bestseller: true,
    discount: 15,
    featured: true,
    
    highlights: [
      { icon: '👨‍👩‍👧‍👦', title: 'Вместимость', value: '2-6 человек' },
      { icon: '🛏️', title: 'Спальные места', value: '3 комнаты' },
      { icon: '🏔️', title: 'Вид', value: 'Панорамный' },
      { icon: '🚗', title: 'Парковка', value: 'Бесплатная' },
    ],
    
    description: "Уютные гостевые дома в традиционном дагестанском стиле с современным комфортом. Расположен в живописном горном селе с захватывающим видом на Кавказские горы. Идеально подходит для семейного отдыха, романтического путешествия или творческого уединения.",
    
    mainFeatures: [
      "2-3 местные номера",
      "3-разовое питание",
      "Вид на горы с балкона",
      "Бесплатный Wi-Fi",
      "Кондиционер",
      "Терраса для отдыха",
      "Мангальная зона"
    ],
    
    mealPlan: [
      { 
        name: "Завтрак", 
        icon: "🌅", 
        time: "08:00-11:00", 
        description: "Шведский стол с местными продуктами",
        included: true 
      },
      { 
        name: "Обед", 
        icon: "🍲", 
        time: "13:00-15:00", 
        description: "Традиционные дагестанские блюда",
        included: false 
      },
      { 
        name: "Ужин", 
        icon: "🌙", 
        time: "19:00-21:00", 
        description: "Ужин по меню с выбором блюд",
        included: false 
      }
    ],
    
  
  }
  
  return Object.keys(props.accommodation).length ? props.accommodation : defaultData
})

// Методы для галереи
const openFullScreenGallery = (index) => {
  currentImageIndex.value = index
  showModal.value = true
  emit('gallery-open', { photos: accommodation.value.photos, index })
}

const nextImage = () => {
  if (currentImageIndex.value < accommodation.value.photos.length - 1) {
    currentImageIndex.value++
  }
}

const prevImage = () => {
  if (currentImageIndex.value > 0) {
    currentImageIndex.value--
  }
}

const closeModal = () => {
  showModal.value = false
}

// Обработка клавиш для навигации
const handleKeydown = (event) => {
  if (!showModal.value) return
  
  if (event.key === 'ArrowRight') {
    nextImage()
  } else if (event.key === 'ArrowLeft') {
    prevImage()
  } else if (event.key === 'Escape') {
    closeModal()
  }
}

// Добавляем обработчик клавиш
onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})

const getFeatureIcon = (feature) => {
  const icons = {
    '2-3 местные номера': '👨‍👩‍👧',
    '3-разовое питание': '🍽️',
    'Вид на горы с балкона': '🏔️',
    'Бесплатный Wi-Fi': '📶',
    'Кондиционер': '❄️',
    'Собственная кухня': '👨‍🍳',
    'Терраса для отдыха': '🌿',
    'Мангальная зона': '🔥'
  }
  return icons[feature] || '✓'
}

const getMealIcon = (mealName) => {
  const icons = {
    'Завтрак': '🌅',
    'Обед': '🍲',
    'Ужин': '🌙'
  }
  return icons[mealName] || '🍽️'
}
</script>

<style scoped>
.simple-accommodation-section {
  background: var(--background-color-primary);
  margin-bottom: 100px;
}

.simple-accommodation-card {
  background: var(--background-color-secondary);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: var(--organizer-card-shadow);
  border: 1px solid var(--card-border-color);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.simple-accommodation-card:hover {
  transform: translateY(-0.5rem);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 
              0 10px 10px -5px rgba(0, 0, 0, 0.04);
  border-color: var(--card-border-hover-color);
}

/* Фотографии в сетке */
.photos-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 10px;
  padding: 20px;
  
}

.main-photo-container {
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
}

.main-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.main-photo:hover {
  transform: scale(1.05);
}

.additional-photos {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.additional-photo-wrapper {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
}

.additional-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.additional-photo-wrapper:hover .additional-photo {
  transform: scale(1.1);
}

.photo-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  font-weight: 600;
}

/* Контент */
.accommodation-content {
  padding: 30px;
}

/* Заголовок */
.accommodation-header {
  margin-bottom: 25px;
  padding-bottom: 20px;
  border-bottom: 2px solid var(--card-border-color);
}

.title-section {
  margin-bottom: 15px;
}

.accommodation-title {
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-color-tertiary);
  margin-bottom: 8px;
  line-height: 1.2;
}

.accommodation-subtitle {
  font-size: 1.1rem;
  color: var(--text-color-secondary);
}

.rating-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}

.accommodation-rating {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rating-stars {
  color: #FFD700;
  letter-spacing: 1px;
  font-size: 1.1rem;
}

.rating-value {
  font-weight: 700;
  font-size: 1.1rem;
  color: var(--text-color-tertiary);
}

.reviews-count {
  color: var(--text-color-secondary);
  font-size: 0.9rem;
}

.accommodation-location {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--text-color-secondary);
  font-size: 0.95rem;
  font-weight: 500;
}

.location-icon {
  font-size: 1.1rem;
}


/* Основные характеристики */
.highlights-section {
  margin-bottom: 30px;
}

.highlights-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.highlight-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px;
  background: var(--background-color-tertiary);
  border-radius: 12px;
  border: 1px solid var(--card-border-color);
}

.highlight-icon {
    width: 60px;
    height: 60px;
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    border: 2px solid #00ce62;
    background: rgba(0, 206, 98, 0.1);
    font-size: 28px;
}

.highlight-content {
  flex: 1;
}

.highlight-title {
  font-size: 0.85rem;
  color: var(--text-color-secondary);
  margin-bottom: 4px;
  font-weight: 500;
}

.highlight-value {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-color-tertiary);
}

/* Описание */
.description-section {
  margin-bottom: 30px;
}

.section-title {
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--text-color-tertiary);
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.accommodation-description {
  font-size: 1rem;
  line-height: 1.6;
  color: var(--text-color-secondary);
  margin-bottom: 20px;
}

.main-features {
  margin-top: 20px;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.main-feature-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: rgba(0, 206, 98, 0.05);
  border-radius: 10px;
  border: 1px solid rgba(0, 206, 98, 0.2);
}

.feature-icon {
  font-size: 1.2rem;
}

.feature-text {
  font-weight: 500;
  color: var(--text-color-tertiary);
  font-size: 0.95rem;
}

/* Питание - ОБНОВЛЕННЫЕ СТИЛИ */
.meal-plan-section {
  margin-bottom: 30px;
}

.meal-plan-details {
  background: var(--background-color-tertiary);
  border-radius: 12px;
  padding: 20px;
  border: 1px solid var(--card-border-color);
}

.meal-types {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.meal-type-card {
  position: relative;
  padding: 15px;
  background: var(--background-color-secondary);
  border-radius: 10px;
  border: 2px solid var(--card-border-color);
  transition: all 0.3s ease;
  color: var(--text-color-tertiary);
  overflow: hidden;
  cursor: pointer;
}

/* Обычное состояние карточки */
.meal-type-card {
  border-color: var(--card-border-color);
}

/* Бейдж "Включено" в обычном состоянии - скрыт */
.meal-type-card .included-badge {
  opacity: 0;
  transform: translateY(5px);
  transition: all 0.3s ease;
}

/* Состояние при наведении на карточку */
.meal-type-card:hover {
  border-color: #00ce62;
  background: rgba(0, 206, 98, 0.05);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

/* Бейдж "Включено" при наведении - появляется */
.meal-type-card:hover .included-badge {
  opacity: 1;
  transform: translateY(0);
}

.meal-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  position: relative;
  z-index: 1;
}

.meal-name-icon {
  font-size: 1.3rem;
}

.meal-name {
  font-weight: 600;
  color: var(--text-color-tertiary);
  flex: 1;
  font-size: 0.95rem;
}

.included-badge {
  background: #00ce62;
  color: white;
  padding: 5px 12px;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 600;
  border: 1px solid #00a854;
  white-space: nowrap;
  box-shadow: 0 2px 4px rgba(0, 206, 98, 0.2);
}

.meal-details {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 0.85rem;
  color: var(--text-color-secondary);
}

/* Размещение */
.rooms-section {
  margin-bottom: 20px;
}

.rooms-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.room-card {
  padding: 15px;
  background: var(--background-color-secondary);
  border-radius: 12px;
  border: 1px solid var(--card-border-color);
  transition: all 0.3s ease;
  color: var(--text-color-tertiary);
}

.room-card:hover {
  border-color: var(--card-border-hover-color);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.room-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.room-icon {
  font-size: 1.3rem;
}

.room-type {
  font-weight: 600;
  color: var(--text-color-tertiary);
  font-size: 1rem;
}

.room-details {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.room-capacity {
  font-weight: 500;
  color: var(--text-color-secondary);
  font-size: 0.9rem;
}

.room-features-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.room-feature-tag {
  background: var(--background-color-tertiary);
  padding: 4px 10px;
  border-radius: 15px;
  font-size: 0.75rem;
  color: var(--text-color-secondary);
  border: 1px solid var(--card-border-color);
}

/* Стили для модального окна галереи */
.modal-content {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 100%;
  height: 100%;
}

.modal-image-container {
  position: relative;
  max-width: 90vw;
  max-height: 90vh;
}

.modal-image {
  display: block;
  width: 100%;
  height: auto;
  max-height: 80vh;
  object-fit: contain;
  border-radius: 8px;
}

.nav-button {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: var(--background-color-secondary);
  border: 1px solid var(--card-border-color);
  border-radius: 12px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-color-secondary);
  font-size: 24px;
  cursor: pointer;
  z-index: 2;
  transition: all 0.2s ease;
}

.nav-button:hover {
  background: var(--background-color-tertiary);
  color: var(--nav-item-hover-color); 
  border-color: var(--card-border-hover-color);
}

.prev-button {
  left: 20px;
}

.next-button {
  right: 20px;
}

.image-counter {
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  color: white;
  background: rgba(0, 0, 0, 0.7);
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 14px;
}

/* Адаптивность */
@media (max-width: 1024px) {
  .highlights-grid,
  .meal-types,
  .rooms-list {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .photos-grid {
    grid-template-columns: 1fr;
    height: auto;
  }
  
  .additional-photos {
    grid-template-columns: repeat(4, 1fr);
    height: 80px;
  }
  
  .accommodation-content {
    padding: 20px;
  }
  
  .accommodation-title {
    font-size: 1.6rem;
  }
  
  .nav-button {
    width: 40px;
    height: 40px;
    font-size: 20px;
  }
  
  .prev-button {
    left: 10px;
  }
  
  .next-button {
    right: 10px;
  }
}

@media (max-width: 576px) {
  .photos-grid {
    padding: 15px;
  }
  
  .additional-photos {
    grid-template-columns: repeat(4, 1fr);
    height: 80px;
  }
  
  .highlights-grid,
  .meal-types,
  .rooms-list {
    grid-template-columns: 1fr;
  }
  
  .accommodation-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  
  .rating-section {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>