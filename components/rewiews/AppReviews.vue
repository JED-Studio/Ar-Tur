<template>
    <section class="app-reviews__section">
        <div class="app-container">
            <div class="app-reviews">
                

                <!-- Платформы -->
                <div class="reviews-platforms">
                    <button 
                        v-for="platform in platforms" 
                        :key="platform.id"
                        class="platform-btn"
                        :class="{ 'platform-btn--active': activePlatform === platform.id }"
                        @click="setActivePlatform(platform.id)"
                    >
                        <span class="platform-btn__icon"><img v-if="platform.icon" width="24" height="24" :src="platform.icon" alt=""></span>
                        <span class="platform-btn__name">{{ platform.name }}</span>
                        <span class="platform-btn__count">{{ platform.count }}</span>
                    </button>
                </div>

                <!-- Контейнер для отзывов с кнопками навигации -->
                <div v-if="filteredReviews.length > 0" class="reviews-container">
                    <!-- Кнопка "назад" -->
                    <button 
                        class="nav-btn nav-btn--prev"
                        @click="scrollReviews(-1)"
                        :disabled="!canScrollPrev"
                        aria-label="Предыдущие отзывы"
                    >
                        <span class="nav-btn__icon">‹</span>
                    </button>

                    <!-- Отзывы -->
                    <div 
                        ref="reviewsGrid"
                        class="reviews-grid"
                        @scroll="handleScroll"
                    >
                        <div 
                            v-for="review in filteredReviews" 
                            :key="review.id"
                            class="review-card"
                        >
                            <!-- Верхняя часть карточки -->
                            <div class="review-card__top">
                                <div class="reviewer-main">
                                    <div class="reviewer-avatar">
                                        <span class="avatar-initial">{{ getInitial(review.author) }}</span>
                                    </div>
                                    <div class="reviewer-info">
                                        <div class="reviewer-rating">
                                            <div class="rating-stars">
                                                <span 
                                                    v-for="n in 5" 
                                                    :key="n"
                                                    class="rating-star"
                                                    :class="{ 'rating-star--active': n <= review.rating }"
                                                >
                                                    ★
                                                </span>
                                            </div>
                                            <span class="rating-value">{{ review.rating }}/5</span>
                                        </div>
                                        <div class="reviewer-name-date">
                                            <h4 class="reviewer-name">{{ review.author }}</h4>
                                            <span class="reviewer-date">{{ review.date }}</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="platform-badge-large" :class="`badge--${review.platform}`">
                                    <span class="badge-icon">
                                        <img :src="review.image" alt="">
                                    </span>
                                </div>
                            </div>

                            <!-- Текст отзыва -->
                            <div class="review-card__content">
                                <p class="review-text">{{ review.text }}</p>
                            </div>

                            <!-- Нижняя часть карточки -->
                            <div class="review-card__bottom">
                                <a 
                                    :href="review.link"
                                    target="_blank"
                                    class="review-link"
                                    :class="`link--${review.platform}`"
                                >
                                    Отзыв на {{ platformNames[review.platform] }}
                                    <span class="link-arrow">→</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    <!-- Кнопка "вперед" -->
                    <button 
                        class="nav-btn nav-btn--next"
                        @click="scrollReviews(1)"
                        :disabled="!canScrollNext"
                        aria-label="Следующие отзывы"
                    >
                        <span class="nav-btn__icon">›</span>
                    </button>
                </div>
                <div v-else class="reviews-container">
                    <p class="reviews-empty">Отзывов нет</p>
                </div>

                <!-- Статистика -->
    

                <!-- Призыв к действию -->

            </div>
        </div>
    </section>
</template>

<script>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { reviews } from '@/data/reviews/reviews-people'

export default {
    name: 'AppReviews',

    setup() {
        const activePlatform = ref('all')
        const reviewsGrid = ref(null)
        const canScrollPrev = ref(false)
        const canScrollNext = ref(true)
       
        // Функции для скролла
        const scrollReviews = (direction) => {
            if (!reviewsGrid.value) return
            
            const scrollAmount = 370 // Шаг скролла в пикселях
            const currentScroll = reviewsGrid.value.scrollLeft
            const newScroll = currentScroll + (direction * scrollAmount)
            
            reviewsGrid.value.scrollTo({
                left: newScroll,
                behavior: 'smooth'
            })
        }

        const handleScroll = () => {
            if (!reviewsGrid.value) return
            
            const { scrollLeft, scrollWidth, clientWidth } = reviewsGrid.value
            
            canScrollPrev.value = scrollLeft > 0
            canScrollNext.value = scrollLeft + clientWidth < scrollWidth - 10 // Небольшой запас
        }

        // Добавляем обработчик ресайза
        const handleResize = () => {
            nextTick(() => {
                handleScroll()
            })
        }

        onMounted(() => {
            handleScroll()
            window.addEventListener('resize', handleResize)
        })

        onUnmounted(() => {
            window.removeEventListener('resize', handleResize)
        })

        // Добавляем обработчик изменения платформы
        const setActivePlatform = (platformId) => {
            activePlatform.value = platformId
            // Прокручиваем к началу при смене платформы
            nextTick(() => {
                if (reviewsGrid.value) {
                    reviewsGrid.value.scrollLeft = 0
                    handleScroll()
                }
            })
        }

        // Подсчет количества отзывов для каждой платформы
        const countReviewsByPlatform = computed(() => {
            const counts = {
                all: reviews.length,
                avito: reviews.filter(r => r.platform === 'avito').length,
                vk: reviews.filter(r => r.platform === 'vk').length,
                yandex: reviews.filter(r => r.platform === 'yandex').length
            }
            return counts
        })

        const platforms = computed(() => [
            { id: 'all', name: 'Все', icon: '', count: countReviewsByPlatform.value.all },
            { id: 'avito', name: 'Авито', icon: '/svg/social/avito.svg', count: countReviewsByPlatform.value.avito },
            { id: 'vk', name: 'VK', icon: '/svg/social/VK.svg', count: countReviewsByPlatform.value.vk },
            { id: 'yandex', name: 'Яндекс', icon: '/svg/social/yandex.svg', count: countReviewsByPlatform.value.yandex }
        ])

        const platformNames = {
            avito: 'Авито',
            vk: 'VK',
            yandex: 'Яндекс'
        }

        const platformLinks = {
            avito: 'https://www.avito.ru/user/reviews',
            vk: 'https://vk.com/topic-123456789',
            yandex: 'https://yandex.ru/maps/org/123456789/reviews'
        }

        const filteredReviews = computed(() => {
            if (activePlatform.value === 'all') {
                return reviews
            }
            return reviews.filter(review => review.platform === activePlatform.value)
        })

        const stats = computed(() => {
            const totalReviews = reviews.length
            const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews
            const positiveReviews = reviews.filter(review => review.rating >= 4).length
            const repliedReviews = reviews.filter(review => review.rating >= 4).length
            
            return {
                totalReviews,
                averageRating,
                positivePercentage: Math.round((positiveReviews / totalReviews) * 100),
                repliedPercentage: Math.round((repliedReviews / totalReviews) * 100)
            }
        })

       

        const getInitial = (name) => {
            return name.split(' ')[0][0] + (name.split(' ')[1] ? name.split(' ')[1][0] : '')
        }

        const getPlatformLink = (platform) => {
            return platformLinks[platform] || '#'
        }

        return {
            activePlatform,
            platforms,
            reviews,
            filteredReviews,
            platformNames,
            stats,
            reviewsGrid,
            canScrollPrev,
            canScrollNext,
            setActivePlatform,
            scrollReviews,
            handleScroll,
            getInitial,
            getPlatformLink
        }
    }
}
</script>

<style scoped>
/* Существующие стили остаются без изменений */
.app-reviews__section {
    background: var(--background-color-primary);
}

.app-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 16px;
}

/* Платформы */
.reviews-platforms {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-bottom: 40px;
    flex-wrap: wrap;
}

.platform-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 20px;
    background: var(--background-color-secondary);
    border: 1px solid var(--card-border-color);
    border-radius: 12px;
    font-weight: 500;
    color: var(--text-color-secondary);
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
}

.platform-btn:hover {
    transform: translateY(-2px);
    border-color: #00ce62;
    background: #00ce62;
    color: white;
}

.platform-btn--active {
    background: linear-gradient(135deg, #00ce62, #00a854);
    border-color: #00ce62;
    color: white;
}

.platform-btn__icon {
    font-size: 1.1rem;
}

.platform-btn__name {
    font-size: 0.9rem;
}

.platform-btn__count {
    font-size: 0.8rem;
    background: var(--background-color-tertiary);
    padding: 2px 8px;
    border-radius: 10px;
    margin-left: 4px;
}

.platform-btn--active .platform-btn__count {
    background: rgba(255, 255, 255, 0.2);
}

.platform-btn:hover .platform-btn__count {
    background: rgba(255, 255, 255, 0.2);
}

/* Контейнер для отзывов с кнопками навигации */
.reviews-container {
    position: relative;
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 40px;
}

/* Кнопки навигации */
.nav-btn {
    position: relative;
    width: 48px;
    height: 48px;
    border-radius: 0.75rem;
    background: var(--background-color-secondary);
    border: 1px solid var(--card-border-color);
    color: var(--text-color-secondary);
    font-size: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    flex-shrink: 0;
    z-index: 2;
}

.nav-btn:hover:not(:disabled) {
    background: linear-gradient(135deg, #00ce62, #00a854);
    border-color: #00ce62;
    color: white;
    transform: scale(1.1);
}

.nav-btn:disabled {
    opacity: 0.3;
    cursor: not-allowed;
}

.nav-btn__icon {
    display: block;
    line-height: 1;
    font-weight: bold;
}

.nav-btn--next{
    position: absolute;
    right: 0;
}

.nav-btn--prev{
    position: absolute;
    left: 0;
}

/* Сетка отзывов */
.reviews-grid {
    flex: 1;
    display: flex;
    gap: 20px;
    overflow-x: auto;
    scrollbar-width: none;
    -ms-overflow-style: none;
    padding: 23px 0;
}

.reviews-grid::-webkit-scrollbar {
    display: none;
}

.review-card {
    background: var(--background-color-secondary);
    border-radius: 16px;
    padding: 24px;
    border: 1px solid var(--card-border-color);
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
    display: flex;
    max-width: 350px;
    flex-direction: column;
    flex-shrink: 0;
}

.review-card:hover {
    transform: translateY(-4px);
    border-color: var(--card-border-hover-color);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

/* Верхняя часть карточки */
.review-card__top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 20px;
}

.reviewer-main {
    display: flex;
    gap: 16px;
    align-items: flex-start;
    flex: 1;
}

.reviewer-avatar {
    width: 56px;
    height: 56px;
    background: linear-gradient(135deg, #00ce62 0%, #00ce62 100%);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    color: white;
    font-size: 1.2rem;
    flex-shrink: 0;
}

.avatar-initial {
    font-size: 1.2rem;
}

.reviewer-info {
    flex: 1;
}

.reviewer-rating {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
}

.rating-stars {
    display: flex;
    gap: 2px;
}

.rating-star {
    color: #e5e7eb;
    font-size: 1.1rem;
}

.rating-star--active {
    color: #ffc107;
}

.rating-value {
    font-size: 0.9rem;
    color: var(--text-color-secondary);
    font-weight: 600;
}

.reviewer-name-date {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.reviewer-name {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--text-color-tertiary);
    line-height: 1.2;
}

.reviewer-date {
    font-size: 0.85rem;
    color: var(--text-color-secondary);
}

/* Текст отзыва */
.review-card__content {
    margin-bottom: 20px;
    flex: 1;
}

.review-text {
    color: var(--text-color-tertiary);
    font-size: 0.95rem;
    line-height: 1.6;
    margin: 0;
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

/* Нижняя часть карточки */
.review-card__bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 16px;
    border-top: 1px solid var(--card-border-color);
}

.review-tour {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 12px;
    background: var(--background-color-tertiary);
    border-radius: 8px;
    border: 1px solid var(--card-border-color);
}

.tour-icon {
    font-size: 0.9rem;
}

.tour-name {
    font-size: 0.85rem;
    color: var(--text-color-secondary);
    font-weight: 500;
}

/* Ссылка на отзыв */
.review-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    border-radius: 8px;
    font-size: 0.85rem;
    font-weight: 500;
    text-decoration: none;
    transition: all 0.2s ease;
}

.link--avito {
    background: rgba(0, 160, 227, 0.1);
    color: #00a0e3;
    border: 1px solid rgba(0, 160, 227, 0.2);
}

.link--vk {
    background: rgba(74, 118, 168, 0.1);
    color: #4a76a8;
    border: 1px solid rgba(74, 118, 168, 0.2);
}

.link--yandex {
    background: rgba(255, 204, 0, 0.1);
    color: #ffcc00;
    border: 1px solid rgba(255, 204, 0, 0.2);
}

.review-link:hover {
    transform: translateX(4px);
    filter: brightness(1.1);
}

.link-arrow {
    font-size: 0.9rem;
    transition: transform 0.2s ease;
}

.review-link:hover .link-arrow {
    transform: translateX(2px);
}


.badge-icon img {
    width: 24px;
    height: 24px;
}


.reviews-container {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 16px;
    margin-bottom: 40px;
}

.reviews-container .reviews-empty {
    font-size: 2.2rem;
    font-weight: 700;
    color: var(--text-color-tertiary);
    margin-bottom: 8px;
    line-height: 1.2;
}

/* Адаптивность */
@media (max-width: 768px) {
    .app-reviews__section {
        
    }

    .app-reviews__title {
        font-size: 1.5rem;
    }

    .app-reviews__subtitle {
        font-size: 1rem;
    }

    .reviews-container {
        gap: 8px;
    }

    .nav-btn {
        width: 40px;
        height: 40px;
        font-size: 1.3rem;
    }

   

    .reviews-grid {
        gap: 20px;
    }

    .reviews-platforms {
        padding-bottom: 10px;
        justify-content: flex-start;
    }

    .platform-btn {
        flex-shrink: 0;
    }

    .review-card__bottom {
        flex-direction: column;
        gap: 12px;
        align-items: flex-start;
    }

    .review-link {
        align-self: flex-end;
    }

  

   
}

@media (max-width: 480px) {
    .app-reviews__section {

    }

    .app-reviews__title {
        font-size: 1.3rem;
    }

    .app-reviews__subtitle {
        font-size: 0.9rem;
    }

    .review-card {
        max-width: 280px;
        padding: 20px;
    }

    .review-card__top {
        gap: 16px;
    }

    .platform-badge-large {
        align-self: flex-start;
    }

    .reviewer-main {
        width: 100%;
    }


    /* На мобильных скрываем кнопки навигации */
    .nav-btn {
        display: none;
    }
}

/* На очень маленьких экранах показываем индикаторы скролла */
@media (max-width: 320px) {
    .reviews-grid {
        padding-bottom: 20px;
        margin-bottom: -10px;
    }
}
</style>