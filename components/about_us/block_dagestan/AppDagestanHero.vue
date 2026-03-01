<template>
    <div class="app-dagestan-hero">
        <div class="app-dagestan-hero__image">

            <NuxtImg 
                 src="/img/DagestanHeader.jpg" 
                 width="1166"
                 height="400"
                 quality="60"
                 format="webp"
                 itemprop="contentUrl"
                 alt="Дагестан - Страна гор" 
                />
            <div class="app-dagestan-hero__overlay">
                <h1 class="app-dagestan-hero__title">Дагестан</h1>
                <p class="app-dagestan-hero__subtitle">Древняя земля с уникальной культурой и гостеприимным народом</p>
            </div>
        </div>
        
        <div class="app-dagestan-hero__content">
            <div class="app-dagestan-hero__text">
                <h2 class="app-dagestan-hero__heading">Солнечный край у Каспийского моря 🌊</h2>
                <p class="app-dagestan-hero__description">
                    <strong>Дагестан</strong> — одна из самых уникальных республик России, расположенная на северо-востоке Кавказа. 
                    Название переводится как "Страна гор" — и это действительно так! Более 2/3 территории занимают величественные 
                    горные хребты, глубокие ущелья и живописные долины.
                </p>
                
                <div class="app-dagestan-hero__stats">
                    <div class="app-dagestan-hero__stat">
                        <span class="app-dagestan-hero__stat-number">50 300</span>
                        <span class="app-dagestan-hero__stat-label">км² площадь</span>
                    </div>
                    <div class="app-dagestan-hero__stat">
                        <span class="app-dagestan-hero__stat-number">1920</span>
                        <span class="app-dagestan-hero__stat-label">метров глубина каньона</span>
                    </div>
                    <div class="app-dagestan-hero__stat">
                        <span class="app-dagestan-hero__stat-number">30+</span>
                        <span class="app-dagestan-hero__stat-label">народов и этносов</span>
                    </div>
                    <div class="app-dagestan-hero__stat">
                        <span class="app-dagestan-hero__stat-number">6000+</span>
                        <span class="app-dagestan-hero__stat-label">лет истории</span>
                    </div>
                </div>
                
                <div class="app-dagestan-hero__features">
                    <div class="app-dagestan-hero__feature">
                        <span class="app-dagestan-hero__feature-icon">🏔️</span>
                        <div class="app-dagestan-hero__feature-text">
                            <strong>Горный край</strong>
                            <span>Высочайшие вершины Кавказа</span>
                        </div>
                    </div>
                    <div class="app-dagestan-hero__feature">
                        <span class="app-dagestan-hero__feature-icon">🏛️</span>
                        <div class="app-dagestan-hero__feature-text">
                            <strong>Древняя история</strong>
                            <span>Один из древнейших регионов России</span>
                        </div>
                    </div>
                    <div class="app-dagestan-hero__feature">
                        <span class="app-dagestan-hero__feature-icon">👨‍👩‍👧‍👦</span>
                        <div class="app-dagestan-hero__feature-text">
                            <strong>Многонациональный</strong>
                            <span>Богатейшее культурное наследие</span>
                        </div>
                    </div>
                    <div class="app-dagestan-hero__feature">
                        <span class="app-dagestan-hero__feature-icon">🌞</span>
                        <div class="app-dagestan-hero__feature-text">
                            <strong>Солнечный климат</strong>
                            <span>Более 300 солнечных дней в году</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="app-dagestan-hero__quote">
                <div class="app-dagestan-hero__quote-content">
                    "Дагестан — это не просто географическое название, 
                    это состояние души, где горы касаются неба, 
                    а гостеприимство жителей согревает сердца."
                </div>
                <div class="app-dagestan-hero__quote-author">— Расул Гамзатов</div>
            </div>
        </div>
    </div>
</template>

<style scoped>
/* Базовые стили для мобильных устройств (первый подход mobile-first) */
.app-dagestan-hero {
    background: var(--background-color-secondary);
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid var(--card-border-color);
    margin-bottom: 20px;
}

.app-dagestan-hero__image {
    position: relative;
    height: 250px;
    overflow: hidden;
}

.app-dagestan-hero__image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.app-dagestan-hero__overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.3));
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 15px;
    color: white;
}

.app-dagestan-hero__title {
    font-size: 2rem;
    font-weight: 800;
    margin-bottom: 10px;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
    line-height: 1.2;
}

.app-dagestan-hero__subtitle {
    font-size: 0.9rem;
    max-width: 100%;
    opacity: 0.9;
    line-height: 1.4;
    padding: 0 10px;
}

.app-dagestan-hero__content {
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 25px;
}

.app-dagestan-hero__heading {
    font-size: 1.3rem;
    color: #00ce62;
    margin-bottom: 15px;
    font-weight: 700;
    line-height: 1.3;
}

.app-dagestan-hero__description {
    color: var(--text-color-secondary);
    line-height: 1.6;
    font-size: 0.95rem;
    margin-bottom: 20px;
}

.app-dagestan-hero__stats {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
    margin: 20px 0;
    padding: 15px;
    background: var(--background-color-tertiary);
    border-radius: 12px;
    border: 1px solid var(--card-border-color);
}

.app-dagestan-hero__stat {
    text-align: center;
    padding: 10px;
}

.app-dagestan-hero__stat-number {
    display: block;
    font-size: 1.5rem;
    font-weight: 800;
    color: #00ce62;
    margin-bottom: 5px;
    line-height: 1;
}

.app-dagestan-hero__stat-label {
    display: block;
    font-size: 0.75rem;
    color: var(--text-color-tertiary);
    line-height: 1.3;
}

.app-dagestan-hero__features {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
    margin-top: 20px;
}

.app-dagestan-hero__feature {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    background: var(--background-color-tertiary);
    border-radius: 10px;
    border: 1px solid var(--card-border-color);
    transition: all 0.3s ease;
}

.app-dagestan-hero__feature:hover {
    transform: translateY(-2px);
    border-color: var(--card-border-hover-color);
}

.app-dagestan-hero__feature-icon {
    font-size: 1.5rem;
    flex-shrink: 0;
}

.app-dagestan-hero__feature-text {
    display: flex;
    flex-direction: column;
}

.app-dagestan-hero__feature-text strong {
    color: var(--dropdown-title-color);
    font-size: 0.9rem;
    margin-bottom: 2px;
    font-weight: 600;
}

.app-dagestan-hero__feature-text span {
    color: var(--text-color-tertiary);
    font-size: 0.8rem;
    line-height: 1.3;
}

.app-dagestan-hero__quote {
    background: linear-gradient(135deg, #00ce62 0%, #00a854 100%);
    border-radius: 16px;
    padding: 20px;
    color: white;
    display: flex;
    flex-direction: column;
    justify-content: center;
    order: -1; /* Перемещаем цитату выше на мобильных */
}

.app-dagestan-hero__quote-content {
    font-size: 1rem;
    font-style: italic;
    line-height: 1.4;
    margin-bottom: 15px;
    position: relative;
    padding-left: 15px;
}

.app-dagestan-hero__quote-content::before {
    content: '"';
    position: absolute;
    left: 0;
    top: -5px;
    font-size: 2rem;
    opacity: 0.5;
}

.app-dagestan-hero__quote-author {
    font-size: 0.9rem;
    opacity: 0.9;
    text-align: right;
}

/* Планшеты (от 768px) */
@media (min-width: 768px) {
    .app-dagestan-hero {
        border-radius: 20px;
        margin-bottom: 30px;
    }
    
    .app-dagestan-hero__image {
        height: 350px;
    }
    
    .app-dagestan-hero__title {
        font-size: 2.5rem;
    }
    
    .app-dagestan-hero__subtitle {
        font-size: 1.1rem;
    }
    
    .app-dagestan-hero__content {
        padding: 30px;
        gap: 30px;
    }
    
    .app-dagestan-hero__heading {
        font-size: 1.6rem;
    }
    
    .app-dagestan-hero__stats {
        grid-template-columns: repeat(4, 1fr);
        gap: 20px;
        padding: 20px;
    }
    
    .app-dagestan-hero__stat-number {
        font-size: 1.8rem;
    }
    
    .app-dagestan-hero__stat-label {
        font-size: 0.8rem;
    }
    
    .app-dagestan-hero__features {
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
    }
    
    .app-dagestan-hero__quote {
        order: 0; /* Возвращаем нормальный порядок */
    }
}

/* Десктопы (от 1024px) */
@media (min-width: 1024px) {
    .app-dagestan-hero {
        border-radius: 24px;
        margin-bottom: 40px;
    }
    
    .app-dagestan-hero__image {
        height: 400px;
    }
    
    .app-dagestan-hero__title {
        font-size: 3rem;
    }
    
    .app-dagestan-hero__subtitle {
        font-size: 1.3rem;
    }
    
    .app-dagestan-hero__content {
        padding: 40px;
        grid-template-columns: 2fr 1fr;
        display: grid;
        gap: 40px;
    }
    
    .app-dagestan-hero__heading {
        font-size: 1.8rem;
    }
    
    .app-dagestan-hero__description {
        font-size: 1.05rem;
    }
    
    .app-dagestan-hero__stats {
        margin: 30px 0;
    }
    
    .app-dagestan-hero__stat-number {
        font-size: 2rem;
    }
    
    .app-dagestan-hero__stat-label {
        font-size: 0.85rem;
    }
    
    .app-dagestan-hero__feature {
        padding: 15px;
    }
    
    .app-dagestan-hero__feature-icon {
        font-size: 2rem;
    }
    
    .app-dagestan-hero__quote {
        padding: 30px;
    }
    
    .app-dagestan-hero__quote-content {
        font-size: 1.3rem;
    }
}

/* Большие экраны (от 1440px) */
@media (min-width: 1440px) {
    .app-dagestan-hero__image {
        height: 450px;
    }
    
    .app-dagestan-hero__content {
        padding: 50px;
        gap: 50px;
    }
}

/* Мелкие мобильные устройства (до 375px) */
@media (max-width: 375px) {
    .app-dagestan-hero__title {
        font-size: 1.8rem;
    }
    
    .app-dagestan-hero__subtitle {
        font-size: 0.85rem;
    }
    
    .app-dagestan-hero__stats {
        gap: 10px;
        padding: 12px;
    }
    
    .app-dagestan-hero__stat-number {
        font-size: 1.3rem;
    }
    
    .app-dagestan-hero__stat-label {
        font-size: 0.7rem;
    }
    
    .app-dagestan-hero__feature {
        padding: 10px;
        gap: 10px;
    }
    
    .app-dagestan-hero__feature-icon {
        font-size: 1.3rem;
    }
}

/* Горизонтальная ориентация мобильных */
@media (max-width: 768px) and (orientation: landscape) {
    .app-dagestan-hero__image {
        height: 300px;
    }
    
    .app-dagestan-hero__stats {
        grid-template-columns: repeat(4, 1fr);
    }
    
    .app-dagestan-hero__features {
        grid-template-columns: repeat(2, 1fr);
    }
}
</style>