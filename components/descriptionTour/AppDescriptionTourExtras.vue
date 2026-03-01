<template>
    <!-- Дополнительные услуги -->
    <section class="extras-section">
        <h2 class="extras-title">
            <span class="extras-title-icon">💎</span>
            Дополнительные услуги
        </h2>
        <div class="extras-grid">
            <div class="extra-card">
                <div class="extra-card__header">
                    <div class="extra-card__img">
                        <img src="/public/img/gallery/IMG_6165.jpg" alt="">
                    </div>
                    <div class="extra-card__badge">
                        Популярно
                    </div>
                </div>
                <div class="extra-card__content">
                    <h3 class="extra-title">Конные прогулки</h3>
                    <p class="extra-description">Прогулка по живописным тропам с профессиональным инструктором</p>
                    <div class="extra-card__footer">
                        <span class="extra-price">1 500 ₽</span>
                    </div>
                </div>
            </div>
            
            <div class="extra-card">
                <div class="extra-card__header">
                    <div class="extra-card__img">
                        <img src="/public/img/extras/zipPlane.webp" alt="">
                    </div>
                    
                    <div class="extra-card__badge extra-card__badge--danger">
                        Экстрим
                    </div>
                </div>
                <div class="extra-card__content">
                    <h3 class="extra-title">Зиплайн и прыжки с тарзанки</h3>
                    <p class="extra-description">Адреналин на высоте с полным снаряжением и страховкой</p>
                    <div class="extra-card__footer">
                        <span class="extra-price">от 1 500 ₽</span>
                    </div>
                </div>
            </div>
            
            <div class="extra-card">
                <div class="extra-card__header">
                    <div class="extra-card__img">
                        <img src="/public/img/gallery/IMG_0202.png" alt="">
                    </div>
                </div>
                <div class="extra-card__content">
                    <h3 class="extra-title">Фотосессия в платьях</h3>
                    <p class="extra-description">Профессиональная фотосессия в исторических костюмах</p>
                    <div class="extra-card__footer">
                        <span class="extra-price">500 ₽</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
/* Секция дополнительных услуг */
.extras-section {
    margin-bottom: 30px;
    padding: 24px;
    background: var(--background-color-secondary);
    border-radius: 20px;
    border: 1px solid var(--card-border-color);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.extras-title {
    font-size: 1.4rem;
    font-weight: 700;
    color: #00ce62;
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    gap: 12px;
}

.extras-title-icon {
    font-size: 1.6rem;
    animation: sparkle 2s ease-in-out infinite;
}

@keyframes sparkle {
    0%, 100% {
        transform: scale(1);
        opacity: 1;
    }
    50% {
        transform: scale(1.1);
        opacity: 0.8;
    }
}

/* Сетка карточек услуг */
.extras-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 20px;
}

/* Карточка услуги */
.extra-card {
    background: var(--background-color-tertiary);
    border-radius: 18px;
    border: 1px solid var(--card-border-color);
    overflow: hidden;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
}

.extra-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
    border-color: rgba(0, 206, 98, 0.3);
}

.extra-card--highlight {
    border: 2px solid rgba(255, 87, 34, 0.3);
    background: linear-gradient(145deg, rgba(255, 87, 34, 0.05), rgba(255, 87, 34, 0.01));
}

.extra-card--highlight:hover {
    border-color: rgba(255, 87, 34, 0.5);
    box-shadow: 0 12px 40px rgba(255, 87, 34, 0.1);
}

.extra-card__header {
    position: relative;
    height: 200px;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
}

.extra-icon {
    font-size: 3rem;
    filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3));
    animation: float 3s ease-in-out infinite;
}

@keyframes float {
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-5px);
    }
}

.extra-card__badge {
    position: absolute;
    top: 16px;
    right: 16px;
    background: var(--badge-background);
    color: var(--badge-text-color);
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 600;
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
}

.extra-card__badge--danger {
    background: linear-gradient(135deg, #ff5722, #ff6b40);
    color: white;
}

.extra-card__badge--new {
    background: linear-gradient(135deg, #00ce62, #00a854);
    color: white;
}

.extra-card__content {
    padding: 20px;
}

.extra-title {
    font-size: 1.2rem;
    font-weight: 700;
    color: #00ce62;
    margin-bottom: 10px;
    line-height: 1.3;
}

.extra-description {
    font-size: 0.9rem;
    color: var(--text-color-tertiary);
    margin-bottom: 20px;
    line-height: 1.5;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.extra-card__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 16px;
    border-top: 1px solid var(--card-border-color);
}

.extra-price {
    font-size: 1.4rem;
    font-weight: 800;
    color: #00ce62;
    line-height: 1;
}

.extra-book-btn {
    background: #00ce62;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 12px;
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 120px;
    justify-content: center;
}

.extra-book-btn:hover {
    background: #00b854;
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 206, 98, 0.3);
}

.extra-book-btn:active {
    background: #00a54a;
    transform: scale(0.98);
}

.extra-book-btn--outline {
    background: transparent;
    color: #ff5722;
    border: 2px solid #ff5722;
}

.extra-book-btn--outline:hover {
    background: #ff5722;
    color: white;
    box-shadow: 0 6px 20px rgba(255, 87, 34, 0.3);
}

.extra-card__img{
    width: 100%;
    height: 100%;
}
.extra-card__img img{
    width: 100%;
    height: 100%;
    object-fit: cover;
}

/* Адаптивность */
@media (max-width: 1024px) {
    .extras-grid {
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 16px;
    }
    
    .extra-card__header {
        min-height: 100px;
    }
    
    .extra-icon {
        font-size: 2.5rem;
    }
}

@media (max-width: 768px) {
    .extras-section {
        padding: 20px;
        margin-bottom: 24px;
        border-radius: 18px;
    }
    
    .extras-title {
        font-size: 1.3rem;
        margin-bottom: 20px;
    }
    
    .extras-grid {
        grid-template-columns: 1fr;
        gap: 16px;
    }
    
    .extra-card__content {
        padding: 16px;
    }
    
    .extra-title {
        font-size: 1.1rem;
    }
    
    .extra-price {
        font-size: 1.3rem;
    }
    
    .extra-book-btn {
        padding: 8px 16px;
        min-width: 110px;
        font-size: 0.85rem;
    }
}

@media (max-width: 480px) {
    .extras-section {
        padding: 16px;
        border-radius: 16px;
    }
    
    .extras-title {
        font-size: 1.2rem;
        margin-bottom: 16px;
    }
    
    .extras-title-icon {
        font-size: 1.4rem;
    }
    
    .extra-card__header {
        min-height: 90px;
    }
    
    .extra-icon {
        font-size: 2rem;
    }
    
    .extra-card__badge {
        padding: 4px 10px;
        font-size: 0.7rem;
    }
    
    .extra-card__content {
        padding: 14px;
    }
    
    .extra-title {
        font-size: 1rem;
    }
    
    .extra-description {
        font-size: 0.85rem;
        margin-bottom: 16px;
    }
    
    .extra-price {
        font-size: 1.2rem;
    }
    
    .extra-book-btn {
        padding: 8px 14px;
        min-width: 100px;
        font-size: 0.8rem;
    }
}

/* Темные темы */
@media (prefers-color-scheme: dark) {
    .extra-card {
        background: rgba(255, 255, 255, 0.05);
    }
    
    .extra-card__header {
    }
}
</style>