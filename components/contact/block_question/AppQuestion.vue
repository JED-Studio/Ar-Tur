<template>
    <section class="faq-section">
        <div class="app-container">
            <div class="faq-list">
                <div 
                    v-for="(item, index) in faqQuestions" 
                    :key="index" 
                    class="faq-item"
                    :class="{ 'active': activeIndex === index }"
                    @click="toggleFAQ(index)"
                >
                    <div class="faq-header">
                        <h3 class="faq-question">{{ item.question }}</h3>
                        <div class="faq-icon">
                            <span class="icon-line"></span>
                            <span class="icon-line"></span>
                        </div>
                    </div>
                    <div class="faq-answer">
                        <p>{{ item.answer }}</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
    setup() {
        const activeIndex = ref(null)

        const toggleFAQ = (index) => {
            activeIndex.value = activeIndex.value === index ? null : index
        }

        const faqQuestions = [
            {
                question: "Какой сезон лучше для посещения Дагестана?",
                answer: "Лучшее время для путешествия - с мая по октябрь. Летом (июль-август) идеально для горных походов и купания в Каспийском море (температура воды +24-26°C). Весной (апрель-май) - период цветения, осенью (сентябрь-октябрь) - золотые пейзажи и комфортная температура."
            },
            {
                question: "Безопасно ли путешествовать по Дагестану?",
                answer: "Да, абсолютно безопасно. Дагестан - гостеприимный регион с низким уровнем преступности. Туристические маршруты проходят по проверенным местам, все гиды - местные жители, хорошо знающие регион. За последние годы инфраструктура для туристов значительно улучшилась."
            },
            {
                question: "Какая одежда понадобится для горных походов?",
                answer: "Рекомендуем многослойную одежду: термобелье, флисовая кофта, ветровка или мембранная куртка. Обязательна удобная трекинговая обувь с нескользящей подошвой, головной убор, солнцезащитные очки и крем. В горах погода меняется быстро, поэтому лучше иметь дождевик."
            },
            {
                question: "Есть ли ограничения по возрасту для туров?",
                answer: "Большинство туров подходят для участников от 14 лет. Для активных программ с длительными пешими переходами рекомендуемый возраст - от 16 лет. Людям старше 65 лет желательно проконсультироваться с врачом. Есть специальные семейные туры для детей от 7 лет."
            },
            {
                question: "Какое питание включено в стоимость тура?",
                answer: "В стоимость включены завтраки и ужины по программе. Обеды обычно организуются в кафе по маршруту (оплачиваются отдельно, 500-800 рублей). Питание - традиционная дагестанская кухня: хинкал, чуду, шашлык, местные сыры и сладости. Учитываются диетические предпочтения при заблаговременном уведомлении."
            },
            {
                question: "Как добраться до Дагестана?",
                answer: "Основные способы: 1) Самолет до Махачкалы (аэропорт Уйташ, рейсы из Москвы, Санкт-Петербурга и других городов); 2) Поезд до станции Махачкала; 3) Автомобиль по федеральной трассе М29. Мы организуем трансфер от места прибытия до начала тура."
            },
            {
                question: "Что взять с собой из личных вещей?",
                answer: "Рюкзак 30-40 литров, личная аптечка, солнцезащитные средства, бутылка для воды, павербанк, фотоаппарат, наличные деньги (не во всех горных селениях есть банкоматы), личные гигиенические принадлежности, треккинговые палки (по желанию)."
            },
            {
                question: "Есть ли связь и интернет в горах?",
                answer: "В крупных населенных пунктах и на основных туристических маршрутах есть покрытие мобильной связи (в основном Мегафон и МТС). В отдаленных горных районах связь может быть нестабильной. В местах проживания обычно есть Wi-Fi, но скорость может быть ограниченной."
            },
            {
                question: "Можно ли изменить программу тура под свои пожелания?",
                answer: "Да, мы предлагаем индивидуальные туры с возможностью корректировки программы. Вы можете выбрать продолжительность, уровень сложности, основные точки посещения. Для индивидуальных групп возможна разработка полностью уникального маршрута."
            },
            {
                question: "Как проходит акклиматизация в горах?",
                answer: "Маршруты построены с постепенным набором высоты, что помогает организму адаптироваться. Максимальная высота на наших маршрутах - 2500-3000 метров. Рекомендуем за 2 недели до поездки начать легкие кардиотренировки, пить больше воды и избегать алкоголя в первые дни тура."
            },
            {
                question: "Что делать в случае плохой погоды?",
                answer: "У нас есть альтернативные программы на случай непогоды. В дождливые дни мы посещаем музеи, ремесленные мастерские, дегустационные залы. В сильный туман или дождь горные маршруты могут быть скорректированы для обеспечения безопасности участников."
            }
        ]

        return { 
            activeIndex, 
            toggleFAQ,
            faqQuestions
        }
    },
})
</script>

<style scoped>
.faq-section {
    margin-bottom: 80px;
}

.faq-section::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, #00ce62, transparent);
}

.faq-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.faq-item {
    background: var(--background-color-secondary);
    border-radius: 12px;
    overflow: hidden;
    transition: all 0.3s ease;
    cursor: pointer;
    border: 1px solid var(--card-border-color);
}

.faq-item:hover {
    transform: translateY(-2px);
    border-color: var(--card-border-hover-color);
}

.faq-item.active {
    border-color: #00ce62;
}

.faq-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 25px 30px;
    transition: background-color 0.3s ease;
}



.faq-question {
    color: var(--text-color-tertiary);
    margin: 0;
    flex: 1;
    padding-right: 20px;
    line-height: 1.4;
}

.faq-icon {
    position: relative;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    transition: transform 0.3s ease;
}

.faq-item.active .faq-icon {
    transform: rotate(45deg);
}

.icon-line {
    position: absolute;
    background: #00ce62;
    transition: all 0.3s ease;
}

.icon-line:first-child {
    top: 50%;
    left: 0;
    right: 0;
    height: 2px;
    transform: translateY(-50%);
}

.icon-line:last-child {
    left: 50%;
    top: 0;
    bottom: 0;
    width: 2px;
    transform: translateX(-50%);
}

.faq-answer {
    max-height: 0;
    overflow: hidden;
    transition: all 0.4s ease;
}

.faq-item.active .faq-answer {
    max-height: 500px;
}

.faq-answer p {
    padding: 0 30px 25px;
    color: var(--text-color-tertiary);
    line-height: 1.7;
    margin: 0;
    font-size: 1rem;
}

/* Анимация появления ответа */
.faq-answer p {
    opacity: 0;
    transform: translateY(10px);
    transition: all 0.3s ease 0.1s;
}

.faq-item.active .faq-answer p {
    opacity: 1;
    transform: translateY(0);
}

/* Адаптивность */
@media (max-width: 768px) {
    .faq-section {
        margin-top: 60px;
        padding: 40px 0;
    }
    
    .faq-header {
        padding: 20px 25px;
    }
    
    .faq-question {
        font-size: 1rem;
    }
    
    .faq-answer p {
        padding: 0 25px 20px;
    }
}

@media (max-width: 480px) {
    .faq-header {
        padding: 18px 20px;
    }
    
    .faq-question {
        font-size: 0.95rem;
        padding-right: 15px;
    }
    
    .faq-answer p {
        padding: 0 20px 18px;
        font-size: 0.9rem;
    }
}
</style>