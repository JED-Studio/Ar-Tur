<template>
    <!-- Дополнительные организаторы (для скролла) -->
    <div class="other-organizers">
        <h4 class="other-organizers__title">Другие гиды</h4>
        <div class="organizers-scroll">
            <div class="mini-organizer-card">
                <div class="mini-organizer-card__image">
                    <img src="/public/svg/person.svg" loading="lazy" alt="Гид 2">
                </div>
                <div class="mini-organizer-card__info">
                    <h5>Ильяс</h5>
                    <p>⭐ 4.8</p>
                </div>
            </div>
            <div class="mini-organizer-card">
                <div class="mini-organizer-card__image">
                    <img src="/public/svg/person.svg" loading="lazy" alt="Гид 3">
                </div>
                <div class="mini-organizer-card__info">
                    <h5>Умар</h5>
                    <p>⭐ 4.7</p>
                </div>
            </div>
            <div class="mini-organizer-card">
                <div class="mini-organizer-card__image">
                    <img src="/public/svg/person.svg" loading="lazy" alt="Гид 3">
                </div>
                <div class="mini-organizer-card__info">
                    <h5>Эльмурза</h5>
                    <p>⭐ 4.7</p>
                </div>
            </div>
            <div class="mini-organizer-card">
                <div class="mini-organizer-card__image">
                    <img src="/public/svg/person.svg" loading="lazy" alt="Гид 3">
                </div>
                <div class="mini-organizer-card__info">
                    <h5>Мухаммад</h5>
                    <p>⭐ 4.7</p>
                </div>
            </div>
        </div>
    </div>
</template>

<style>
.other-organizers {
    background: var(--background-color-secondary);
    border-radius: 20px;
    padding: 20px;
    box-shadow: var(--tour-card-shadow, 0 4px 20px rgba(0, 0, 0, 0.08));
    margin-bottom: 24px;
    border: 1px solid var(--card-border-color, rgba(255, 255, 255, 0.05));
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.other-organizers:hover {
    transform: translateY(-0.5rem);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 
                0 10px 10px -5px rgba(0, 0, 0, 0.04);
    border-color: var(--card-border-hover-color, rgba(255, 255, 255, 0.1));
}

.other-organizers__title {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--text-color-tertiary);
    margin-bottom: 16px;
}

.organizers-scroll {
    display: flex;
    gap: 16px;
    overflow: hidden;
    padding: 8px 0px;
    overflow-x: auto;
    scrollbar-width: none;
}



.mini-organizer-card {
    min-width: 120px;
    text-align: center;
    background: var(--background-color-tertiary);
    border-radius: 16px;
    padding: 12px;
    border: 1px solid var(--card-border-color, rgba(255, 255, 255, 0.05));
    transition: all 0.2s ease;
    cursor: pointer;
}

.mini-organizer-card:hover {
    transform: translateY(-2px);
    background: var(--card-hover-background, rgba(255, 255, 255, 0.03));
    border-color: var(--card-border-hover-color);
}

.mini-organizer-card__image {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    overflow: hidden;
    margin: 0 auto 12px;
    border: 3px solid var(--image-border-color, rgba(255, 255, 255, 0.1));
    background: var(--image-background, rgba(255, 255, 255, 0.05));
}

.mini-organizer-card__image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 0;
}

.mini-organizer-card__info h5 {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--text-color-tertiary);
    margin-bottom: 4px;
}

.mini-organizer-card__info p {
    font-size: 0.8rem;
    color: #00ce62;
    font-weight: 500;
}

/* Адаптивность */
@media (min-width: 768px) {
    .other-organizers {
        padding: 24px;
    }
    
    .other-organizers__title {
        font-size: 1.2rem;
    }
    
    .mini-organizer-card {
        min-width: 140px;
        padding: 16px;
    }
    
    .mini-organizer-card__image {
        width: 90px;
        height: 90px;
    }
    
    .mini-organizer-card__info h5 {
        font-size: 1rem;
    }
    
    .mini-organizer-card__info p {
        font-size: 0.9rem;
    }
}

@media (min-width: 1024px) {
    .organizers-scroll {
        gap: 20px;
    }
    
    .mini-organizer-card {
        min-width: 150px;
    }
}

@media (max-width: 480px) {
    .other-organizers {
        padding: 16px;
        border-radius: 16px;
    }
    
    .other-organizers__title {
        font-size: 1rem;
        margin-bottom: 12px;
    }
    
    .organizers-scroll {
        gap: 12px;
    }
    
    .mini-organizer-card {
        min-width: 100px;
        padding: 10px;
    }
    
    .mini-organizer-card__image {
        width: 70px;
        height: 70px;
        margin-bottom: 8px;
    }
}
</style>