<template>
    <header class="app-header">
        <div class="app-container">
            <div class="app-header__content">
                <!-- Логотип -->
                <div class="app-header__brand">
                    <div class="logo">
                        <NuxtLink to="/">
                            <img src="/public/svg/Ar-tur3.svg" alt="">
                        </NuxtLink>
                    </div>
                </div>

                <!-- Навигация -->
                <nav class="app-header__nav">
                    <div class="app-header__nav-container">
                        <NuxtLink 
                            v-for="item in navItems" 
                            :key="item.to"
                            class="app-header__nav-item"
                            @mouseenter="handleMouseEnter(item)"
                            @mouseleave="handleMouseLeave(item)"
                            @click="handleDesktopClick(item)"
                        >
                        <div class="app-header__nav-item-content">
                            <span class="nav-text">{{ item.text }}</span>
                             <img v-if="item.children" class="arrow" src="/public/svg/Arrow.svg"  :class="{ 'rotate-180': item.children && showList === item.to }" alt="">
                        </div>
                          <div class="app-header__nav-indicator"></div>
                         <app-dropdown
                            :is-visible="item.children && showList === item.to"
                            :items="item.children"
                          />
                        </NuxtLink>


                     
                  
                    </div>
                </nav>

                

                <!-- Действия -->
                <div class="app-header__actions">
                        <app-switch />

                        
                          
                           <app-dropdown-social :items="socialItems"/>
                        

                    
                  
                     <app-buttons-booking class="desktop-booking-btn" @click="openBookingModal"/>
                      <!-- Мобильное меню -->
                <button class="app-header__menu-button" aria-label="Меню" @click="toggleMobileMenu">
                    <span class="app-header__menu-line" />
                    <span class="app-header__menu-line" />
                    <span class="app-header__menu-line" />
                </button>
                </div> 

               
            
            </div>

            <!-- Мобильная навигация -->
            <transition name="slide-down">
                <div v-if="isMobileMenuOpen" class="mobile-nav">
                    <div class="mobile-nav__scroll-container">
                    <div class="mobile-nav__content">
                        <div
                            v-for="item in navItems" 
                            :key="item.to"
                            class="mobile-nav-item"
                            @click="handleClick(item)"
                        >
                        <div class="mobile-nav-item__content">
                            <span class="mobile-nav-text">{{ item.text }}</span>
                            <img v-if="item.children" class="arrow" src="/public/svg/Arrow.svg" :class="{ 'rotate-180': item.isOpen }" alt="">
                        </div>
                            <app-dropdown-mobile
                                v-if="item.children"
                                :items="item.children"
                                :is-open="item.isOpen"
                                @close="closeMobileMenu"
                            />
                        </div>
                        
                    </div>
                </div>
                    <div class="app-header__button-container">
                       <app-buttons-booking class="mobile-booking-btn" @click="openBookingModal" />
                    </div>
                </div>
            </transition>
            
        </div>
       
    </header>
     <AppModalWindow 
            v-if="showModal"
            @close="closeBookingModal"
            :currentMaxWidth = "600"
            :currentMaxHeight = "90"
            :currentWidth = "100"
            :currentHeight = "100"
            :currentPadding = "40"
      >
        <app-booking-modal
        />
        </AppModalWindow>
</template>

<script>
import { ref, defineComponent, onMounted} from 'vue'
import { useRouter } from 'vue-router'

export default defineComponent({ 

    setup() {
        const router = useRouter()
        const isMobileMenuOpen = ref(false)
        const showList = ref(null)
        const windowWidth = ref(0)
        const showSocialDropdown = ref(false)
      

        const showModal = ref(false)
        
        const openBookingModal = () => {
            showModal.value = true
        }
        
        const closeBookingModal = () => {
            showModal.value = false
        }


        const navItems = ref([
            { 
                to: '/tours-block', 
                text: 'Туры',
            },
            { 
                to: '/destinations', 
                text: 'Направления',
                children: [
                    { to: '/directions/derbent', title: 'Дербент', description: '5000-летний город' },
                    { to: '/directions/sulak_canyon', title: 'Сулакский каньон', description: 'Самый глубокий в Европе' },
                    { to: '/directions/gunib', title: 'Гуниб', description: 'Горная крепость' },
                    { to: '/directions/sarykum_dune', title: 'Бархан Сарыкум', description: 'Уникальная пустыня' },
                    { to: '/directions/mahachkala', title: 'Махачкала', description: 'Столица Дагестана' }
                ]
            },
            { 
                to: '/about', 
                text: 'О нас',
                children: [
                    { to: '/about_us/dagInfo', title: 'О Дагестане', description: 'Культура и традиции' },
                    { to: '/about_us/organizer-tour', title: 'Наша команда', description: 'Знакомство с гидами' },
                    { to: '/about_us/advantages', title: 'Почему мы', description: 'Наши преимущества' },
                    { to: '/about_us/gallery', title: 'Галерея', description: 'Фото и видео' },
                    { to: '/about_us/reviews', title: 'Отзывы', description: 'Отзывы туристов' }
                ]
            },
            { 
                to: '/blog', 
                text: 'Блог',
                children: [
                    { to: '/blog/guides', title: 'Гайды', description: 'Советы туристам' },
                ]
            },
            { 
                to: '/contacts', 
                text: 'Контакты',
                children: [
                    { to: '/contacts/questions', title: 'FAQ', description: 'Частые вопросы' },
                    { to: '/contacts/contact', title: 'Контакты', description: 'Свяжитесь с нами' },
                ]
            }
        ])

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

           const handleDesktopClick = (item) => {
            // Для десктопной версии только показываем/скрываем подменю
            // Не переходим по ссылке
            if (item.children) {
                // Если подменю уже открыто, закрываем его
                if (showList.value === item.to) {
                    showList.value = null
                } else {
                    showList.value = item.to
                }
            } else {
                // Если нет подменю, переходим по ссылке
                router.push(item.to)
            }
        }

        const handleResize = () => {
            windowWidth.value = window.innerWidth
            if(windowWidth.value > 1026){
                isMobileMenuOpen.value = false
            }
        }

        const handleMouseEnter = (item) => {
            if (item.children) {
                showList.value = item.to
            }
        }

        const handleMouseLeave = (item) => {
            if (item.children) {
                showList.value = null
            }
        }

        const handleClick = (item) => {
            if (item.children) {
                item.isOpen = !item.isOpen
            } else {
                router.push(item.to)
                closeMobileMenu()
            }
        }

        const toggleMobileMenu = () => {
            isMobileMenuOpen.value = !isMobileMenuOpen.value
        }

        const closeMobileMenu = () => {
            isMobileMenuOpen.value = false
        }

        onMounted(() => {
            handleResize()
            window.addEventListener('resize', handleResize)
        })

        onBeforeUnmount(() => {
            window.removeEventListener('resize', handleResize)
        })

        return {
            isMobileMenuOpen,
            navItems,
            showSocialDropdown,
            socialItems,
            toggleMobileMenu,
            closeMobileMenu,
            handleMouseEnter,
            handleMouseLeave,
            handleDesktopClick,
            showList,
            handleClick,
            windowWidth,
            handleResize,
            showModal,
            openBookingModal,
            closeBookingModal
        }
    }
})
</script>

<style scoped>
.mobile-nav__scroll-container {
    overflow-y: scroll;
    height: 100%;
    max-height: 500px;
    scrollbar-width: none;
}

.app-header {
    width: 100%;
    padding: 1.5rem 0;
    background: var(--header-background, var(--background-color-secondary));
    backdrop-filter: var(--header-backdrop-filter, blur(20px));
    border-bottom: var(--header-border-bottom, 1px solid rgba(0, 0, 0, 0.08));
    position: fixed;
    top: 0;
    left: 0;
    z-index: 1000;
    transition: all 0.3s ease;
}

.app-header.scrolled {
    padding: 1rem 0;
    background: var(--header-scrolled-background, rgba(255, 255, 255, 0.98));
    box-shadow: var(--header-scrolled-shadow, 0 2px 20px rgba(0, 0, 0, 0.1));
}

.app-header__content {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

/* Бренд */
.app-header__brand {
    flex-shrink: 0;
}

.logo {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    text-decoration: none;
}

.logo img {
    width: 10rem;
}

/* Навигация */
.app-header__nav {
    flex: 1;
    display: flex;
    justify-content: center;
}

.app-header__nav-container {
    display: flex;
    gap: 0.5rem;
    background: var(--nav-container-background, rgba(0, 0, 0, 0.02));
    border-radius: 1rem;
    padding: 0.25rem;
    border: var(--nav-container-border, 1px solid rgba(0, 0, 0, 0.05));
}

.app-header__nav-item {
    position: relative;
    padding: 0.75rem 1.5rem;
    text-decoration: none;
    color: var(--nav-item-color, var(--text-color-secondary));
    font-weight: 500;
    border-radius: 0.75rem;
    transition: all 0.2s ease;
    background: transparent;
    border: none;
    cursor: pointer;
}

.app-header__nav-item::after{
    content: '';
    position: absolute;
    bottom: -10px; 
    left: 0;
    width: 100%;
    height: 20px; 
    background: transparent;
    z-index: 1002;
}

.app-header__nav-item:hover {
    color: #00ce62;
    background: var(--nav-item-hover-background, rgba(255, 255, 255, 0.8));
}

.app-header__nav-item.router-link-active {
    color: var(--nav-item-active-color, #1a1a1a);
    background: var(--nav-item-active-background, white);
    box-shadow: var(--nav-item-active-shadow, 0 2px 8px rgba(0, 0, 0, 0.08));
}

.app-header__nav-item-content {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.app-header__nav-indicator {
    position: absolute;
    bottom: -2px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 2px;
    background: var(--nav-indicator-color, #00ce62);
    border-radius: 1px;
    transition: width 0.2s ease;
}

.app-header__nav-item.router-link-active .app-header__nav-indicator {
    width: 20px;
}

/* Действия */
.app-header__actions {
    display: flex;
    align-items: center;
    gap: 1rem;
    flex-shrink: 0;
}





/* Мобильное меню */
.app-header__menu-button {
    display: none;
    background: none;
    border: none;
    cursor: pointer;
    flex-direction: column;
    justify-content: space-between;
    width: 48px;
    position: relative;
    gap: 8px;
}

.app-header__menu-line {
    display: block;
    width: 100%;
    height: 4px;
    border-radius: 10px;
    background: var(--menu-button-color, #00ce62);
    transition: all 0.3s ease;
}

/* Мобильная навигация */
.mobile-nav {
    position: fixed;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--mobile-nav-background, white);
    border-top: var(--mobile-nav-border-top, 1px solid rgba(0, 0, 0, 0.08));
    box-shadow: var(--mobile-nav-shadow, 0 20px 20px rgba(0, 0, 0, 0.1));
}

.mobile-nav__content {
    padding: 1rem 2rem 2rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.mobile-nav-item__content {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.mobile-nav-item {
    position: relative;
    padding: 1rem 1.5rem;
    text-decoration: none;
    color: var(--mobile-nav-item-color, #666);
    font-weight: 500;
    border-radius: 0.75rem;
    transition: all 0.2s ease;
    border: none;
    background: none;
    text-align: left;
    cursor: pointer;
}

.rotate-180 {
    transform: rotate(-180deg);
}

.arrow {
    transition: all 0.2s ease;
}

.mobile-nav-item:hover {
    color: #00ce62;
    background: var(--mobile-nav-item-hover-background, rgba(0, 0, 0, 0.02));
}

.mobile-nav-item.router-link-active {
    color: var(--mobile-nav-item-active-color, #1a1a1a);
    background: var(--mobile-nav-item-active-background, rgba(44, 85, 48, 0.05));
}

.app-header__button-container {
    padding: 20px;
    border-top: var(--mobile-nav-button-container-border, 1px solid rgba(0, 0, 0, 0.08));
}

/* Анимации */
.slide-down-enter-active,
.slide-down-leave-active {
    transition: all 0.3s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
    opacity: 0;
    transform: translateY(-10px);
}

@media (max-width: 1128px) {
    .app-header__nav-item {
        padding: 0.75rem 0.6rem;
    }
}

/* Адаптивность */
@media (max-width: 1024px) {
    .app-header__nav {
        display: none;
    }

    .desktop-booking-btn {
        display: none;
    }

    .app-header__menu-button {
        display: flex;
    }
    
}

@media (max-width: 768px) {
    .app-container {
        padding: 0 1.5rem;
    }
    
    .app-header {
        padding: 1rem 0;
    }
    
    .desktop-booking-btn {
        display: none;
    }
    
    .mobile-nav__content {
        padding: 1rem 1.5rem 1.5rem;
    }
}

@media (max-width: 480px) {
    .app-container {
        padding: 0 1rem;
    }
}

/* Поддержка reduced-motion */
@media (prefers-reduced-motion: reduce) {
    .app-header,
    .app-header__nav-item,
    .dropdown-menu-social,
    .mobile-nav-item,
    .slide-down-enter-active,
    .slide-down-leave-active {
        transition: none;
    }
}
</style>