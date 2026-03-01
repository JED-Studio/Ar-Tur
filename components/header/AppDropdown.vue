<script>
import { defineComponent } from 'vue'

export default defineComponent({
    props: {
        items: {
            type: Object,
            required: true
        },
        isVisible: {
            type: Boolean,
            required: true
        }
    },
})
</script>

<template>
    <transition name="dropdown-fade">
        <div v-if="isVisible" class="dropdown-menu">
            <NuxtLink 
                v-for="child in items"
                :key="child.to"
                :to="child.to"
                class="dropdown-item"
            >
                <div class="dropdown-icon">{{ child.icon }}</div>
                <div class="dropdown-content">
                    <span class="dropdown-title">{{ child.title }}</span>
                    <span class="dropdown-desc">{{ child.description }}</span>
                </div>
            </NuxtLink>
        </div>
    </transition>
</template>

<style scoped>
/* Выпадающее меню для десктопа */
.dropdown-menu {
    position: absolute;
    top: 100%;
    left: 0;
    margin-top: 0.5rem;
    min-width: 280px;
    background: var(--dropdown-background, white);
    border-radius: var(--dropdown-radius, 1rem);
    box-shadow: var(--dropdown-shadow, 0 10px 40px rgba(0, 0, 0, 0.15));
    border: var(--dropdown-border, 1px solid rgba(0, 0, 0, 0.08));
    padding: var(--dropdown-padding, 0.5rem);
    z-index: 1001;
}

.dropdown-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: var(--dropdown-item-padding, 1rem);
    text-decoration: none;
    color: var(--dropdown-item-color, #666);
    border-radius: var(--dropdown-item-radius, 0.75rem);
    transition: all 0.2s ease;
    border: none;
    background: none;
    width: 100%;
    text-align: left;
    cursor: pointer;
}

.dropdown-item:hover{
    background: var(--nav-item-hover-background, rgba(255, 255, 255, 0.8));    
}

.dropdown-icon {
    font-size: 1.5rem;
    flex-shrink: 0;
    color: var(--dropdown-icon-color, #666);
}

.dropdown-content {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.dropdown-title {
  
    color: var(--dropdown-title-color, #1a1a1a);
}

.dropdown-item:hover .dropdown-title {
    color: #00ce62;
}

.dropdown-desc {
    font-size: 0.8rem;
    color: var(--dropdown-desc-color, #888);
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
</style>