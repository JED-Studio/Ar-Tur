<template>
    <section class="tourist-guides-section">
        <div class="app-container">
        <!-- Основные категории -->
        <div class="guides-categories">
            <button 
                v-for="category in categories" 
                :key="category.id"
                class="category-btn"
                :class="{ 'category-btn--active': activeCategory === category.id }"
                @click="setActiveCategory(category.id)"
            >
                <span class="category-btn__icon">{{ category.icon }}</span>
                <span class="category-btn__text">{{ category.title }}</span>
            </button>
        </div>

        <!-- Содержимое категории -->
        <div class="guides-content">
            <!-- Когда ехать -->
            <div v-show="activeCategory === 'when'" class="category-content">
                <div class="season-grid">
                    <div 
                        v-for="season in seasons" 
                        :key="season.id"
                        class="season-card"
                        :class="`season-card--${season.id}`"
                    >
                        <div class="season-card__header">
                            <span class="season-card__icon">{{ season.icon }}</span>
                            <h3 class="season-card__title">{{ season.title }}</h3>
                        </div>
                        <div class="season-card__months">
                            <span 
                                v-for="month in season.months" 
                                :key="month"
                                class="season-month"
                                :class="{ 'season-month--current': isCurrentMonth(month) }"
                            >
                                {{ month }}
                            </span>
                        </div>
                        <p class="season-card__description">{{ season.description }}</p>
                        <ul class="season-card__tips">
                            <li 
                                v-for="(tip, index) in season.tips" 
                                :key="index"
                                class="season-tip"
                            >
                                {{ tip }}
                            </li>
                        </ul>
                        <div class="season-card__rating">
                            <span class="season-rating__label">Рейтинг для поездки:</span>
                            <div class="season-rating__stars">
                                <span 
                                    v-for="n in 5" 
                                    :key="n"
                                    class="season-rating__star"
                                    :class="{ 'season-rating__star--active': n <= season.rating }"
                                >
                                    ★
                                </span>
                            </div>
                            <span class="season-rating__text">{{ season.ratingText }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Что взять с собой -->
            <div v-show="activeCategory === 'packing'" class="category-content">
                <div class="packing-grid">
                    <div class="packing-category">
                        <h3 class="packing-category__title">
                            <span class="packing-category__icon">👕</span>
                            Одежда
                        </h3>
                        <ul class="packing-list">
                            <li 
                                v-for="item in packingLists.clothing" 
                                :key="item.id"
                                class="packing-item"
                                :class="`packing-item--${item.importance}`"
                            >
                                <span class="packing-item__check">✓</span>
                                <span class="packing-item__text">{{ item.text }}</span>
                                <span class="packing-item__note">{{ item.note }}</span>
                            </li>
                        </ul>
                    </div>
                    
                    <div class="packing-category">
                        <h3 class="packing-category__title">
                            <span class="packing-category__icon">🧳</span>
                            Снаряжение
                        </h3>
                        <ul class="packing-list">
                            <li 
                                v-for="item in packingLists.equipment" 
                                :key="item.id"
                                class="packing-item"
                                :class="`packing-item--${item.importance}`"
                            >
                                <span class="packing-item__check">✓</span>
                                <span class="packing-item__text">{{ item.text }}</span>
                                <span class="packing-item__note">{{ item.note }}</span>
                            </li>
                        </ul>
                    </div>
                    
                    <div class="packing-category">
                        <h3 class="packing-category__title">
                            <span class="packing-category__icon">💊</span>
                            Аптечка и гигиена
                        </h3>
                        <ul class="packing-list">
                            <li 
                                v-for="item in packingLists.medical" 
                                :key="item.id"
                                class="packing-item"
                                :class="`packing-item--${item.importance}`"
                            >
                                <span class="packing-item__check">✓</span>
                                <span class="packing-item__text">{{ item.text }}</span>
                                <span class="packing-item__note">{{ item.note }}</span>
                            </li>
                        </ul>
                    </div>
                    
                    <div class="packing-category">
                        <h3 class="packing-category__title">
                            <span class="packing-category__icon">📱</span>
                            Электроника
                        </h3>
                        <ul class="packing-list">
                            <li 
                                v-for="item in packingLists.electronics" 
                                :key="item.id"
                                class="packing-item"
                                :class="`packing-item--${item.importance}`"
                            >
                                <span class="packing-item__check">✓</span>
                                <span class="packing-item__text">{{ item.text }}</span>
                                <span class="packing-item__note">{{ item.note }}</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- Транспорт -->
            <div v-show="activeCategory === 'transport'" class="category-content">
                <div class="transport-grid">
                    <div class="transport-card">
                        <div class="transport-card__header">
                            <span class="transport-card__icon">✈️</span>
                            <h3 class="transport-card__title">Авиаперелет</h3>
                        </div>
                        <div class="transport-card__content">
                            <p class="transport-card__description">
                                <strong>Аэропорт Уйташ (Махачкала)</strong> — главные воздушные ворота Дагестана.
                            </p>
                            <ul class="transport-card__tips">
                                <li>Прямые рейсы из Москвы, Санкт-Петербурга, Минеральных Вод</li>
                                <li>Авиакомпании: Nordwind, Red Wings, ЮВТ-Аэро</li>
                                <li>Время полета из Москвы: ~2.5 часа</li>
                                <li>Билеты лучше покупать за 1-2 месяца</li>
                            </ul>
                            <div class="transport-card__price">
                                <span>Примерная стоимость:</span>
                                <strong>8 000 - 15 000 руб.</strong>
                            </div>
                        </div>
                    </div>
                    
                    <div class="transport-card">
                        <div class="transport-card__header">
                            <span class="transport-card__icon">🚆</span>
                            <h3 class="transport-card__title">Железная дорога</h3>
                        </div>
                        <div class="transport-card__content">
                            <p class="transport-card__description">
                                Поезда из Москвы и других городов России.
                            </p>
                            <ul class="transport-card__tips">
                                <li>Маршрут: Москва → Махачкала</li>
                                <li>Время в пути: 36-40 часов</li>
                                <li>Комфортабельные купе и СВ</li>
                                <li>Прекрасные виды Кавказа</li>
                            </ul>
                            <div class="transport-card__price">
                                <span>Примерная стоимость:</span>
                                <strong>4 000 - 8 000 руб.</strong>
                            </div>
                        </div>
                    </div>
                    
                    <div class="transport-card">
                        <div class="transport-card__header">
                            <span class="transport-card__icon">🚗</span>
                            <h3 class="transport-card__title">Автомобиль</h3>
                        </div>
                        <div class="transport-card__content">
                            <p class="transport-card__description">
                                Путешествие на авто по федеральной трассе М29.
                            </p>
                            <ul class="transport-card__tips">
                                <li>Из Москвы: ~1800 км, 24-28 часов</li>
                                <li>Маршрут через Ростов-на-Дону, Ставрополь</li>
                                <li>Хорошие дороги, АЗС через каждые 50-100 км</li>
                                <li>Рекомендуем полноприводный автомобиль</li>
                            </ul>
                            <div class="transport-card__price">
                                <span>Примерная стоимость (бензин):</span>
                                <strong>10 000 - 15 000 руб.</strong>
                            </div>
                        </div>
                    </div>
                    
                    <div class="transport-card">
                        <div class="transport-card__header">
                            <span class="transport-card__icon">🚐</span>
                            <h3 class="transport-card__title">Местный транспорт</h3>
                        </div>
                        <div class="transport-card__content">
                            <p class="transport-card__description">
                                Передвижение по Дагестану.
                            </p>
                            <ul class="transport-card__tips">
                                <li><strong>Такси</strong>: Яндекс.Такси, местные таксисты</li>
                                <li><strong>Маршрутки</strong>: между городами и аулами</li>
                                <li><strong>Аренда авто</strong>: от 2000 руб./сутки</li>
                                <li><strong>Экскурсионный транспорт</strong>: включен в туры</li>
                            </ul>
                            <div class="transport-card__price">
                                <span>Такси по городу:</span>
                                <strong>150 - 300 руб.</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Безопасность -->
            <div v-show="activeCategory === 'safety'" class="category-content">
                <div class="safety-grid">
                    <div class="safety-card safety-card--important">
                        <div class="safety-card__header">
                            <span class="safety-card__icon">⚠️</span>
                            <h3 class="safety-card__title">Важные правила</h3>
                        </div>
                        <ul class="safety-card__list">
                            <li>Уважайте местные обычаи и религиозные чувства</li>
                            <li>В мечетях и святых местах: женщины — платок, мужчины — длинные брюки</li>
                            <li>Не фотографируйте местных жителей без разрешения</li>
                            <li>В горах не отклоняйтесь от маршрутов</li>
                            <li>Соблюдайте правила дорожного движения</li>
                        </ul>
                    </div>
                    
                    <div class="safety-card safety-card--emergency">
                        <div class="safety-card__header">
                            <span class="safety-card__icon">🚨</span>
                            <h3 class="safety-card__title">Экстренные контакты</h3>
                        </div>
                        <ul class="safety-card__contacts">
                            <li><strong>Единый номер экстренных служб:</strong> 112</li>
                            <li><strong>Полиция:</strong> 102</li>
                            <li><strong>Скорая помощь:</strong> 103</li>
                            <li><strong>Пожарная служба:</strong> 101</li>
                            <li><strong>Горноспасательная служба:</strong> 8 (872) 678-22-33</li>
                            <li><strong>Ваш гид:</strong> +7 (928) 519-17-71</li>
                        </ul>
                    </div>
                    
                    <div class="safety-card safety-card--health">
                        <div class="safety-card__header">
                            <span class="safety-card__icon">🏥</span>
                            <h3 class="safety-card__title">Медицинская помощь</h3>
                        </div>
                        <ul class="safety-card__list">
                            <li>Иметь при себе медицинскую страховку</li>
                            <li>В горах: акклиматизация, много воды</li>
                            <li>Солнцезащитный крем SPF 50+ (высокогорье)</li>
                            <li>Внимание к желудку: не пить воду из родников</li>
                            <li>Аптечка: от солнца, от укачивания, от расстройства желудка</li>
                        </ul>
                    </div>
                    
                    <div class="safety-card safety-card--climate">
                        <div class="safety-card__header">
                            <span class="safety-card__icon">🌡️</span>
                            <h3 class="safety-card__title">Климатические особенности</h3>
                        </div>
                        <ul class="safety-card__list">
                            <li>Горы: быстрая смена погоды, теплая одежда</li>
                            <li>Побережье: высокая влажность, ветер</li>
                            <li>Летом: +25°C - +35°C, солнце активно</li>
                            <li>Зимой в горах: до -15°C, возможны снегопады</li>
                            <li>Акклиматизация: 1-2 дня, не перегружаться</li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- Бюджет -->
            <div v-show="activeCategory === 'budget'" class="category-content">
                <div class="budget-grid">
                    <div class="budget-category">
                        <h3 class="budget-category__title">Эконом</h3>
                        <div class="budget-category__price">25 000 - 40 000 руб.</div>
                        <ul class="budget-category__list">
                            <li>Хостелы или гостевые дома</li>
                            <li>Питание в местных кафе</li>
                            <li>Общественный транспорт</li>
                            <li>Самостоятельные прогулки</li>
                            <li>Небольшие сувениры</li>
                        </ul>
                        <div class="budget-category__duration">на 7 дней</div>
                    </div>
                    
                    <div class="budget-category budget-category--standard">
                        <h3 class="budget-category__title">Стандарт</h3>
                        <div class="budget-category__price">40 000 - 70 000 руб.</div>
                        <ul class="budget-category__list">
                            <li>Отели 3-4* или гостевые дома с удобствами</li>
                            <li>Питание в ресторанах местной кухни</li>
                            <li>Такси и аренда авто на несколько дней</li>
                            <li>Экскурсии с гидом</li>
                            <li>Сувениры, национальные изделия</li>
                        </ul>
                        <div class="budget-category__duration">на 7 дней</div>
                    </div>
                    
                    <div class="budget-category budget-category--premium">
                        <h3 class="budget-category__title">Премиум</h3>
                        <div class="budget-category__price">70 000 - 120 000 руб.</div>
                        <ul class="budget-category__list">
                            <li>Отели 4-5* или boutique hotels</li>
                            <li>Питание в лучших ресторанах</li>
                            <li>Индивидуальный транспорт с водителем</li>
                            <li>Эксклюзивные экскурсии</li>
                            <li>Ювелирные изделия, ковры</li>
                            <li>SPA, дополнительные услуги</li>
                        </ul>
                        <div class="budget-category__duration">на 7 дней</div>
                    </div>
                </div>
                
                <div class="budget-tips">
                    <h3 class="budget-tips__title">Советы по экономии</h3>
                    <div class="budget-tips__grid">
                        <div class="budget-tip">
                            <span class="budget-tip__icon">📅</span>
                            <div class="budget-tip__content">
                                <h4>Бронируйте заранее</h4>
                                <p>Авиабилеты и отели дешевле за 2-3 месяца</p>
                            </div>
                        </div>
                        <div class="budget-tip">
                            <span class="budget-tip__icon">👥</span>
                            <div class="budget-tip__content">
                                <h4>Путешествуйте в группе</h4>
                                <p>Стоимость транспорта и жилья делится на всех</p>
                            </div>
                        </div>
                        <div class="budget-tip">
                            <span class="budget-tip__icon">🍲</span>
                            <div class="budget-tip__content">
                                <h4>Питайтесь как местные</h4>
                                <p>Кафе для местных дешевле туристических ресторанов</p>
                            </div>
                        </div>
                        <div class="budget-tip">
                            <span class="budget-tip__icon">🚐</span>
                            <div class="budget-tip__content">
                                <h4>Используйте маршрутки</h4>
                                <p>В 3-4 раза дешевле такси между городами</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Культура -->
            <div v-show="activeCategory === 'culture'" class="category-content">
                <div class="culture-grid">
                    <div class="culture-card">
                        <div class="culture-card__header">
                            <span class="culture-card__icon">🕌</span>
                            <h3 class="culture-card__title">Религиозные традиции</h3>
                        </div>
                        <div class="culture-card__content">
                            <p>Дагестан — мусульманская республика с многовековыми традициями.</p>
                            <ul class="culture-card__rules">
                                <li>При входе в мечеть снимайте обувь</li>
                                <li>Женщинам желательно покрывать голову</li>
                                <li>Во время Рамадана уважайте постящихся</li>
                                <li>Не указывайте на людей пальцем</li>
                                <li>Принимайте угощение — это знак уважения</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="culture-card">
                        <div class="culture-card__header">
                            <span class="culture-card__icon">🍽️</span>
                            <h3 class="culture-card__title">Застольный этикет</h3>
                        </div>
                        <div class="culture-card__content">
                            <p>Гостеприимство — священная традиция Дагестана.</p>
                            <ul class="culture-card__rules">
                                <li>Хозяин дома — "тамада", слушайте его тосты</li>
                                <li>Не отказывайтесь от угощений — можно попробовать немного</li>
                                <li>Ешьте правой рукой (левая считается нечистой)</li>
                                <li>Не вставайте из-за стола раньше старших</li>
                                <li>Поблагодарите хозяев: "Баркала!" (спасибо)</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="culture-card">
                        <div class="culture-card__header">
                            <span class="culture-card__icon">💃</span>
                            <h3 class="culture-card__title">Танцы и праздники</h3>
                        </div>
                        <div class="culture-card__content">
                            <p>Лезгинка — символ гордости и благородства.</p>
                            <ul class="culture-card__rules">
                                <li>Мужчины танцуют степенно, женщины — плавно</li>
                                <li>Не танцуйте слишком близко к партнеру</li>
                                <li>На свадьбах можно фотографировать с разрешения</li>
                                <li>Праздник Ураза-Байрам — уважайте постящихся</li>
                                <li>Курбан-Байрам — день жертвоприношения</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="culture-card">
                        <div class="culture-card__header">
                            <span class="culture-card__icon">🤝</span>
                            <h3 class="culture-card__title">Общение и жесты</h3>
                        </div>
                        <div class="culture-card__content">
                            <p>Уважение к старшим — основа дагестанского общества.</p>
                            <ul class="culture-card__rules">
                                <li>Первыми здоровайтесь со старшими</li>
                                <li>При встрече мужчины пожимают руки</li>
                                <li>Не показывайте подошву обуви</li>
                                <li>Не перебивайте говорящего</li>
                                <li>Уважительно обращайтесь: "дядя", "тетя" к старшим</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Полезные советы -->
        <div class="general-tips">
            <h3 class="general-tips__title">💡 Главные советы для туристов</h3>
            <div class="general-tips__grid">
                <div class="general-tip">
                    <span class="general-tip__number">1</span>
                    <div class="general-tip__content">
                        <h4>Берите наличные</h4>
                        <p>В горных аулах банкоматов нет, карты принимают не везде</p>
                    </div>
                </div>
                <div class="general-tip">
                    <span class="general-tip__number">2</span>
                    <div class="general-tip__content">
                        <h4>Учите базовые слова</h4>
                        <p>"Салам" (привет), "Баркала" (спасибо), "Яраш" (хорошо)</p>
                    </div>
                </div>
                <div class="general-tip">
                    <span class="general-tip__number">3</span>
                    <div class="general-tip__content">
                        <h4>Не торопитесь</h4>
                        <p>В горах все делается размеренно, наслаждайтесь моментом</p>
                    </div>
                </div>
                <div class="general-tip">
                    <span class="general-tip__number">4</span>
                    <div class="general-tip__content">
                        <h4>Пейте бутилированную воду</h4>
                        <p>Особенно в первые дни, чтобы избежать расстройства желудка</p>
                    </div>
                </div>
                <div class="general-tip">
                    <span class="general-tip__number">5</span>
                    <div class="general-tip__content">
                        <h4>Будьте готовы к фото</h4>
                        <p>Виды потрясающие — возьмите power bank и карты памяти</p>
                    </div>
                </div>
                <div class="general-tip">
                    <span class="general-tip__number">6</span>
                    <div class="general-tip__content">
                        <h4>Улыбайтесь и будьте открыты</h4>
                        <p>Дагестанцы ценят искренность и доброе отношение</p>
                    </div>
                </div>
            </div>
        </div>
        </div>
    </section>
</template>

<script>
import { ref, defineComponent } from 'vue'

export default defineComponent({
    setup() {
        const activeCategory = ref('when')
        
        const categories = ref([
            { id: 'when', title: 'Когда ехать', icon: '📅' },
            { id: 'packing', title: 'Что взять', icon: '🧳' },
            { id: 'transport', title: 'Транспорт', icon: '🚗' },
            { id: 'safety', title: 'Безопасность', icon: '🛡️' },
            { id: 'budget', title: 'Бюджет', icon: '💰' },
            { id: 'culture', title: 'Культура', icon: '🎭' }
        ])
        
        const seasons = ref([
            { 
                id: 'spring', 
                title: 'Весна', 
                icon: '🌸',
                months: ['Март', 'Апр', 'Май'],
                description: 'Цветение горных лугов, умеренные температуры',
                tips: [
                    'Теплые вещи для вечеров',
                    'Дождевик - возможны дожди',
                    'Удобная обувь для прогулок'
                ],
                rating: 4,
                ratingText: 'Отличное время'
            },
            { 
                id: 'summer', 
                title: 'Лето', 
                icon: '☀️',
                months: ['Июнь', 'Июль', 'Авг'],
                description: 'Теплая погода, идеально для моря и гор',
                tips: [
                    'Солнцезащитный крем SPF 50+',
                    'Головной убор',
                    'Купальник для Каспийского моря'
                ],
                rating: 5,
                ratingText: 'Лучшее время'
            },
            { 
                id: 'autumn', 
                title: 'Осень', 
                icon: '🍂',
                months: ['Сент', 'Окт', 'Нояб'],
                description: 'Золотые горы, сбор урожая, виноград',
                tips: [
                    'Теплая одежда слоями',
                    'Фотоаппарат для золотой осени',
                    'Зонт или дождевик'
                ],
                rating: 4,
                ratingText: 'Очень хорошо'
            },
            { 
                id: 'winter', 
                title: 'Зима', 
                icon: '❄️',
                months: ['Дек', 'Янв', 'Фев'],
                description: 'Снежные горы, меньше туристов',
                tips: [
                    'Теплая зимняя одежда',
                    'Нескользящая обувь',
                    'Горнолыжное снаряжение'
                ],
                rating: 3,
                ratingText: 'Для особых целей'
            }
        ])
        
        const packingLists = ref({
            clothing: [
                { id: 1, text: 'Удобная треккинговая обувь', note: 'Для горных походов', importance: 'essential' },
                { id: 2, text: 'Дождевик или ветровка', note: 'Погода меняется быстро', importance: 'essential' },
                { id: 3, text: 'Теплые вещи (флис, шапка)', note: 'Для горных районов', importance: 'essential' },
                { id: 4, text: 'Платок для женщин', note: 'Для посещения мечетей', importance: 'important' },
                { id: 5, text: 'Купальник/плавки', note: 'Для Каспийского моря', importance: 'optional' },
                { id: 6, text: 'Солнцезащитные очки', note: 'SPF защита для гор', importance: 'important' }
            ],
            equipment: [
                { id: 1, text: 'Рюкзак 20-30 литров', note: 'Для дневных прогулок', importance: 'essential' },
                { id: 2, text: 'Power bank', note: 'В горах розетки редко', importance: 'essential' },
                { id: 3, text: 'Фонарик', note: 'Для вечерних прогулок', importance: 'important' },
                { id: 4, text: 'Треккинговые палки', note: 'Для сложных маршрутов', importance: 'optional' },
                { id: 5, text: 'Термос', note: 'Горячий чай в горах', importance: 'optional' }
            ],
            medical: [
                { id: 1, text: 'Солнцезащитный крем SPF 50+', note: 'Обязательно для гор', importance: 'essential' },
                { id: 2, text: 'Пластыри и бинт', note: 'Для походов', importance: 'essential' },
                { id: 3, text: 'Средство от укачивания', note: 'Серпантинные дороги', importance: 'important' },
                { id: 4, text: 'Активированный уголь', note: 'На случай расстройства', importance: 'important' },
                { id: 5, text: 'Обезболивающее', note: 'Головная боль в горах', importance: 'important' }
            ],
            electronics: [
                { id: 1, text: 'Фотоаппарат', note: 'Виды невероятные!', importance: 'important' },
                { id: 2, text: 'Карты памяти', note: 'Фотографий будет много', importance: 'important' },
                { id: 3, text: 'Универсальный адаптер', note: 'Для зарядки', importance: 'optional' },
                { id: 4, text: 'Внешний аккумулятор', note: '20 000 mAh минимум', importance: 'essential' },
                { id: 5, text: 'Навигатор или офлайн-карты', note: 'В горах нет связи', importance: 'important' }
            ]
        })
        
        const setActiveCategory = (categoryId) => {
            activeCategory.value = categoryId
        }
        
        const isCurrentMonth = (month) => {
            const currentMonth = new Date().toLocaleString('ru', { month: 'short' })
            return month.toLowerCase().includes(currentMonth.toLowerCase())
        }
        
        return {
            activeCategory,
            categories,
            seasons,
            packingLists,
            setActiveCategory,
            isCurrentMonth
        }
    }
})
</script>

<style scoped>
.tourist-guides-section {
   
}

/* Категории */
.guides-categories {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 30px 0 40px;
    justify-content: center;
}

.category-btn {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 20px;
    background: var(--background-color-secondary);
    border: 1px solid var(--card-border-color);
    border-radius: 12px;
    font-weight: 500;
    color: var(--text-color-secondary);
    cursor: pointer;
    transition: all 0.3s ease;
}

.category-btn:hover {
    background: linear-gradient(135deg, #00ce62, #00a854);
    border-color: #00ce62;
    color: white;
    transform: translateY(-2px);
}

.category-btn--active {
    background: linear-gradient(135deg, #00ce62, #00a854);
    border-color: #00ce62;
    color: white;
}

.category-btn__icon {
    font-size: 1.2rem;
}

.category-btn__text {
    font-size: 0.9rem;
}

/* Содержимое категорий */
.category-content {
    animation: fadeIn 0.5s ease;
}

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

/* Когда ехать */
.season-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
    margin-bottom: 30px;
}

.season-card {
    background: var(--background-color-secondary);
    border-radius: 16px;
    padding: 20px;
    border: 1px solid var(--card-border-color);
    transition: all 0.3s ease;
}

.season-card:hover {
    transform: translateY(-5px);
    border-color: #00ce62;
    box-shadow: 0 10px 20px rgba(0, 206, 98, 0.1);
}

.season-card__header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 15px;
}

.season-card__icon {
    font-size: 1.8rem;
}

.season-card__title {
    font-size: 1.2rem;
    font-weight: 700;
    color: #00ce62;
    margin: 0;
}

.season-card__months {
    display: flex;
    gap: 8px;
    margin-bottom: 15px;
    flex-wrap: wrap;
}

.season-month {
    padding: 4px 10px;
    background: var(--background-color-tertiary);
    border-radius: 8px;
    font-size: 0.8rem;
    color: var(--text-color-secondary);
    border: 1px solid var(--card-border-color);
}

.season-month--current {
    background: #00ce62;
    color: white;
    border-color: #00ce62;
}

.season-card__description {
    color: var(--text-color-secondary);
    font-size: 0.9rem;
    line-height: 1.5;
    margin-bottom: 15px;
}

.season-card__tips {
    list-style: none;
    padding: 0;
    margin: 0 0 20px;
}

.season-tip {
    color: var(--text-color-tertiary);
    font-size: 0.85rem;
    padding: 5px 0;
    padding-left: 20px;
    position: relative;
}

.season-tip::before {
    content: '•';
    color: #00ce62;
    position: absolute;
    left: 0;
}

.season-card__rating {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    padding-top: 15px;
    border-top: 1px solid var(--card-border-color);
}

.season-rating__label {
    font-size: 0.8rem;
    color: var(--text-color-tertiary);
}

.season-rating__stars {
    display: flex;
    gap: 2px;
}

.season-rating__star {
    color: var(--card-border-color);
    font-size: 1rem;
}

.season-rating__star--active {
    color: #ffc107;
}

.season-rating__text {
    font-size: 0.85rem;
    font-weight: 600;
    color: #00ce62;
    margin-left: auto;
}

/* Что взять */
.packing-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 30px;
}

.packing-category {
    background: var(--background-color-secondary);
    border-radius: 16px;
    padding: 20px;
    border: 1px solid var(--card-border-color);
}

.packing-category__title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 1.1rem;
    color: #00ce62;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 2px solid #00ce62;
}

.packing-category__icon {
    font-size: 1.3rem;
}

.packing-list {
    list-style: none;
    padding: 0;
    margin: 0;
}

.packing-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 12px 0;
    border-bottom: 1px solid var(--card-border-color);
}

.packing-item:last-child {
    border-bottom: none;
}

.packing-item__check {
    color: #00ce62;
    font-weight: bold;
    font-size: 1.1rem;
    flex-shrink: 0;
    margin-top: 2px;
}

.packing-item__text {
    color: var(--dropdown-title-color);
    font-size: 0.9rem;
    flex: 1;
}

.packing-item__note {
    color: var(--text-color-tertiary);
    font-size: 0.8rem;
    font-style: italic;
    flex-shrink: 0;
}

.packing-item--essential .packing-item__text {
    font-weight: 600;
}

.packing-item--important .packing-item__text {
    font-weight: 500;
}

/* Транспорт */
.transport-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 20px;
}

.transport-card {
    background: var(--background-color-secondary);
    border-radius: 16px;
    padding: 20px;
    border: 1px solid var(--card-border-color);
    transition: all 0.3s ease;
}

.transport-card:hover {
    transform: translateY(-5px);
    border-color: #00ce62;
}

.transport-card__header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 15px;
}

.transport-card__icon {
    font-size: 1.8rem;
}

.transport-card__title {
    font-size: 1.2rem;
    font-weight: 700;
    color: #00ce62;
    margin: 0;
}

.transport-card__content {
    color: var(--text-color-secondary);
}

.transport-card__description {
    font-size: 0.9rem;
    line-height: 1.5;
    margin-bottom: 15px;
}

.transport-card__tips {
    list-style: none;
    padding: 0;
    margin: 0 0 20px;
}

.transport-card__tips li {
    padding: 5px 0;
    padding-left: 20px;
    position: relative;
    font-size: 0.85rem;
}

.transport-card__tips li::before {
    content: '→';
    color: #00ce62;
    position: absolute;
    left: 0;
}

.transport-card__price {
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding-top: 15px;
    border-top: 1px solid var(--card-border-color);
    font-size: 0.9rem;
}

.transport-card__price strong {
    color: #00ce62;
    font-size: 1.1rem;
}

/* Безопасность */
.safety-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 20px;
}

.safety-card {
    background: var(--background-color-secondary);
    border-radius: 16px;
    padding: 20px;
    border: 1px solid var(--card-border-color);
    transition: all 0.3s ease;
}

.safety-card--important {
    border-left: 4px solid #ff6b6b;
}

.safety-card--emergency {
    border-left: 4px solid #ffa726;
}

.safety-card--health {
    border-left: 4px solid #4fc3f7;
}

.safety-card--climate {
    border-left: 4px solid #66bb6a;
}

.safety-card:hover {
    transform: translateY(-3px);
}

.safety-card__header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 15px;
}

.safety-card__icon {
    font-size: 1.8rem;
}

.safety-card__title {
    font-size: 1.2rem;
    font-weight: 700;
    color: #00ce62;
    margin: 0;
}

.safety-card__list {
    list-style: none;
    padding: 0;
    margin: 0;
}

.safety-card__list li {
    padding: 8px 0;
    padding-left: 20px;
    position: relative;
    color: var(--text-color-secondary);
    font-size: 0.9rem;
    line-height: 1.4;
}

.safety-card__list li::before {
    content: '✓';
    color: #00ce62;
    position: absolute;
    left: 0;
    font-weight: bold;
}

.safety-card__contacts {
    list-style: none;
    padding: 0;
    margin: 0;
}

.safety-card__contacts li {
    padding: 8px 0;
    color: var(--text-color-secondary);
    font-size: 0.9rem;
    line-height: 1.4;
}

.safety-card__contacts li strong {
    color: var(--text-color-primary);
}

/* Бюджет */
.budget-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
    margin-bottom: 40px;
}

.budget-category {
    background: var(--background-color-secondary);
    border-radius: 16px;
    padding: 25px;
    border: 2px solid var(--card-border-color);
    text-align: center;
    transition: all 0.3s ease;
}

.budget-category:hover {
    transform: translateY(-5px);
}

.budget-category--standard {
    border-color: #00ce62;
    background: linear-gradient(135deg, rgba(0, 206, 98, 0.05), var(--background-color-secondary));
}

.budget-category--premium {
    border-color: #ffa726;
}

.budget-category__title {
    font-size: 1.3rem;
    font-weight: 700;
    color: #00ce62;
    margin-bottom: 10px;
}

.budget-category__price {
    font-size: 1.5rem;
    font-weight: 800;
    color: #00ce62;
    margin-bottom: 20px;
}

.budget-category--premium .budget-category__price {
    color: #ffa726;
}

.budget-category__list {
    list-style: none;
    padding: 0;
    margin: 0 0 20px;
    text-align: left;
}

.budget-category__list li {
    padding: 8px 0;
    color: var(--text-color-secondary);
    font-size: 0.9rem;
    padding-left: 20px;
    position: relative;
}

.budget-category__list li::before {
    content: '✓';
    color: #00ce62;
    position: absolute;
    left: 0;
    font-weight: bold;
}

.budget-category__duration {
    font-size: 0.8rem;
    color: var(--text-color-tertiary);
    font-style: italic;
}

.budget-tips {
    margin-top: 40px;
}

.budget-tips__title {
    font-size: 1.2rem;
    font-weight: 700;
    color: #00ce62;
    margin-bottom: 25px;
    text-align: center;
}

.budget-tips__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
}

.budget-tip {
    display: flex;
    align-items: flex-start;
    gap: 15px;
    padding: 15px;
    background: var(--background-color-secondary);
    border-radius: 12px;
    border: 1px solid var(--card-border-color);
    transition: all 0.3s ease;
}

.budget-tip:hover {
    border-color: #00ce62;
    transform: translateX(5px);
}

.budget-tip__icon {
    font-size: 1.5rem;
    flex-shrink: 0;
    margin-top: 2px;
}

.budget-tip__content {
    flex: 1;
}

.budget-tip__content h4 {
    font-size: 1rem;
    font-weight: 600;
    color: #00ce62;
    margin: 0 0 5px;
}

.budget-tip__content p {
    font-size: 0.85rem;
    color: var(--text-color-secondary);
    margin: 0;
    line-height: 1.4;
}

/* Культура */
.culture-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 20px;
}

.culture-card {
    background: var(--background-color-secondary);
    border-radius: 16px;
    padding: 20px;
    border: 1px solid var(--card-border-color);
    transition: all 0.3s ease;
}

.culture-card:hover {
    transform: translateY(-3px);
    border-color: #00ce62;
}

.culture-card__header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 15px;
}

.culture-card__icon {
    font-size: 1.8rem;
}

.culture-card__title {
    font-size: 1.2rem;
    font-weight: 700;
    color: #00ce62;
    margin: 0;
}

.culture-card__content {
    color: var(--text-color-secondary);
}

.culture-card__content p {
    font-size: 0.9rem;
    line-height: 1.5;
    margin-bottom: 15px;
}

.culture-card__rules {
    list-style: none;
    padding: 0;
    margin: 0;
}

.culture-card__rules li {
    padding: 8px 0;
    padding-left: 20px;
    position: relative;
    font-size: 0.85rem;
    line-height: 1.4;
}

.culture-card__rules li::before {
    content: '•';
    color: #00ce62;
    position: absolute;
    left: 0;
    font-size: 1.2rem;
}

/* Общие советы */
.general-tips {
    margin-top: 50px;
    margin-bottom: 100px;
    padding-top: 30px;
    border-top: 2px solid var(--card-border-color);
}

.general-tips__title {
    font-size: 1.3rem;
    font-weight: 700;
    color: #00ce62;
    margin-bottom: 30px;
    text-align: center;
}

.general-tips__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 20px;
}

.general-tip {
    display: flex;
    align-items: flex-start;
    gap: 15px;
    padding: 20px;
    background: var(--background-color-secondary);
    border-radius: 12px;
    border: 1px solid var(--card-border-color);
    transition: all 0.3s ease;
}

.general-tip:hover {
    transform: translateY(-3px);
    border-color: #00ce62;
    box-shadow: 0 5px 15px rgba(0, 206, 98, 0.1);
}

.general-tip__number {
    width: 30px;
    height: 30px;
    background: #00ce62;
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    font-size: 0.9rem;
    flex-shrink: 0;
}

.general-tip__content {
    flex: 1;
}

.general-tip__content h4 {
    font-size: 1rem;
    font-weight: 600;
    color: #00ce62;
    margin: 0 0 5px;
}

.general-tip__content p {
    font-size: 0.85rem;
    color: var(--text-color-secondary);
    margin: 0;
    line-height: 1.5;
}

/* Адаптивность */
@media (max-width: 768px) {
    .guides-categories {
        flex-direction: column;
        align-items: stretch;
    }
    
    .category-btn {
        justify-content: center;
    }
    
    .season-grid,
    .transport-grid,
    .safety-grid,
    .budget-grid,
    .culture-grid {
        grid-template-columns: 1fr;
    }
    
    .packing-grid {
        grid-template-columns: 1fr;
        gap: 20px;
    }
    
    .general-tips__grid {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 480px) {
    .category-btn {
        flex-direction: column;
        gap: 5px;
        text-align: center;
    }
    
    .season-card__rating {
        flex-direction: column;
        align-items: flex-start;
    }
    
    .season-rating__text {
        margin-left: 0;
    }
    
    .packing-item {
        flex-direction: column;
        gap: 5px;
    }
    
    .packing-item__note {
        align-self: flex-end;
    }
}
</style>