<template>
       <!-- Призыв к действию -->
        <div class="app-container">
                <div class="reviews-cta">
                    <div class="cta-content">
                        <h3 class="cta-title">Оставьте свой отзыв!</h3>
                        <p class="cta-text">Поделитесь впечатлениями о вашем путешествии по Дагестану</p>
                    </div>
                    <div class="cta-buttons">
                        <a 
                            v-for="btn in ctaButtons" 
                            :key="btn.id"
                            :href="btn.link"
                            target="_blank"
                            class="cta-btn"
                            :class="`cta-btn--${btn.platform}`"
                        >
                            <span class="cta-btn__icon"><img width="24" height="24" :src="btn.icon" alt=""></span>
                            <span class="cta-btn__text">{{ btn.text }}</span>
                        </a>
                    </div>
                </div>
        </div>
</template>

<script>
import { defineComponent, ref} from 'vue'

export default defineComponent({
    setup() {
         const ctaButtons = ref([
            {
                id: 1,
                platform: 'avito',
                icon: '/svg/social/avito.svg',
                text: 'Написать в Авито',
                link: 'https://www.avito.ru/brands/00807229bc3a524cc58efd4bacb574ab/all/predlozheniya_uslug?sellerId=7d3e8917136062cb9ae419bf79581e2f'
            },
            {
                id: 2,
                platform: 'vk',
                icon: '/svg/social/VK.svg',
                text: 'Оставить в VK',
                link: 'https://vk.com/reviews-222901006'
            },
            {
                id: 3,
                platform: 'yandex',
                icon: '/svg/social/yandex.svg',
                text: 'Отзыв на Яндекс',
                link: 'https://reviews.yandex.ru/ugcpub/cabinet?main_tab=professions&boostId=%2Fsite%2FYXItdHVyMDUucnU%3D&addId=%2Fsite%2FYXItdHVyMDUucnU%3D&scrollToPollBlock=UGC_INTERNET_EXPERT__OBJECT_REVIEW&utm_source=ya_bro'
            }
        ])

        return {
            ctaButtons
        }
    },
})
</script>


<style scoped>

/* Призыв к действию */
.reviews-cta {
    background: var(--background-color-secondary);
    border-radius: 20px;
    padding: 40px;
    text-align: center;
    border: 1px solid var(--card-border-color);
    margin-bottom: 100px;
}

.cta-content {
    margin-bottom: 30px;
}

.cta-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--text-color-tertiary);
    margin-bottom: 12px;
}

.cta-text {
    font-size: 1rem;
    color: var(--text-color-secondary);
    max-width: 600px;
    margin: 0 auto;
}

.cta-buttons {
    display: flex;
    justify-content: center;
    gap: 16px;
    flex-wrap: wrap;
}

.cta-btn {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 24px;
    border-radius: 12px;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.3s ease;
    border: 2px solid transparent;
}

.cta-btn--avito {
    background: #00a0e3;
    color: white;
}

.cta-btn--vk {
    background: #4a76a8;
    color: white;
}

.cta-btn--yandex {
    background: #ffcc00;
    color: #333;
}

.cta-btn:hover {
    transform: translateY(-2px);
    filter: brightness(1.1);
}

.cta-btn__icon {
    font-size: 1.2rem;
}

@media (max-width: 768px) {
     .reviews-cta {
        padding: 30px 20px;
    }

    .cta-buttons {
        flex-direction: column;
        align-items: stretch;
    }

    .cta-btn {
        justify-content: center;
    }

}
</style>