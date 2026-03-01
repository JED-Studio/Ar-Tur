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
    <!-- Описание тура -->
    <section class="tour-description-section">
        <div class="description-header">
            <div class="description-header__icon">
                🚀
            </div>
            <div>
                <h2 class="description-title">О туре</h2>
                <p class="description-subtitle">Всё, что нужно знать перед поездкой</p>
            </div>
        </div>
        
        <div class="description-content">
            <div class="description-card">
                <div class="description-card__icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#00ce62" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M12 16V12M12 8H12.01" stroke="#00ce62" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
                <div class="description-card__content">
                    <h3 class="description-card__title">Подробное описание</h3>
                    <p class="description-text">{{ tour.fullDescription }}</p>
                </div>
            </div>
            
            <div class="features-section">
                <h3 class="features-title">Особенности тура</h3>
                <div class="features-grid">
                    <div class="feature-card">
                        <div class="feature-card__icon">
                            🏔️
                        </div>
                        <div class="feature-card__content">
                            <h4 class="feature-card__title">Горные пейзажи</h4>
                            <p class="feature-card__desc">Невероятные виды на горные хребты и долины</p>
                        </div>
                        <div class="feature-card__highlight"></div>
                    </div>
                    
                    <div class="feature-card">
                        <div class="feature-card__icon">
                            📸
                        </div>
                        <div class="feature-card__content">
                            <h4 class="feature-card__title">Фотосессии</h4>
                            <p class="feature-card__desc">Профессиональная фотосъемка в лучших локациях</p>
                        </div>
                        <div class="feature-card__highlight"></div>
                    </div>
                    
                    <div class="feature-card">
                        <div class="feature-card__icon">
                            🍛
                        </div>
                        <div class="feature-card__content">
                            <h4 class="feature-card__title">Национальная кухня</h4>
                            <p class="feature-card__desc">Аутентичные блюда от местных шеф-поваров</p>
                        </div>
                        <div class="feature-card__highlight"></div>
                    </div>
                    
                    <div class="feature-card">
                        <div class="feature-card__icon">
                            🏠
                        </div>
                        <div class="feature-card__content">
                            <h4 class="feature-card__title">Проживание</h4>
                            <p class="feature-card__desc">Комфортные отели и гостевые дома</p>
                        </div>
                        <div class="feature-card__highlight"></div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
/* Секция описания тура */
.tour-description-section {
    margin-bottom: 30px;
    padding: 24px;
    background: var(--background-color-secondary);
    border-radius: 20px;
    border: 1px solid var(--card-border-color);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.description-header {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    margin-bottom: 24px;
    padding-bottom: 20px;
    border-bottom: 1px solid var(--card-border-color);
}

.description-header__icon {
    font-size: 2.5rem;
    animation: rocketFloat 3s ease-in-out infinite;
    filter: drop-shadow(0 4px 8px rgba(0, 206, 98, 0.3));
}

@keyframes rocketFloat {
    0%, 100% {
        transform: translateY(0) rotate(0deg);
    }
    25% {
        transform: translateY(-5px) rotate(-5deg);
    }
    75% {
        transform: translateY(-5px) rotate(5deg);
    }
}

.description-title {
    font-size: 1.4rem;
    font-weight: 700;
    color: #00ce62;
    margin-bottom: 4px;
}

.description-subtitle {
    font-size: 0.9rem;
    color: var(--text-color-tertiary);
    font-weight: 500;
}

/* Основное описание */
.description-content {
    display: flex;
    flex-direction: column;
    gap: 24px;
}

.description-card {
    background: var(--background-color-tertiary);
    border-radius: 18px;
    padding: 24px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    display: flex;
    gap: 20px;
    transition: all 0.3s ease;
}

.description-card:hover {
     box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
    transform: translateY(-2px);
}

.description-card__icon {
    flex-shrink: 0;
    width: 48px;
    height: 48px;
    background: rgba(0, 206, 98, 0.1);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(0, 206, 98, 0.2);
}

.description-card__title {
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--text-color-tertiary);
    margin-bottom: 12px;
}

.description-text {
    font-size: 1rem;
    line-height: 1.7;
    color: var(--text-color-secondary);
    margin: 0;
}

/* Секция особенностей */
.features-section {
    margin-top: 8px;
}

.features-title {
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--text-color-tertiary);
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 8px;
}

.features-title::before {
    content: '';
    width: 6px;
    height: 24px;
    background: #00ce62;
    border-radius: 3px;
}

.features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 16px;
}

.feature-card {
    background: var(--background-color-tertiary);
    border-radius: 16px;
    padding: 20px;
    border: 1px solid var(--card-border-color);
    position: relative;
    overflow: hidden;
    transition: all 0.3s ease;
    cursor: pointer;
}

.feature-card:hover {
    transform: translateY(-4px);
    
   
}

.feature-card:hover .feature-card__highlight {
    opacity: 1;
    transform: translateX(0);
}

.feature-card__highlight {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 100%;
    background: linear-gradient(90deg, 
        rgba(0, 206, 98, 0.05) 0%,
        rgba(0, 206, 98, 0.02) 50%,
        rgba(0, 206, 98, 0) 100%);
    opacity: 0;
    transform: translateX(-20px);
    transition: all 0.5s ease;
    z-index: 0;
}

.feature-card__icon {
    font-size: 2rem;
    margin-bottom: 16px;
    position: relative;
    z-index: 1;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
    animation: iconPulse 2s ease-in-out infinite;
}



.feature-card__content {
    position: relative;
    z-index: 1;
}

.feature-card__title {
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--text-color-tertiary);
    margin-bottom: 8px;
    line-height: 1.3;
}

.feature-card__desc {
    font-size: 0.9rem;
    color: var(--text-color-tertiary);
    line-height: 1.5;
    margin: 0;
}

/* Адаптивность */
@media (max-width: 1024px) {
    .features-grid {
        grid-template-columns: repeat(2, 1fr);
    }
    
    .description-card {
        flex-direction: column;
        gap: 16px;
    }
    
    .description-card__icon {
        width: 40px;
        height: 40px;
    }
}

@media (max-width: 768px) {
    .tour-description-section {
        padding: 20px;
        border-radius: 18px;
    }
    
    .description-header {
        margin-bottom: 20px;
        padding-bottom: 16px;
    }
    
    .description-header__icon {
        font-size: 2rem;
    }
    
    .description-title {
        font-size: 1.3rem;
    }
    
    .description-card {
        padding: 20px;
        border-radius: 16px;
    }
    
    .features-grid {
        grid-template-columns: 1fr;
        gap: 12px;
    }
    
    .feature-card {
        padding: 16px;
        border-radius: 14px;
    }
    
    .feature-card__icon {
        font-size: 1.8rem;
        margin-bottom: 12px;
    }
    
    .feature-card__title {
        font-size: 1rem;
    }
    
    .feature-card__desc {
        font-size: 0.85rem;
    }
}

@media (max-width: 480px) {
    .tour-description-section {
        padding: 16px;
        border-radius: 16px;
    }
    
    .description-header {
        gap: 12px;
    }
    
   
    
    .description-card {
        padding: 16px;
        border-radius: 14px;
    }
    
    .description-card__title {
        font-size: 1.1rem;
    }
    
    .description-text {
        font-size: 0.95rem;
        line-height: 1.6;
    }
    
    .features-grid {
        gap: 10px;
    }
    
    .feature-card {
        padding: 14px;
    }
    
    .feature-card__icon {
        font-size: 1.6rem;
    }
}

/* Темные темы */
@media (prefers-color-scheme: dark) {
    .description-card {
        background: rgba(255, 255, 255, 0.05);
    }
    
    .feature-card {
        background: rgba(255, 255, 255, 0.05);
    }
}

/* Анимация появления */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.tour-description-section {
    animation: fadeInUp 0.6s ease-out;
}

.description-card {
    animation: fadeInUp 0.8s ease-out 0.1s both;
}

.feature-card:nth-child(1) { animation: fadeInUp 0.8s ease-out 0.2s both; }
.feature-card:nth-child(2) { animation: fadeInUp 0.8s ease-out 0.3s both; }
.feature-card:nth-child(3) { animation: fadeInUp 0.8s ease-out 0.4s both; }
.feature-card:nth-child(4) { animation: fadeInUp 0.8s ease-out 0.5s both; }
</style>