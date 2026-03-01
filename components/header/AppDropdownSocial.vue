<script>
import { defineComponent, ref, onMounted, onUnmounted } from 'vue'

export default defineComponent({
    props: {
        items: {
            type: Array,
            required: true
        },
    },

    setup() {
        const showSocialDropdown = ref(false)
        const imgHold = ref(null)
        const dropdownRef = ref(null)

        onMounted(() => {
            // Закрываем меню при клике вне компонента
            document.addEventListener('click', handleClickOutside)
        })

        onUnmounted(() => {
            document.removeEventListener('click', handleClickOutside)
        })

        const handleClickOutside = (event) => {
            if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
                showSocialDropdown.value = false
            }
        }

        const toggleDropdown = (event) => {
            event.stopPropagation()
            showSocialDropdown.value = !showSocialDropdown.value
        }

        const handleItemClick = (child) => {
            imgHold.value = child.icon
            // Не закрываем меню при выборе иконки
        }

        return {
            showSocialDropdown,
            imgHold,
            dropdownRef,
            toggleDropdown,
            handleItemClick
        }
    },
})
</script>

<template>
    <div class="dropdown-social-container" ref="dropdownRef">
        <button 
            class="dropdown-social-button"
            @click="toggleDropdown"
        > 
            <img width="24" :src="imgHold || items[0]?.icon || '/svg/social/WhatsApp.svg'" alt="Социальные сети">
        </button>
        
        <transition name="dropdown-fade">
            <div v-show="showSocialDropdown" class="dropdown-social-menu">
                <NuxtLink 
                    v-for="child in items"
                    :key="child.to"
                    :to="child.to"
                    class="dropdown-social-item"
                    @click="handleItemClick(child)"
                >
                    <img width="24" :src="child.icon" :alt="child.title || 'Social icon'">
                    <span v-if="child.title" class="dropdown-social-text">{{ child.title }}</span>
                </NuxtLink>
            </div>
        </transition>
    </div>
</template>

<style scoped>
/* Весь CSS остаётся без изменений */
.dropdown-social-container {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
}

.dropdown-social-button {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: var(--header-btn-size, 42px);
    height: var(--header-btn-size, 42px);
    padding: 0.5rem;
    border: none;
    background: var(--header-btn-background, rgba(0, 0, 0, 0.02));
    border-radius: var(--header-btn-radius, 0.75rem);
    color: var(--header-btn-color, #666);
    cursor: pointer;
    transition: all 0.2s ease;
    border: var(--header-btn-border, 1px solid rgba(0, 0, 0, 0.05));
}

.dropdown-social-button:hover {
    background: var(--header-btn-hover-background, rgba(0, 0, 0, 0.04));
    color: var(--header-btn-hover-color, #1a1a1a);
}

.dropdown-social-menu {
    position: absolute;
    top: 100%;
    margin-top: 0.5rem;
    background: var(--dropdown-social-background, white);
    border-radius: 1rem;
    box-shadow: var(--dropdown-social-shadow, 0 10px 40px rgba(0, 0, 0, 0.15));
    border: var(--dropdown-social-border, 1px solid rgba(0, 0, 0, 0.08));
    z-index: 1001;
}

.dropdown-social-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 0.75rem;
    text-decoration: none;
    color: var(--dropdown-social-item-color, #666);
    border-radius: 0.75rem;
    transition: all 0.2s ease;
    border: none;
    background: none;
    width: 100%;
    text-align: left;
    cursor: pointer;
}

.dropdown-social-item:hover {
    background: var(--dropdown-social-item-hover-background, rgba(44, 85, 48, 0.05));
    color: var(--dropdown-social-item-hover-color, #1a1a1a);
}

.dropdown-social-text {
    font-size: 0.875rem;
    font-weight: 500;
    white-space: nowrap;
}

.dropdown-fade-enter-active,
.dropdown-fade-leave-active {
    transition: all 0.3s ease;
}

.dropdown-fade-enter-from,
.dropdown-fade-leave-to {
    opacity: 0;
    transform: translateY(-10px);
}

/* Адаптивность */
@media (max-width: 768px) {    
    .dropdown-social-item {
        padding: 0.5rem 0.75rem;
        gap: 0.5rem;
    }
}
</style>