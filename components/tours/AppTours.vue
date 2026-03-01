<template>
    <section class="app-tours__section">
        <div class="app-container">
            <div class="app-tours">
                <div class="app-tours__scroll">
                    <app-tour-cards 
                        v-for="tour in popularTours" 
                        :key="tour.id" 
                        :tour="tour"
                    />
                </div>
            </div>
        </div>
    </section>
</template>

<script>
import { defineComponent, ref } from 'vue'


export default defineComponent({
    setup() {
        // Популярные туры
        const popularTours = ref([
            {
                id: 1,
                title: 'Тур на 3 дня',
                subtitle: 'Экспресс-тур по главным достопримечательностям',
                description: 'Самый глубокий каньон в Европе, горные аулы и уникальные пейзажи',
                price: '26 000 ₽',
                duration: '3 дня',
                days: 3,
                image: '/img/card-tours/Sulac.webp',
                badge: '🔥 Хит',
                route: [
                    '1-й день: СУЛАКСКИЙ КАНЬОН',
                    '2-й день: ХУНЗАХСКИЙ РАЙОН', 
                    '3-й день: ГООР И ЯЗЫК ТРОЛЛЯ'
                ],
                included: ['Проживание', 'Питание', 'Трансфер', 'Гид'],
                to: '/tours/3-days-express-hit'
            },
            {
                id: 2,
                title: 'Тур на 4 дня',
                subtitle: 'Расширенное путешествие по Дагестану',
                description: 'Водопады, древние аулы-призраки и горные крепости',
                price: '32 000 ₽',
                duration: '4 дня',
                days: 4,
                image: '/img/card-tours/Gamsutl.jpg',
                badge: '⭐ Популярный',
                route: [
                    '1-й день: ⛰️ СУЛАКСКИЙ КАНЬОН',
                    '2-й день: ⛰️ ХУНЗАХСКИЕ ВОДОПАДЫ',
                    '3-й день: ГООР И ЯЗЫК ТРОЛЛЯ',
                    '4-й день: АУЛ-ПРИЗРАК ГАМСУТЛЬ'
                ],
                included: ['Проживание', 'Питание', 'Трансфер', 'Гид', 'Входные билеты'],
                to: '/tours/4-days-dagestan-popular'
            },
            {
                id: 3,
                title: 'Тур на 5 дней',
                subtitle: 'Полное погружение в культуру Дагестана',
                description: 'От древнейшего города России до горных вершин',
                price: '40 000 ₽',
                duration: '5 дней', 
                days: 5,
                image: '/img/card-tours/Gunib.jpeg',
                badge: '💎 Премиум',
                route: [
                    '1-й день: ⛰️ СУЛАКСКИЙ КАНЬОН',
                    '2-й день: ⛰️ ХУНЗАХСКИЕ ВОДОПАДЫ',
                    '3-й день: ГООР И ЯЗЫК ТРОЛЛЯ',
                    '4-й день: ГУНИБСКИЙ РАЙОН И АУЛ ГАМСУТЛЬ',
                    '5-й день: ДЕРБЕНТ - древний город России'
                ],
                included: ['Проживание', 'Питание', 'Трансфер', 'Гид', 'Входные билеты', 'Фотосессия'],
                to: '/tours/5-days-premium-dagestan'
            },
            {
                id: 4,
                title: 'Тур на 6 дней',
                subtitle: 'Гранд-тур по всему Дагестану',
                description: 'Полное путешествие от гор до моря через древние города',
                price: '48 000 ₽',
                duration: '6 дней',
                days: 6,
                image: '/img/card-tours/Derbent.jpg',
                badge: '👑 Люкс',
                route: [
                    '1-й день: ⛰️ СУЛАКСКИЙ КАНЬОН',
                    '2-й день: ⛰️ ХУНЗАХСКИЙ РАЙОН',
                    '3-й день: ШАМИЛЬСКИЙ РАЙОН',
                    '4-й день: ГУНИБСКИЙ РАЙОН',
                    '5-й день: ДЕРБЕНТ - древний город',
                    '6-й день: ЮЖНЫЙ ДАГЕСТАН - Табасаранский район'
                ],
                included: ['Проживание', 'Питание', 'Трансфер', 'Гид', 'Все билеты', 'Фотосессия', 'Сувениры'],
                to: '/tours/6-days-luxury-dagestan'
            },

        ]);

    

        return {
            popularTours,
        };
    },
})
</script>

<style scoped>
.app-tours__section {
    margin-bottom: 60px;
}


.app-tours__scroll {
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    display: grid;
    gap: 20px;
    padding-bottom: 20px;
    scrollbar-width: none;
    padding-top: 20px;
}

.app-tours__scroll::-webkit-scrollbar {
    display: none;
}

/* Адаптивность */
@media (max-width: 768px) {
    .app-tours__scroll {
        display: flex;
        gap: 20px;
        overflow-x: auto;
        scrollbar-width: none;
        padding-top: 20px;
        padding-bottom: 40px;
    }

    .app-container__tours {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0;
    }

    .app-tours__header {
        margin-bottom: 16px;
    }
    
    .app-tours__title {
        font-size: 1.3rem;
    }
    
    
}

@media (max-width: 480px) {
    .app-container {
        padding: 0 12px;
    }
    
    .app-tours__title {
        font-size: 1.2rem;
    }
}
</style>