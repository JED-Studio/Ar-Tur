<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
    props: {
        tour: {
            type: Object,
            required: true
        }
    },
    setup() {
        const activeDay = ref(1)
        return {
            activeDay
        }
    }
})
</script>

<template>
    <!-- Программа по дням -->
    <section class="itinerary-section">
        <div class="itinerary-header">
            <div class="itinerary-header__icon">
                📅
            </div>
            <div>
                <h2 class="itinerary-title">Программа тура</h2>
                <p class="itinerary-subtitle">Подробное расписание по дням</p>
            </div>
        </div>
        
        <!-- Навигация по дням -->
        <div class="days-navigation-container">
            <div class="days-navigation">
                <button 
                    v-for="day in tour.days" 
                    :key="day.number"
                    class="day-nav-btn"
                    :class="{ 
                        'day-nav-btn--active': activeDay === day.number,
                        'day-nav-btn--first': day.number === 1,
                        'day-nav-btn--last': day.number === tour.days.length
                    }"
                    @click="activeDay = day.number"
                    :aria-label="`День ${day.number}: ${day.shortTitle}`"
                >
                    <div class="day-nav-btn__content">
                        <span class="day-nav-number">День {{ day.number }}</span>
                        <span class="day-nav-title">{{ day.shortTitle }}</span>
                    </div>
                    
                </button>
            </div>
        </div>

        <!-- Контент дней -->
        <div class="days-content">
            <div 
                v-for="day in tour.days" 
                :key="day.number"
                v-show="activeDay === day.number"
                class="day-content"
                :aria-hidden="activeDay !== day.number"
            >
                <!-- Заголовок дня -->
                <div class="day-header-card">
                    <div class="day-header-card__content">
                        <div class="day-header-card__badge">
                            День {{ day.number }}
                        </div>
                        <h3 class="day-title">{{ day.title }}</h3>
                        <p class="day-subtitle">{{ day.subtitle }}</p>
                        
                        <div class="day-highlights">
                            <span 
                                v-for="(highlight, index) in day.highlights" 
                                :key="index"
                                class="day-highlight"
                            >
                                {{ highlight }}
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Изображение дня -->
                <div class="day-image-card">
                    <div class="day-image-card__overlay">
                        <div class="day-image-card__badge">
                            <span class="day-image-card__badge-icon">📸</span>
                            <span class="day-image-card__badge-text">Фото дня</span>
                        </div>
                    </div>
                    <img 
                        :src="day.image" 
                        :alt="`Фото для дня ${day.number}`"
                        class="day-image-card__img"
                        loading="lazy"
                    >
                </div>

                <!-- Расписание дня -->
                <div class="schedule-card">
                    <div class="schedule-card__header">
                        <h4 class="schedule-card__title">
                            <span class="schedule-card__title-icon">⏰</span>
                            Расписание дня
                        </h4>
                        <div class="schedule-card__duration">
                            Общая продолжительность: {{ day.totalDuration }}
                        </div>
                    </div>
                    
                    <div class="schedule-timeline">
                        <div 
                            v-for="(activity, index) in day.schedule" 
                            :key="index"
                            class="timeline-item"
                            :class="{
                                'timeline-item--start': index === 0,
                                'timeline-item--end': index === day.schedule.length - 1
                            }"
                        >
                            <div class="timeline-item__line">
                                <div class="timeline-item__dot"></div>
                                <div class="timeline-item__connector"></div>
                            </div>
                            
                            <div class="timeline-item__content">
                                <div class="timeline-item__time">
                                    {{ activity.time }}
                                    <span class="timeline-item__duration">{{ activity.duration }}</span>
                                </div>
                                
                                <div class="timeline-item__card">
                                    <div class="timeline-item__header">
                                        <h5 class="timeline-item__title">{{ activity.title }}</h5>
                                        <div 
                                            v-if="activity.type" 
                                            class="timeline-item__type"
                                            :class="`timeline-item__type--${activity.type}`"
                                            :aria-label="`Тип активности: ${activity.typeLabel}`"
                                        >
                                            {{ activity.typeLabel }}
                                        </div>
                                    </div>
                                    
                                    <p class="timeline-item__description">{{ activity.description }}</p>
                                    
                                    <div 
                                        v-if="activity.details && activity.details.length > 0"
                                        class="timeline-item__details"
                                    >
                                        <div 
                                            v-for="(detail, detailIndex) in activity.details" 
                                            :key="detailIndex"
                                            class="timeline-detail"
                                        >
                                            <div class="timeline-detail__icon">
                                                {{ detail.icon }}
                                            </div>
                                            <div class="timeline-detail__content">
                                                <div class="timeline-detail__text">{{ detail.text }}</div>
                                                <div 
                                                    v-if="detail.subtext" 
                                                    class="timeline-detail__subtext"
                                                >
                                                    {{ detail.subtext }}
                                                </div>
                                            </div>
                                            <div 
                                                v-if="detail.price" 
                                                class="timeline-detail__price"
                                            >
                                                {{ detail.price }}
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div 
                                        v-if="activity.notes" 
                                        class="timeline-item__notes"
                                    >
                                        <span class="timeline-item__notes-icon">💡</span>
                                        <span class="timeline-item__notes-text">{{ activity.notes }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
/* Секция программы */
.itinerary-section {
    margin-bottom: 30px;
    padding: 24px;
    background: var(--background-color-secondary);
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    position: relative;
    border: 1px solid var(--card-border-color);
}


.itinerary-header {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    margin-bottom: 28px;
}

.itinerary-header__icon {
    font-size: 2.5rem;
    filter: drop-shadow(0 4px 8px rgba(0, 206, 98, 0.3));
    animation: calendarPulse 4s ease-in-out infinite;
}

@keyframes calendarPulse {
    0%, 100% {
        transform: scale(1) rotate(0deg);
    }
    25% {
        transform: scale(1.05) rotate(-2deg);
    }
    50% {
        transform: scale(1.05) rotate(2deg);
    }
    75% {
        transform: scale(1.05) rotate(-1deg);
    }
}

.itinerary-title {
    font-size: 1.4rem;
    font-weight: 700;
    color: #00ce62;
    margin-bottom: 4px;
}

.itinerary-subtitle {
    font-size: 0.9rem;
    color: var(--text-color-tertiary);
    font-weight: 500;
}

/* Навигация по дням */
.days-navigation-container {
    margin-bottom: 32px;
    position: relative;
}

.days-navigation {
    display: flex;
    gap: 8px;
    padding: 8px;
    background: var(--background-color-tertiary);
    border-radius: 16px;
    overflow-x: auto;
    scrollbar-width: thin;
    scrollbar-color: #00ce62 transparent;
}

.days-navigation::-webkit-scrollbar {
    height: 4px;
}

.days-navigation::-webkit-scrollbar-track {
    background: transparent;
    border-radius: 2px;
}

.days-navigation::-webkit-scrollbar-thumb {
    background: #00ce62;
    border-radius: 2px;
}

.day-nav-btn {
    flex: 1;
    min-width: 140px;
    padding: 16px 20px;
    background: var(--background-color-secondary);
    border: 1px solid var(--card-border-color);
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
}



.day-nav-btn:hover {
    transform: translateY(-2px);
    background-origin: var(--organizer-card-shadow);
}

.day-nav-btn:hover::before {
    opacity: 1;
}

.day-nav-btn--active {
    background: linear-gradient(135deg, #00ce62, #00a854);
    border-color: #00ce62;
    color: white;
}

.day-nav-btn--active .day-nav-number {
    color: white;
}

.day-nav-btn--active .day-nav-title {
    color: rgba(255, 255, 255, 0.9);
}

.day-nav-btn__content {
    display: flex;
    flex-direction: column;
    gap: 4px;
    position: relative;
    z-index: 1;
}

.day-nav-number {
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--text-color-tertiary);
}

.day-nav-title {
    font-size: 0.8rem;
    color: var(--text-color-tertiary);
    font-weight: 500;
    line-height: 1.3;
}

.day-nav-indicator {
    position: absolute;
    top: -4px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 2;
}



@keyframes pulse {
    0%, 100% {
        transform: scale(1);
        opacity: 1;
    }
    50% {
        transform: scale(1.3);
        opacity: 0.7;
    }
}

/* Заголовок дня */
.day-header-card {
    background: linear-gradient(135deg, #4a7c59, #2c5530);
    border-radius: 18px;
    padding: 24px;
    margin-bottom: 24px;
    position: relative;
    overflow: hidden;
    border: 1px solid var(--card-border-color);
}

.day-header-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0,0 L100,0 L100,100 Z" fill="rgba(255,255,255,0.05)"/></svg>');
    background-size: cover;
}

.day-header-card__content {
    position: relative;
    z-index: 1;
}

.day-header-card__badge {
    display: inline-block;
    background: var(--badge-background);
    backdrop-filter: blur(10px);
    color: var(--badge-text-color);
    padding: 6px 16px;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 600;
    margin-bottom: 12px;
    border: 1px solid var(--card-border-color);
}

.day-title {
    font-size: 1.6rem;
    font-weight: 800;
    color: white;
    margin-bottom: 8px;
    line-height: 1.2;
}

.day-subtitle {
    font-size: 1rem;
    color: rgba(255, 255, 255, 0.9);
    margin-bottom: 16px;
    line-height: 1.4;
}

.day-highlights {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.day-highlight {
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(10px);
    color: white;
    padding: 8px 16px;
    border-radius: 12px;
    font-size: 0.8rem;
    font-weight: 500;
    border: 1px solid var(--card-border-color);
    transition: all 0.2s ease;
}

.day-highlight:hover {
    background: rgba(255, 255, 255, 0.25);
    transform: translateY(-1px);
}

/* Изображение дня */
.day-image-card {
    height: 300px;
    border-radius: 18px;
    overflow: hidden;
    margin-bottom: 24px;
    position: relative;
    border: 1px solid var(--card-border-color);
}



.day-image-card__img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
}

.day-image-card:hover .day-image-card__img {
    transform: scale(1.05);
}

.day-image-card__overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.3) 100%);
    z-index: 1;
}

.day-image-card__badge {
    position: absolute;
    top: 16px;
    right: 16px;
    background: var(--badge-background);
    backdrop-filter: blur(10px);
    color: var(--badge-text-color);
    padding: 8px 16px;
    border-radius: 20px;
    font-size: 0.85rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
    border: 1px solid var(--card-border-color);
    z-index: 2;
}

.day-image-card__badge-icon {
    font-size: 1rem;
}

/* Карточка расписания */
.schedule-card {
    background: var(--background-color-tertiary);
    border-radius: 18px;
    padding: 24px;
    border: 1px solid #ffffff0d;
}



.schedule-card__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--footer-border-color);
}

.schedule-card__title {
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--text-color-tertiary);
    display: flex;
    align-items: center;
    gap: 10px;
}

.schedule-card__title-icon {
    font-size: 1.3rem;
    animation: clockSpin 3s linear infinite;
}

@keyframes clockSpin {
    0%, 100% {
        transform: rotate(0deg);
    }
    50% {
        transform: rotate(10deg);
    }
}

.schedule-card__duration {
    font-size: 0.85rem;
    color: var(--text-color-tertiary);
    font-weight: 500;
}

/* Таймлайн */
.schedule-timeline {
    position: relative;
}

.timeline-item {
    display: flex;
    margin-bottom: 24px;
    position: relative;
}

.timeline-item:last-child {
    margin-bottom: 0;
}

.timeline-item__line {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-right: 20px;
    position: relative;
}

.timeline-item__dot {
    width: 16px;
    height: 16px;
    background: #00ce62;
    border-radius: 50%;
    border: 3px solid var(--background-color-tertiary);
    box-shadow: 0 0 0 2px rgba(0, 206, 98, 0.3);
    z-index: 2;
    position: relative;
}

.timeline-item__connector {
    position: absolute;
    top: 16px;
    bottom: -24px;
    width: 2px;
    background: rgba(0, 206, 98, 0.3);
    z-index: 1;
}

.timeline-item--end .timeline-item__connector {
    display: none;
}

.timeline-item__content {
    flex: 1;
    padding-bottom: 24px;
}

.timeline-item:last-child .timeline-item__content {
    padding-bottom: 0;
}

.timeline-item__time {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    color: var(--text-color-tertiary);
}

.timeline-item__time::before {
    content: '';
    width: 10px;
    height: 2px;
    background: #00ce62;
    border-radius: 1px;
}

.timeline-item__duration {
    font-size: 0.75rem;
    color: var(--text-color-tertiary);
    background: rgba(0, 206, 98, 0.1);
    padding: 2px 6px;
    border-radius: 8px;
}

.timeline-item__card {
    background: var(--background-color-secondary);
    border-radius: 14px;
    padding: 20px;
    border: 1px solid #ffffff0d;
    transition: all 0.3s ease;
}

.timeline-item__card:hover {
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
    transform: translateX(4px);
}

.timeline-item__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 12px;
}

.timeline-item__title {
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--text-color-tertiary);
    margin: 0;
    flex: 1;
}

.timeline-item__type {
    font-size: 0.7rem;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 12px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.timeline-item__type--transfer {
    background: rgba(66, 133, 244, 0.1);
    color: #4285f4;
    border: 1px solid rgba(66, 133, 244, 0.2);
}

.timeline-item__type--food {
    background: rgba(244, 180, 0, 0.1);
    color: #f4b400;
    border: 1px solid rgba(244, 180, 0, 0.2);
}

.timeline-item__type--activity {
    background: rgba(0, 206, 98, 0.1);
    color: #00ce62;
    border: 1px solid rgba(0, 206, 98, 0.2);
}

.timeline-item__type--rest {
    background: rgba(155, 81, 224, 0.1);
    color: #9b51e0;
    border: 1px solid rgba(155, 81, 224, 0.2);
}

.timeline-item__description {
    font-size: 0.9rem;
    color: var(--text-color-secondary);
    line-height: 1.5;
    margin-bottom: 16px;
}

.timeline-item__details {
    background: var(--background-color-tertiary);
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 12px;
    border: 1px solid var(--card-border-color);
}

.timeline-detail {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 0;
}

.timeline-detail:not(:last-child) {
    border-bottom: 1px solid var(--footer-border-color);
}

.timeline-detail__icon {
    width: 32px;
    height: 32px;
    background: rgba(0, 206, 98, 0.1);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
    flex-shrink: 0;
    border: 1px solid var(--card-border-color);
}

.timeline-detail__content {
    flex: 1;
}

.timeline-detail__text {
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--text-color-tertiary);
    margin-bottom: 2px;
}

.timeline-detail__subtext {
    font-size: 0.75rem;
    color: var(--text-color-tertiary);
}

.timeline-detail__price {
    font-size: 0.9rem;
    font-weight: 700;
    color: #00ce62;
    white-space: nowrap;
}

.timeline-item__notes {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 12px;
    background: rgba(255, 193, 7, 0.1);
    border-radius: 8px;
    border: 1px solid var(--card-border-color);
}

.timeline-item__notes-icon {
    font-size: 0.9rem;
    color: #ff9800;
    flex-shrink: 0;
}

.timeline-item__notes-text {
    font-size: 0.8rem;
    color: var(--text-color-secondary);
    line-height: 1.4;
}

/* Адаптивность */
@media (max-width: 1024px) {
    .day-nav-btn {
        min-width: 120px;
    }
    
    .day-image-card {
        height: 250px;
    }
}

@media (max-width: 768px) {
    .itinerary-section {
        padding: 20px;
        border-radius: 18px;
    }
    
    .itinerary-header {
        margin-bottom: 24px;
    }
    
    .itinerary-header__icon {
        font-size: 2rem;
    }
    
    .itinerary-title {
        font-size: 1.3rem;
    }
    
    .days-navigation {
        padding: 6px;
    }
    
    .day-nav-btn {
        min-width: 100px;
        padding: 12px 16px;
    }
    
    .day-header-card {
        padding: 20px;
        border-radius: 16px;
    }
    
    .day-title {
        font-size: 1.4rem;
    }
    
    .day-image-card {
        height: 200px;
        border-radius: 16px;
    }
    
    .schedule-card {
        padding: 20px;
        border-radius: 16px;
    }
    
    .schedule-card__header {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
    }
    
    .timeline-item__card {
        padding: 16px;
    }
}

@media (max-width: 480px) {
    .itinerary-section {
        padding: 16px;
        border-radius: 16px;
    }
    
    .day-nav-btn {
        min-width: 90px;
        padding: 10px 12px;
    }
    
    .day-nav-number {
        font-size: 0.8rem;
    }
    
    .day-nav-title {
        font-size: 0.75rem;
    }
    
    .day-header-card {
        padding: 16px;
        border-radius: 14px;
    }
    
    .day-title {
        font-size: 1.2rem;
    }
    
    .day-highlight {
        font-size: 0.75rem;
        padding: 6px 12px;
    }
    
    .day-image-card {
        height: 180px;
        border-radius: 14px;
    }
    
    .schedule-card {
        padding: 16px;
        border-radius: 14px;
    }
    

}

/* Поддержка reduced-motion */
@media (prefers-reduced-motion: reduce) {
    .itinerary-header__icon,
    .schedule-card__title-icon,
    .day-nav-indicator__dot {
        animation: none;
    }
    
    .day-image-card__img,
    .timeline-item__card,
    .day-nav-btn,
    .day-highlight {
        transition: none;
    }
}
</style>