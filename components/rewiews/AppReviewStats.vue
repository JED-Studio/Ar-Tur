<template>
    <!-- Статистика -->
     <div class="app-container">
                <div class="reviews-stats">
                    <div class="stat-card">
                        <div class="stat-icon">⭐</div>
                        <div class="stat-content">
                            <div class="stat-value">{{ stats.averageRating.toFixed(1) }}</div>
                            <div class="stat-label">Средний рейтинг</div>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon">👥</div>
                        <div class="stat-content">
                            <div class="stat-value">{{ stats.totalReviews }}</div>
                            <div class="stat-label">Всего отзывов</div>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon">💬</div>
                        <div class="stat-content">
                            <div class="stat-value">{{ stats.positivePercentage }}%</div>
                            <div class="stat-label">Положительных</div>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon">🔄</div>
                        <div class="stat-content">
                            <div class="stat-value">{{ stats.repliedPercentage }}%</div>
                            <div class="stat-label">Ответили</div>
                        </div>
                    </div>
                </div>
        </div>
</template>

<script>
import { defineComponent } from 'vue'
import { reviews } from '@/data/reviews/reviews-people'

export default defineComponent({
    props: {
        
    },

    setup() {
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

        return {
            stats
        }
    }
})
</script>


<style scoped>

/* Статистика */
.reviews-stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    margin-bottom: 40px;
}

.stat-card {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 20px;
    background: var(--background-color-secondary);
    border-radius: 16px;
    border: 1px solid var(--card-border-color);
    transition: all 0.3s ease;
}

.stat-card:hover {
    transform: translateY(-2px);
    border-color: #00ce62;
}

.stat-icon {
    font-size: 2rem;
    width: 60px;
    height: 60px;
    background: var(--background-color-tertiary);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.stat-content {
    flex: 1;
}

.stat-value {
    font-size: 1.8rem;
    font-weight: 700;
    color: var(--text-color-tertiary);
    line-height: 1;
    margin-bottom: 4px;
}

.stat-label {
    font-size: 0.9rem;
    color: var(--text-color-secondary);
}

@media (max-width: 768px) {
     .reviews-stats {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 480px) {
    .reviews-stats {
        grid-template-columns: 1fr;
    }

   

    .stat-card {
        flex-direction: column;
        text-align: center;
    }

    .stat-icon {
        width: 50px;
        height: 50px;
        font-size: 1.5rem;
    }
}
</style>