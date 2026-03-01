<script>
import { defineComponent } from 'vue'

export default defineComponent({
    props: {
        tour: {
            type: Object,
            required: true
        }
    },
})
</script>

<template>
    <div class="app-tours__card" @click="selectTour">
        <div class="app-tour-card__image" >
            <NuxtImg 
                 :src="tour.image" 
                 quality="80"
                 sizes="md:278px lg:374px"
                 format="webp"
                 loading="lazy"
                 itemprop="contentUrl"
                 :alt="tour.title"
            />
            <div class="app-tour-card__badge" v-if="tour.badge">
                {{ tour.badge }}
            </div>
            <div class="app-tour-card__days">
                {{ tour.days }} дня
            </div>
        </div>
        
        <div class="app-tour-card__content">
            <div class="app-tour-card__header">
                <h4 class="app-tour-card__title">{{ tour.title }}</h4>
                <p class="app-tour-card__subtitle">{{ tour.subtitle }}</p>
            </div>
            
            <p class="app-tour-card__description">{{ tour.description }}</p>
            
            <!-- Маршрут -->
            <div class="app-tour-card__route">
                <div 
                    v-for="(day, index) in tour.route.slice(0, 3)" 
                    :key="index"
                    class="route-item"
                >
                    <span class="route-day">День {{ index + 1 }}</span>
                    <span class="route-location">{{ day.replace(/^\d-й день:\s*/i, '') }}</span>
                </div>
                <div v-if="tour.route.length > 3" class="route-more">
                    + еще {{ tour.route.length - 3 }} дня
                </div>
            </div>

            <div class="app-tour-card__included">
                <span 
                    v-for="(item, index) in tour.included.slice(0, 3)" 
                    :key="index"
                    class="included-tag"
                >
                    {{ item }}
                </span>
                <span v-if="tour.included.length > 3" class="included-more">
                    +{{ tour.included.length - 3 }}
                </span>
            </div>
            
            <div class="app-tour-card__footer">
                <div class="app-tour-card__footer-price">
                    <span class="app-tour-card__price">{{ tour.price }}</span>
                    <span class="app-tour-card__duration">{{ tour.duration }}</span>
                </div>
                <NuxtLink :to="tour.to" class="app-tour-card__book-btn">Выбрать</NuxtLink>
            </div>
        </div>
    </div>
</template>

<style scoped>
.app-tours__card {
    min-width: 320px;
    background: var(--background-color-secondary);
    border-radius: 20px;
    overflow: hidden;
    cursor: pointer;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    position: relative;
    border: 1px solid var(--card-border-color);
}

.app-tours__card:hover {
    transform: translateY(-0.5rem);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 
                0 10px 10px -5px rgba(0, 0, 0, 0.04);
    border-color: var(--card-border-hover-color);
}


.app-tours__card:active {
    transform: scale(0.98);
}

.app-tour-card__image {
    height: 140px;
    position: relative;
    background: linear-gradient(135deg, #4a7c59, #2c5530);
}
.app-tour-card__image img{
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.app-tour-card__badge {
    position: absolute;
    top: 12px;
    left: 12px;
    background: var(--badge-background);
    padding: 4px 10px;
    border-radius: 12px;
    font-size: 0.7rem;
    font-weight: 600;
    color: var(--badge-text-color);
    backdrop-filter: blur(10px);
}

.app-tour-card__days {
    position: absolute;
    top: 12px;
    right: 12px;
    background: #00ce62;
    color: white;
    padding: 4px 8px;
    border-radius: 8px;
    font-size: 0.7rem;
    font-weight: 500;
    backdrop-filter: blur(10px);
}

.app-tour-card__content {
    padding: 20px;
}

.app-tour-card__header {
    margin-bottom: 12px;
}

.app-tour-card__title {
    font-size: 1.2rem;
    font-weight: 700;
    color: #00ce62;
    margin-bottom: 4px;
    line-height: 1.2;
}

.app-tour-card__subtitle {
    font-size: 0.8rem;
    color: var(--text-color-tertiary);
    line-height: 1.3;
}

.app-tour-card__description {
    font-size: 0.9rem;
    color: var(--text-color-tertiary);
    margin-bottom: 16px;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

/* Маршрут */
.app-tour-card__route {
    margin-bottom: 16px;
    background: var(--background-color-tertiary);
    border-radius: 12px;
    padding: 12px;
    border: 1px solid var(--route-border-color);
}

.route-item {
    display: flex;
    align-items: flex-start;
    margin-bottom: 8px;
    gap: 8px;
}

.route-item:last-child {
    margin-bottom: 0;
}

.route-day {
    font-size: 0.7rem;
    font-weight: 600;
    color: #00ce62;
    min-width: 50px;
    padding-top: 1px;
}

.route-location {
    font-size: 0.75rem;
    color: var(--text-color-tertiary);
    line-height: 1.3;
    flex: 1;
}

.route-more {
    font-size: 0.7rem;
    color: var(--text-color-secondary);
    text-align: center;
    padding-top: 4px;
    font-style: italic;
}

/* Включено в стоимость */
.app-tour-card__included {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 16px;
}

.included-tag {
    background: var(--included-tag-background);
    color: var(--included-tag-text-color);
    padding: 4px 8px;
    border-radius: 8px;
    font-size: 0.65rem;
    font-weight: 500;
    white-space: nowrap;
    border: 1px solid rgba(0, 206, 98, 0.2);
}

.included-more {
    background: var(--included-more-background);
    color: var(--text-color-secondary);
    padding: 4px 8px;
    border-radius: 8px;
    font-size: 0.65rem;
    font-weight: 500;
}

/* Футер карточки */
.app-tour-card__footer {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    border-top: 1px solid var(--footer-border-color);
    padding-top: 16px;
}

.app-tour-card__footer-price {
    display: flex;
    flex-direction: column;
}

.app-tour-card__price {
    font-size: 1.3rem;
    font-weight: 700;
    color: #00ce62;
    line-height: 1;
}

.app-tour-card__duration {
    font-size: 0.8rem;
    color: var(--text-color-secondary);
    margin-top: 4px;
}

.app-tour-card__book-btn {
    display: block;
    background: #00ce62;
    text-align: center;
    color: white;
    border: none;
    border-radius: 12px;
    padding: 10px 20px;
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    min-width: 100px;
    cursor: pointer;
    text-decoration: none;
}

.app-tour-card__book-btn:hover {
    background: #00b854;
    transform: translateY(-2px);
}

.app-tour-card__book-btn:active {
    background: #00a54a;
    transform: scale(0.95);
}

/* Адаптивность */
@media (max-width: 768px) {
    .app-tours__card {
        min-width: 280px;
    }

     .app-tours__card:last-child {
        margin-right: 20px;
    }
    
     .app-tours__card:first-child {
        margin-left: 20px;
    }
    
    .app-tour-card__content {
        padding: 16px;
    }
    
    .app-tour-card__title {
        font-size: 1.1rem;
    }
    
    .app-tour-card__price {
        font-size: 1.2rem;
    }
    
    .app-tour-card__book-btn {
        padding: 8px 16px;
        min-width: 80px;
    }
}

@media (max-width: 480px) {
    .app-tours__card {
        min-width: 260px;
    }
    
    .app-tour-card__image {
        height: 120px;
    }
    
    .app-tour-card__route {
        padding: 10px;
    }
    
    .route-item {
        flex-direction: column;
        gap: 2px;
    }
    
    .route-day {
        min-width: auto;
    }
}
</style>