<template>
     <div class="app-block-header__header" :style="{'margin-bottom': `${indent}px`}">
                    <h2 class="app-block-header__title">{{ title }}</h2>
                    <NuxtLink :to="to" class="app-block-header__see-all-btn" :aria-label="seeAllLabel">{{ seeAll }}</NuxtLink>
                </div>
</template>

<script>
import { defineComponent } from 'vue';

export default defineComponent({
    props: {
        title: {
            type: String,
            required: true
        },
        seeAll: {
            type: String,
            required: true
        },
        seeAllLabel: { 
            type: String, 
            default: '' 
        },
        to: {
            type: String,
            required: true
        },
        indent: {
            type: Number,
            default: 20
        }
    }
})
</script>

<style scoped>

.app-block-header__header {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;

}

.app-block-header__title {
    font-family: 'FuturaRoundBold', sans-serif;
    font-size: 1.5rem;
    font-weight: 700;
    color: #00ce62;
    margin: 0;
}

.app-block-header__see-all-btn {
    font-family: 'FuturaRoundBold', sans-serif;
    background: none;
    border: none;
    color: #00ce62;
    font-weight: 500;
    cursor: pointer;
    font-size: 0.9rem;
    padding: 8px 16px;
    border-radius: 20px;
    transition: background-color 0.2s;
}
</style>