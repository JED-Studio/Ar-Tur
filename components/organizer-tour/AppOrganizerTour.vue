<template>
    <div class="app-organizer-tour__section">
        <div class="app-container">
            <div class="app-organizer-tour">
                
                <div class="app-organizer-tour__content">
                    <div class="app-organizer-tour__card">
                        <div class="app-organizer-tour__card-image">
                            

                            <NuxtImg 
                                src="/img/IMG_0526.jpg"
                                width="400"
                                height="400"
                                quality="80"
                                format="webp"
                                loading="lazy"
                                itemprop="contentUrl"
                                alt="Организатор туров"
                           />
                          
                            <div class="app-organizer-tour__card-badge">⭐ 4.9</div>
                        </div>
                        
                        <div class="app-organizer-tour__card-info">
                            <h4 class="app-organizer-tour__card-name">Артур Кафаров</h4>
                            <p class="app-organizer-tour__card-role">Профессиональный гид</p>
                            
                            <div class="app-organizer-tour__stats">
                                <div class="app-organizer-tour__stat">
                                    <span class="app-organizer-tour__stat-value">5+</span>
                                    <span class="app-organizer-tour__stat-label">лет опыта</span>
                                </div>
                                <div class="app-organizer-tour__stat">
                                    <span class="app-organizer-tour__stat-value">200+</span>
                                    <span class="app-organizer-tour__stat-label">туров</span>
                                </div>
                                <div class="app-organizer-tour__stat">
                                    <span class="app-organizer-tour__stat-value">98%</span>
                                    <span class="app-organizer-tour__stat-label">рекомендуют</span>
                                </div>
                            </div>
                            
                            <p class="app-organizer-tour__card-description">
                               Здравствуйте, друзья! ✋ Меня зовут Артур и я являюсь организатором туров по невероятному солнечному ☀ Дагестану 😍
Более 7 лет я показываю вам во всех красках наш чудесный край 🏔 
Имею большое количество исключительно положительных отзывов о моих турах 👌🏻
Я всегда знаю😎, куда и во сколько можно приехать, чтобы не стоять в толпах туристов и не быть в большой очереди 👍
Коренной житель и знаю каждый живописный 🫣 уголок Республики! Имею глубокие знания истории своего края, культуры и с радостью 😉 с вами поделюсь 🤝 
Познакомлю вас с очень колоритной, вкусной 😋 национальной кухней 
В своих турах я всегда опираюсь на ваши предпочтения, чтобы Вам было максимально комфортно. ☝
Организую для вас незабываемое 😍путешествие, которое останется с вами на всю жизнь 
                            </p> 
                        </div>
                    </div>
                    <AppOrganizerTourCard />
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.app-organizer-tour__section {
    margin-bottom: 100px;
}

/* Основная карточка организатора */
.app-organizer-tour__card {
    background: var(--background-color-secondary);
    border-radius: 20px;
    overflow: hidden;
    margin-bottom: 24px;
    border: 1px solid var(--card-border-color, rgba(0, 0, 0, 0.05));
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.app-organizer-tour__card:hover {
    transform: translateY(-0.5rem);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 
                0 10px 10px -5px rgba(0, 0, 0, 0.04);
    border-color: var(--card-border-hover-color);
}

.app-organizer-tour__card-image {
    position: relative;
    height: 280px;
    overflow: hidden;
}

.app-organizer-tour__card-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 0;
}

.app-organizer-tour__card-badge {
    position: absolute;
    top: 16px;
    right: 16px;
    background: var(--badge-background, rgba(255, 255, 255, 0.95));
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--badge-text-color, #333);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
}

.app-organizer-tour__card-info {
    padding: 20px;
}

.app-organizer-tour__card-name {
    font-size: 1.3rem;
    font-weight: 700;
    color: var(--text-color-tertiary);
    margin-bottom: 4px;
}

.app-organizer-tour__card-role {
    color: var(--text-color-secondary);
    margin-bottom: 16px;
    font-size: 0.9rem;
}

/* Статистика */
.app-organizer-tour__stats {
    display: flex;
    justify-content: space-between;
    background: var(--background-color-tertiary);
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 16px;
    border: 1px solid var(--card-border-color, rgba(0, 0, 0, 0.05));
}

.app-organizer-tour__stat {
    text-align: center;
    flex: 1;
}

.app-organizer-tour__stat-value {
    display: block;
    font-size: 1.1rem;
    font-weight: 700;
    color: #00ce62;
}

.app-organizer-tour__stat-label {
    display: block;
    font-size: 0.7rem;
    color: var(--text-color-secondary);
    margin-top: 4px;
}

.app-organizer-tour__card-description {
    color: var(--text-color-tertiary);
    line-height: 1.5;
    margin-bottom: 20px;
    font-size: 0.9rem;
}

/* Кнопки действий (оставлены на случай добавления в будущем) */
.app-organizer-tour__actions {
    display: flex;
    gap: 12px;
}

.app-organizer-tour__action-btn {
    flex: 1;
    padding: 12px 16px;
    border: none;
    border-radius: 12px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    font-size: 0.9rem;
}

.app-organizer-tour__action-btn:active {
    transform: scale(0.95);
}

.app-organizer-tour__action-btn--primary {
    background: #00ce62;
    color: white;
}

.app-organizer-tour__action-btn--primary:active {
    background: #00b854;
}

.app-organizer-tour__action-btn--secondary {
    background: var(--background-color-tertiary);
    color: var(--text-color-primary);
    border: 1px solid var(--card-border-color);
}

.app-organizer-tour__action-btn--secondary:active {
    background: var(--background-color-secondary);
}

/* Адаптивность */
@media (min-width: 768px) {
    .app-organizer-tour__content {
        display: grid;
        gap: 24px;
        align-items: start;
    }
    
    .app-organizer-tour__card {
        margin-bottom: 0;
    }
    
    .app-organizer-tour__card-image {
        height: 320px;
    }
    
    .app-organizer-tour__actions {
        gap: 16px;
    }
    
    .app-organizer-tour__action-btn {
        padding: 14px 20px;
        font-size: 1rem;
    }
}

@media (min-width: 1024px) {
    .app-organizer-tour__card {
        display: flex;
        height: 400px;
    }
    
    .app-organizer-tour__card-image {
        width: 40%;
        height: auto;
    }
    
    .app-organizer-tour__card-info {
        width: 60%;
        padding: 32px;
    }
    
    .app-organizer-tour__card-name {
        font-size: 1.5rem;
    }
}

@media (max-width: 480px) {
    .app-organizer-tour__card-image {
        height: 240px;
    }
    
    .app-organizer-tour__stats {
        padding: 12px;
    }
    
    .app-organizer-tour__stat-value {
        font-size: 1rem;
    }
    
    .app-organizer-tour__actions {
        flex-direction: column;
    }
}
</style>