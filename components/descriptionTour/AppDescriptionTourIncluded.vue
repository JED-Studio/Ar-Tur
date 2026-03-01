<script>
import { defineComponent } from 'vue'

export default defineComponent({
    props: {
        tour: {
            type: Object,
            required: true
        }
    }
})
</script>

<template>
    <section class="included-section">
        <h2 class="included-title">✅ Что включено в стоимость</h2>
        
        <div class="included-grid">
            <div 
                v-for="(item, index) in tour.included.slice(0, 8)" 
                :key="index"
                class="included-card"
            >
                <div class="included-card__content">
                    <div class="included-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M20 6L9 17L4 12" stroke="#00ce62" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <span class="included-text">{{ item }}</span>
                </div>
            </div>
            
            <div 
                v-if="tour.included.length > 8" 
                class="included-more-card"
                @click="$emit('showAll')"
            >
                <span class="included-more-text">+{{ tour.included.length - 8 }}</span>
                <span class="included-more-label">еще</span>
            </div>
        </div>
    </section>
</template>

<style scoped>
/* Секция "Что включено" */
.included-section {
    margin-bottom: 30px;
    padding: 24px;
    background: var(--background-color-secondary);
    border-radius: 20px;
    border: 1px solid var(--card-border-color);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.included-title {
    font-size: 1.4rem;
    font-weight: 700;
    color: #00ce62;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 10px;
}

/* Сетка карточек */
.included-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 16px;
}

/* Карточка включенного элемента */
.included-card {
    background: var(--background-color-tertiary);
    border-radius: 16px;
    padding: 18px;
    border: 1px solid var(--route-border-color);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    cursor: default;
    position: relative;
    overflow: hidden;
}

.included-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, #00ce62, #00a854);
    opacity: 0;
    transition: opacity 0.3s ease;
}

.included-card:hover {
    transform: translateY(-4px);
     box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);

}

.included-card:hover::before {
    opacity: 1;
}

.included-card__content {
    display: flex;
    align-items: flex-start;
    gap: 14px;
}

.included-icon {
    flex-shrink: 0;
    width: 32px;
    height: 32px;
    background: rgba(0, 206, 98, 0.1);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(0, 206, 98, 0.2);
    transition: all 0.3s ease;
}

.included-card:hover .included-icon {
    background: rgba(0, 206, 98, 0.15);
    transform: scale(1.1);
    box-shadow: 0 4px 12px rgba(0, 206, 98, 0.2);
}

.included-icon svg {
    transition: transform 0.3s ease;
}

.included-card:hover .included-icon svg {
    transform: scale(1.1);
}

.included-text {
    font-size: 0.95rem;
    font-weight: 500;
    color: var(--text-color-tertiary);
    line-height: 1.4;
    flex: 1;
}

/* Карточка "еще" */
.included-more-card {
    background: linear-gradient(145deg, var(--background-color-tertiary), rgba(255, 255, 255, 0.05));
    border-radius: 16px;
    padding: 18px;
    border: 2px dashed var(--card-border-color);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    min-height: 100px;
}

.included-more-card:hover {
    border-color: #00ce62;
    border-style: solid;
    background: linear-gradient(145deg, rgba(0, 206, 98, 0.05), rgba(0, 206, 98, 0.02));
    transform: translateY(-4px);
    box-shadow: 0 8px 30px rgba(0, 206, 98, 0.1);
}

.included-more-text {
    font-size: 2rem;
    font-weight: 700;
    color: #00ce62;
    line-height: 1;
    transition: transform 0.3s ease;
}

.included-more-card:hover .included-more-text {
    transform: scale(1.1);
}

.included-more-label {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--text-color-secondary);
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

/* Адаптивность */
@media (max-width: 1024px) {
    .included-grid {
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: 14px;
    }
    
    .included-card {
        padding: 16px;
    }
}

@media (max-width: 768px) {
    .included-section {
        padding: 20px;
        margin-bottom: 24px;
        border-radius: 18px;
    }
    
    .included-title {
        font-size: 1.3rem;
        margin-bottom: 18px;
    }
    
    .included-grid {
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 12px;
    }
    
    .included-card {
        padding: 14px;
        border-radius: 14px;
    }
    
    .included-card__content {
        gap: 12px;
    }
    
    .included-icon {
        width: 28px;
        height: 28px;
    }
    
    .included-text {
        font-size: 0.9rem;
    }
    
    .included-more-card {
        padding: 14px;
        border-radius: 14px;
        min-height: 90px;
    }
    
    .included-more-text {
        font-size: 1.8rem;
    }
}

@media (max-width: 480px) {
    .included-section {
        padding: 16px;
        border-radius: 16px;
    }
    
    .included-title {
        font-size: 1.2rem;
        margin-bottom: 16px;
    }
    
    .included-grid {
        grid-template-columns: 1fr;
        gap: 10px;
    }
    
    .included-card {
        padding: 12px;
        border-radius: 12px;
    }
    
    .included-card__content {
        gap: 10px;
    }
    
    .included-icon {
        width: 24px;
        height: 24px;
        border-radius: 8px;
    }
    
    .included-icon svg {
        width: 16px;
        height: 16px;
    }
    
    .included-text {
        font-size: 0.85rem;
    }
    
    .included-more-card {
        padding: 12px;
        border-radius: 12px;
        min-height: 80px;
    }
    
    .included-more-text {
        font-size: 1.6rem;
    }
}

/* Анимации */
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.included-card {
    animation: fadeIn 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

.included-card:nth-child(1) { animation-delay: 0.1s; }
.included-card:nth-child(2) { animation-delay: 0.2s; }
.included-card:nth-child(3) { animation-delay: 0.3s; }
.included-card:nth-child(4) { animation-delay: 0.4s; }
.included-card:nth-child(5) { animation-delay: 0.5s; }
.included-card:nth-child(6) { animation-delay: 0.6s; }
.included-card:nth-child(7) { animation-delay: 0.7s; }
.included-card:nth-child(8) { animation-delay: 0.8s; }
.included-more-card { animation-delay: 0.9s; }
</style>