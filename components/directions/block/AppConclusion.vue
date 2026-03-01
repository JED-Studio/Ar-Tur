<template>
    <!-- Заключение -->
    <section class="app-conclusion__section">
      <div class="app-container">
        <div class="app-conclusion__content">
          <h2 class="app-conclusion__title">Махачкала ждет вас!</h2>
          <p class="app-conclusion__text">
            Город контрастов, где древние традиции встречаются с современностью, 
            а горные пейзажи обрамляют морской берег. Махачкала — это не просто точка 
            на карте, это место, где каждый найдет что-то свое: от исторических 
            открытий до гастрономических удовольствий, от активного отдыха до 
            спокойного созерцания красот природы.
          </p>
          <div class="app-conclusion__cta-buttons">
            <button class="app-conclusion__cta-button app-conclusion__primary" @click="handleBookTour">
              Забронировать тур
            </button>
            <button class="app-conclusion__cta-button app-conclusion__secondary" @click="handleDownloadGuide">
              Скачать путеводитель
            </button>
          </div>
        </div>
      </div>
    </section>
</template>

<style scoped>

/* Заключение */
.app-conclusion__section {
  padding: 5rem 0;
  background: linear-gradient(135deg, #2c5530 0%, #1e3a23 100%);
  color: white;
}

.app-conclusion__title {
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 2rem;
  color: white;
}

.app-conclusion__text {
  font-size: 1.1rem;
  line-height: 1.8;
  max-width: 800px;
  margin: 0 auto 3rem;
  text-align: center;
  opacity: 0.9;
}

.app-conclusion__cta-buttons {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 2rem;
}

.app-conclusion__cta-button {
  padding: 1rem 2rem;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.app-conclusion__cta-button.primary {
  background: #00ce62;
  color: white;
}

.app-conclusion__cta-button.app-conclusion__primary:hover {
  background: #00b854;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 206, 98, 0.3);
}

.app-conclusion__cta-button.app-conclusion__secondary {
  background: transparent;
  color: white;
  border: 2px solid white;
}

.app-conclusion__cta-button.app-conclusion__secondary:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}
</style>