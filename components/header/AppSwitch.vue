<template>
    <div class="switch" @click="toggleTheme" >
           <span v-if="theme === 'dark'"><img src="/public/svg/switch/sun.svg" alt=""></span>
        <span v-else><img src="/public/svg/switch/moon.svg" alt=""></span>
    </div>
</template>

<script setup>

import { ref, onMounted } from 'vue'

const theme = ref('dark')


const initTheme = () => {
  if (process.client) {
    const fromWindow = window.__INITIAL_THEME__
    const fromLocalStorage = localStorage.getItem('theme')
    
    theme.value = fromWindow || fromLocalStorage || 'dark'
    
    applyTheme(theme.value)
  }
}


const applyTheme = (themeName) => {
  if (process.client) {
    const root = document.documentElement
    root.classList.remove('light-theme', 'dark-theme')
    root.classList.add(themeName + '-theme')
    localStorage.setItem('theme', themeName)
  }
}

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
  applyTheme(theme.value)
}


onMounted(() => {
  initTheme()
})
</script>

<style scoped>
.switch {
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

.switch:hover {
    background: var(--header-btn-hover-background, rgba(0, 0, 0, 0.04));
    color: var(--header-btn-hover-color, #1a1a1a);
  
}

.switch span{
  width: 22px;
  height: 22px;
}

span img{
  width: 100%;
  height: 100%;
}

.switch:active {
    transform: scale(0.95);
}

</style>