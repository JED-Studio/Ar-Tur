<template>
  <div class="app-block-header__container">
    <div class="app-block-header__header">
      <div class="header-content">
        <!-- Декоративный элемент слева -->
        <div class="decoration-left"></div>
        
        <!-- Основной заголовок -->
        <div class="title-wrapper">
          <h2 class="app-block-header__title">{{ title }}</h2>
          <div class="title-underline"></div>
        </div>
        
        <!-- Декоративный элемент справа -->
        <div class="decoration-right"></div>
      </div>
      
      <!-- Подзаголовок -->
      <p class="app-block-header__subtitle">
        {{ subtitle }}
      </p>
    </div>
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
        subtitle: {
            type: String,
            required: true
        }
    }
})
</script>

<style scoped>
.app-block-header__container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
}

.app-block-header__header {
  text-align: center;
  margin-bottom: 40px;
  padding: 30px 0;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-bottom: 15px;
}

.decoration-left,
.decoration-right {
  flex: 1;
  max-width: 100px;
  height: 3px;
  background: linear-gradient(90deg, transparent, #00ce62);
  border-radius: 2px;
  opacity: 0.7;
}

.decoration-right {
  background: linear-gradient(90deg, #00ce62, transparent);
}

.title-wrapper {
  position: relative;
  padding: 0 20px;
}

.app-block-header__title {
  font-family: 'FuturaRoundBold', sans-serif;
  font-size: 2.2rem;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 1px;
  background: linear-gradient(135deg, #00ce62 0%, #009e49 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  position: relative;
  z-index: 1;
}

.title-underline {
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 4px;
  background: linear-gradient(90deg, #00ce62, #8be8c4);
  border-radius: 2px;
}

.app-block-header__subtitle {
  font-size: 1.2rem;
  color: #666;
  margin: 20px 0 0 0;
  font-weight: 400;
  letter-spacing: 0.3px;
  line-height: 1.6; 
  font-style: italic;
}
</style>