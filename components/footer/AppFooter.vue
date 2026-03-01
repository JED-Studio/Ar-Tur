<template>
    <footer class="app-footer">
        <div class="app-container">
            <div class="app-footer__content">
                <div class="app-footer__section">
                    <div class="app-footer__brand">
                        <NuxtLink to="/" class="app-footer__logo">
                            <img src="/public/svg/Ar-tur3.svg" alt="Ar-Tur">
                        </NuxtLink>
                        <p class="app-footer__description">
                            Организация туров по Дагестану. Незабываемые путешествия по горному краю с опытными гидами.
                        </p>
                    </div>
                    
                    <div class="app-footer__social">
                        <h3 class="app-footer__subtitle">Мы в соцсетях</h3>
                        <div class="app-footer__social-links">
                            <a 
                                v-for="item in socialItems" 
                                :key="item.to"
                                :href="item.to" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                class="app-footer__social-link"
                            >
                                <img :src="item.icon" :alt="item.icon" class="app-footer__social-icon">
                            </a>
                        </div>
                    </div>
                </div>


                       
                <div v-for="section in menu" :key="section" class="app-footer__section">
                    <div class="app-footer__subtitle-block" @click="toggleSection(section)">
                      <h3 class="app-footer__subtitle">{{ section.title }}</h3>
                      <img width="20" height="20" class="arrow" src="/public/svg/Arrow.svg" :class="{ 'rotate-180': section.isOpen}" alt="">
                    </div>
                    <div class="app-footer__links-content" :class="{'active-bottom': section.isOpen}">
                    <ul class="app-footer__links">
                        <li v-for="item in section.items" :key="item.to">
                            <NuxtLink 
                                :to="item.to" 
                                class="app-footer__link"
                                @click="closeMobileMenu"
                            >
                                {{ item.text }}
                            </NuxtLink>
                        </li>
                    </ul>
                </div>
                </div>

            
                <div class="app-footer__section" >
                    <div class="app-footer__subtitle-block" >
                    <h3 class="app-footer__subtitle">Контакты</h3>
                    </div>
                    <div class="app-footer__links-content" :class="{'active-bottom': true}">
                    <ul class="app-footer__contacts">
                        <li class="app-footer__contact">
                            <span class="app-footer__contact-icon">📞</span>
                            <div>
                                <a href="tel:+79285191771" class="app-footer__contact-link">+7 (928) 519-17-71</a>
                                <p class="app-footer__contact-label">Телефон/WhatsApp</p>
                            </div>
                        </li>
                        <li class="app-footer__contact">
                            <span class="app-footer__contact-icon">📍</span>
                            <div>
                                <p class="app-footer__contact-text">Республика Дагестан</p>
                                <p class="app-footer__contact-label">Дербент, ул. Ленина 90</p>
                            </div>
                        </li>
                        <li class="app-footer__contact">
                            <span class="app-footer__contact-icon">⏰</span>
                            <div>
                                <p class="app-footer__contact-text">Ежедневно 9:00-21:00</p>
                                <p class="app-footer__contact-label">Время работы</p>
                            </div>
                        </li>
                    </ul>
                </div>
                </div>

            </div>

            
            <div class="app-footer__bottom">
                <div class="app-footer__copyright">
                    © 2026 Ar-Tur. Все права защищены. 
                    <a href="/privacy" class="app-footer__policy-link">Политика конфиденциальности</a>
                </div>
                
                <div class="app-footer__info">
                    <p class="app-footer__info-text">
                        ИП Кафаров Артур Заврутдинович 
                        <br>ИНН: 054204557543 
                    </p>
                </div>
            </div>
        </div>
    </footer>
</template>

<script>
import { ref, defineComponent, onMounted, onBeforeUnmount } from 'vue'

export default defineComponent({
    setup() {
        const activeSection = ref(null)
        const isMobile = ref(false)
        
        const menu = ref([
        {
          title: 'Туры',
          isOpen: false,
          items:[
            { to: '/tours/1', text: 'Тур на 3 дня' },
            { to: '/tours/2', text: 'Тур на 4 дня' },
            { to: '/tours/3', text: 'Тур на 5 дня' },
            { to: '/tours/4', text: 'Тур на 6 дня' },
        ]
        },
        {
        title: 'Направления',
        isOpen: false,
        items:[
            { to: '/directions/derbent', text: 'Дербент' },
            { to: '/directions/sulak_canyon', text: 'Сулакский каньон' },
            { to: '/directions/gunib', text: 'Гуниб' },
            { to: '/directions/sarykum_dune', text: 'Бархан Сарыкум' },
            { to: '/directions/mahachkala', text: 'Махачкала' }
        ]
        },
        {
        title: 'О нас',
        isOpen: false,
        items:[
            { to: '/about_us/dagInfo', text: 'О Дагестане' },
            { to: '/about_us/organizer-tour', text: 'Наша команда' },
            { to: '/about_us/advantages', text: 'Почему мы' },
            { to: '/about_us/gallery', text: 'Галерея' },
        ],
        },
        {
        title: 'Блог',
        isOpen: false,
        items:[
            { to: '/blog/articles', text: 'Статьи' },
            { to: '/blog/guides', text: 'Гайды' },
            { to: '/blog/videos', text: 'Видео' },
        ]
        }]
    )
        
        const socialItems = ref([
            { 
                to: 'https://www.instagram.com/ar_tur_travel?igsh=MXdyb3FwdGp5YTE3cw%3D%3D&utm_source=qr', 
                icon: '/svg/social/Instagram.svg'
            },
            { 
                to: 'https://t.me/+79285191771', 
                icon: '/svg/social/Telegram.svg'
            },
            { 
                to: 'https://vk.com/artur_travel05?from=groups', 
                icon: '/svg/social/VK.svg'
            },
            { 
                to: 'https://wa.me/79285191771', 
                icon: '/svg/social/WhatsApp.svg'
            }
        ])

          
  const toggleSection  = (section) => {
    if (isMobile.value) {
      section.isOpen = !section.isOpen
    }
  }

        const checkMobile = () => {
            isMobile.value = window.innerWidth <= 768
        }

        
    
        const closeMobileMenu = () => {
            
        }

        onMounted(() => {
             checkMobile()
             window.addEventListener('resize', checkMobile)
        })

        onBeforeUnmount(() => {
            window.removeEventListener('resize', checkMobile)
        })
        
        return {
            menu,
            socialItems,
            activeSection,
            isMobile,
            checkMobile,
            toggleSection,
            closeMobileMenu
        }
    }
})
</script>

<style scoped>
.app-footer {
    background: var(--background-color-secondary);
    border-top: 1px solid var(--card-border-color);
    padding: 60px 0 30px;
    margin-top: auto;
}

.app-footer__content {
    display: flex;
    gap: 40px;
    margin-bottom: 50px;
    flex-wrap: wrap;
}

.app-footer__section {
    max-width: 262px;
    margin-right: 36px;
}


.app-footer__section-subscription{
    margin-left: auto;
}

.app-footer__brand {
    margin-bottom: 30px;
}

.app-footer__logo img {
    width: 10rem;
    margin-bottom: 20px;
}

.app-footer__description {
    color: var(--text-color-secondary);
    line-height: 1.6;
    font-size: 0.9rem;
    margin: 0;
}

.app-footer__subtitle {
    font-size: 1.1rem;
    font-weight: 700;
    color: #00ce62;
    margin-bottom: 20px;
}

.app-footer__subtitle-block img{
    display: none;
}

.app-footer__social-links {
    display: flex;
    gap: 15px;
    margin-top: 10px;
}

.app-footer__social-link {
    width: 40px;
    height: 40px;
    background: var(--background-color-tertiary);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    border: 1px solid var(--card-border-color);
}

.app-footer__social-link:hover {
    background: #00ce62;
    transform: translateY(-3px);
}

.app-footer__social-icon {
    width: 20px;
    height: 20px;
    filter: invert(1);
}

.app-footer__social-link:hover .app-footer__social-icon {
    filter: none;
}

.app-footer__links {
    list-style: none;
    padding: 0;
    margin: 0;
}

.app-footer__links li {
    margin-bottom: 12px;
}

.app-footer__link {
    color: var(--text-color-secondary);
    text-decoration: none;
    font-size: 0.95rem;
    transition: all 0.3s ease;
    display: inline-block;
}

.app-footer__link:hover {
    color: #00ce62;
    transform: translateX(5px);
}

.app-footer__contacts {
    list-style: none;
    padding: 0;
    margin: 0;
}

.app-footer__contact {
    display: flex;
    gap: 15px;
    margin-bottom: 20px;
    align-items: flex-start;
}

.app-footer__contact-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    color: #00ce62;
    width: 25px;
}

.app-footer__contact-link,
.app-footer__contact-text {
    color: var(--dropdown-title-color);
    font-weight: 500;
    margin: 0;
    font-size: 0.95rem;
    display: block;
}

.app-footer__contact-link {
    text-decoration: none;
    transition: color 0.3s ease;
}

.app-footer__contact-link:hover {
    color: #00ce62;
}

.app-footer__contact-label {
    color: var(--text-color-tertiary);
    font-size: 0.8rem;
    margin-top: 5px;
    margin: 0;
}

.app-footer__newsletter-text {
    color: var(--text-color-secondary);
    font-size: 0.9rem;
    margin-bottom: 20px;
    line-height: 1.5;
}

.app-footer__newsletter {
    display: flex;
    gap: 10px;
    margin-bottom: 30px;
}

.app-footer__newsletter-input {
    flex: 1;
    padding: 12px 16px;
    border: 1px solid var(--card-border-color);
    border-radius: 10px;
    background: var(--background-color-tertiary);
    color: var(--text-color-primary);
    font-size: 0.9rem;
    transition: all 0.3s ease;
}

.app-footer__newsletter-input:focus {
    outline: none;
    border-color: #00ce62;
    box-shadow: 0 0 0 2px rgba(0, 206, 98, 0.1);
}

.app-footer__newsletter-btn {
    background: #00ce62;
    color: white;
    border: none;
    padding: 12px 20px;
    border-radius: 10px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    white-space: nowrap;
    font-size: 0.9rem;
}

.app-footer__newsletter-btn:hover {
    background: #00b854;
    transform: translateY(-2px);
}

.app-footer__payment {
    margin-top: 20px;
}

.app-footer__payment-title {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--text-color-secondary);
    margin-bottom: 10px;
}

.app-footer__payment-methods {
    display: flex;
    gap: 15px;
}

.app-footer__payment-method {
    font-size: 1.5rem;
    background: var(--background-color-tertiary);
    width: 50px;
    height: 50px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--card-border-color);
    transition: all 0.3s ease;
}

.app-footer__payment-method:hover {
    transform: translateY(-3px);
    border-color: #00ce62;
}

.app-footer__bottom {
    padding-top: 30px;
    border-top: 1px solid var(--card-border-color);
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
}

.app-footer__copyright {
    color: var(--text-color-tertiary);
    font-size: 0.85rem;
}

.app-footer__policy-link {
    color: #00ce62;
    text-decoration: none;
    margin-left: 10px;
    transition: all 0.3s ease;
}

.app-footer__policy-link:hover {
    text-decoration: underline;
}

.app-footer__info {
    text-align: right;
}

.app-footer__info-text {
    color: var(--text-color-tertiary);
    font-size: 0.8rem;
    line-height: 1.4;
    margin: 0;
}

/* Адаптивность */
@media (max-width: 1024px) {
    .app-footer__content {
        grid-template-columns: repeat(2, 1fr);
        gap: 30px;
    }
}

@media (max-width: 768px) {
    .app-footer {
        padding: 40px 0 20px;
    }

    .app-footer__section{
        margin-right: auto;
    }
    
    .app-footer__section:not(:last-child){
        border-bottom: 1px solid var(--card-border-color);
        max-width: 100%;
    }

    .app-footer__social{
        margin-bottom: 40px;
    }

    .app-footer__subtitle{
        padding: 20px 0;
        margin-bottom: auto;
    }

    .app-footer__subtitle-block{
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .app-footer__content {
        display: block;
        gap: 30px;
        margin-bottom: auto;
    }
    
    .app-footer__bottom {
        flex-direction: column;
        text-align: center;
        gap: 15px;
    }
    
    .app-footer__info {
        text-align: center;
    }
    
    .app-footer__newsletter {
        flex-direction: column;
    }

    .app-footer__links-content{
        max-height: 0;
        overflow: hidden;
        transition: all 0.3s ease;
    }

    .active-bottom{
        max-height: 200px;
    }
    
    
    .app-footer__newsletter-input,
    .app-footer__newsletter-btn {
        width: 100%;
    }

    .rotate-180 {
    transform: rotate(-180deg);
}

.arrow {
    transition: all 0.2s ease;
}

.app-footer__subtitle-block img{
    display: block;
}
}

@media (max-width: 480px) {
    .app-footer__logo img {
        width: 8rem;
    }
    
    .app-footer__social-links {

    }
    
    .app-footer__contact {
        
    }
    
   
}



</style>