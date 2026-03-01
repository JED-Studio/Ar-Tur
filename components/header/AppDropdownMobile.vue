<script>
import { defineComponent } from 'vue'

export default defineComponent({
    props: {
        items: {
            type: Object,
            required: true
        },
        isOpen: {
            type: Boolean,
            required: true
        }
        
    },


      setup(props, { emit }) {
        const handleItemClick = () => {
            // Эмитим событие при клике на любой пункт меню
            emit('close')
        }
        
        return {
            handleItemClick
        }
    },
})
</script>


<template>
     <div v-if="isOpen" class="dropdown-menu" >
        <NuxtLink
            v-for="child in items"
            :key="child.to"
            :to="child.to"
            @click="handleItemClick"
            class="dropdown-item"
        >
            <div class="dropdown-icon">{{ child.icon }}</div>
                <div class="dropdown-content">
                    <span class="dropdown-title">{{ child.title }}</span>
                    <span class="dropdown-desc">{{ child.description }}</span>
                </div>
        </NuxtLink>
    </div>
</template>

<style scoped>
/* Выпадающее меню для десктопа */
.dropdown-menu {
    margin-top: 0.5rem;
}

.dropdown-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
    text-decoration: none;
    color: #666;
    border-radius: 0.75rem;
    transition: all 0.2s ease;
    border: none;
    background: none;
    width: 100%;
    text-align: left;
    cursor: pointer;
}

.dropdown-item:hover {
    background: var(--nav-item-hover-background, rgba(255, 255, 255, 0.8));
}


.dropdown-icon {
    font-size: 1.5rem;
    flex-shrink: 0;
}

.dropdown-content {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.dropdown-title {
    color: var(--nav-item-color, var(--text-color-secondary));
    font-weight: 500;
}

.dropdown-item:hover .dropdown-title {
    color:  #00ce62;
}

.dropdown-desc {
    font-size: 0.8rem;
    color: #888;
}

</style>