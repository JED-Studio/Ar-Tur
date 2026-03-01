<template>
  <section class="contacts-section" id="contacts">
    <div class="app-container">
      <div class="contacts-wrapper">
       

        <!-- Основное содержание -->
        <div class="contacts-grid">
          <!-- Левая колонка: Контактная информация -->
          <div class="contact-info">
            <!-- Телефон -->
            <div class="contact-card" @click="copyToClipboard('+79285191771', 'phone')">
              <div class="contact-icon-wrapper">
                <div class="contact-icon phone-icon">
                  <span>📞</span>
                </div>
              </div>
              <div class="contact-content">
                <h3 class="contact-title">Телефон/WhatsApp</h3>
                <a href="tel:+79285191771" class="contact-value">
                  +7 (928) 519-17-71
                </a>
                <p class="contact-description">
                  Звоните в любое время, мы всегда на связи
                </p>
                <div class="contact-actions">
                  <a href="tel:+79285191771" class="action-btn call-btn">
                    <span class="btn-icon">📞</span>
                    Позвонить
                  </a>
                  <a href="https://wa.me/79285191771" target="_blank" class="action-btn whatsapp-btn">
                    <span class="btn-icon">💬</span>
                    WhatsApp
                  </a>
                </div>
              </div>
              <div class="copy-indicator" v-if="copiedField === 'phone'">
                ✓ Скопировано
              </div>
            </div>

            <!-- Адрес -->
            <div class="contact-card" @click="copyToClipboard('Республика Дагестан, Дербент, ул. Гейдара Алиева', 'address')">
              <div class="contact-icon-wrapper">
                <div class="contact-icon location-icon">
                  <span>📍</span>
                </div>
              </div>
              <div class="contact-content">
                <h3 class="contact-title">Адрес</h3>
                <div class="contact-value">
                  Республика Дагестан<br>
                  Дербент, ул. Гейдара Алиева
                </div>
                <p class="contact-description">
                  Наш офис расположен в историческом центре Дербента
                </p>
                <div class="contact-actions">
                  <a 
                    href="https://yandex.ru/maps/?text=Республика+Дагестан,+Дербент,+ул.+Гейдара+Алиева" 
                    target="_blank" 
                    class="action-btn map-btn"
                  >
                    <span class="btn-icon">🗺️</span>
                    Открыть карту
                  </a>
                </div>
              </div>
              <div class="copy-indicator" v-if="copiedField === 'address'">
                ✓ Скопировано
              </div>
            </div>

            <!-- Время работы -->
            <div class="contact-card" @click="copyToClipboard('Ежедневно с 9:00 до 21:00', 'time')">
              <div class="contact-icon-wrapper">
                <div class="contact-icon time-icon">
                  <span>⏰</span>
                </div>
              </div>
              <div class="contact-content">
                <h3 class="contact-title">Время работы</h3>
                <div class="contact-value">
                  Ежедневно 9:00-21:00
                </div>
                <p class="contact-description">
                  Принимаем заявки и консультируем без выходных
                </p>
                <div class="current-status">
                  <div class="status-label">Сейчас:</div>
                  <div class="status-value" :class="{'status-open': isOpenNow, 'status-closed': !isOpenNow}">
                    {{ isOpenNow ? 'Открыто' : 'Закрыто' }}
                    <span class="status-dot" :class="{'dot-open': isOpenNow, 'dot-closed': !isOpenNow}"></span>
                  </div>
                </div>
              </div>
              <div class="copy-indicator" v-if="copiedField === 'time'">
                ✓ Скопировано
              </div>
            </div>
          </div>

          <!-- Правая колонка: Социальные сети -->
          <div class="social-section">
            <div class="social-card">
              <h3 class="social-title">Мы в соцсетях</h3>
              <p class="social-subtitle">Подписывайтесь на новости и акции</p>
              
              <div class="social-links">
                <a href="https://vk.com/artur_travel05" target="_blank" class="social-link vk">
                  <div class="social-icon">
                    <img src="/svg/social/VK.svg" alt="VK">
                  </div>
                  <span class="social-name">ВКонтакте</span>
                  <span class="social-arrow">→</span>
                </a>
                
                <a href="https://t.me/+79285191771" target="_blank" class="social-link telegram">
                  <div class="social-icon">
                    <img src="/svg/social/Telegram.svg" alt="Telegram">
                  </div>
                  <span class="social-name">Telegram</span>
                  <span class="social-arrow">→</span>
                </a>
                
                <a href="https://www.instagram.com/ar_tur_travel?igsh=MXdyb3FwdGp5YTE3cw%3D%3D&utm_source=qr" target="_blank" class="social-link instagram">
                  <div class="social-icon">
                    <img src="/svg/social/Instagram.svg" alt="Instagram">
                  </div>
                  <span class="social-name">Instagram</span>
                  <span class="social-arrow">→</span>
                </a>
                
                <a href="https://www.avito.ru/brands/00807229bc3a524cc58efd4bacb574ab/all/predlozheniya_uslug?sellerId=7d3e8917136062cb9ae419bf79581e2f" target="_blank" class="social-link avito">
                  <div class="social-icon">
                    <img src="/svg/social/avito.svg" alt="Avito">
                  </div>
                  <span class="social-name">Авито</span>
                  <span class="social-arrow">→</span>
                </a>
              </div>
            </div>

            <!-- Быстрая связь -->
            <div class="quick-contact">
              <h3 class="quick-title">Быстрая связь</h3>
              <p class="quick-subtitle">Отправьте нам сообщение прямо сейчас</p>
              
              <div class="quick-buttons">
                <a href="https://wa.me/79285191771" target="_blank" class="quick-btn whatsapp-quick">
                  <span class="quick-icon">💬</span>
                  <div class="quick-content">
                    <div class="quick-text">WhatsApp</div>
                    <div class="quick-hint">Ответим за 5 минут</div>
                  </div>
                  <span class="quick-arrow">→</span>
                </a>
                
                <a href="https://t.me/+79285191771" target="_blank" class="quick-btn telegram-quick">
                  <span class="quick-icon">📱</span>
                  <div class="quick-content">
                    <div class="quick-text">Telegram</div>
                    <div class="quick-hint">Напишите нам</div>
                  </div>
                  <span class="quick-arrow">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Карта -->
        <div class="map-section">
          <div class="map-placeholder">
            <div class="map-overlay">
              <div class="map-info">
                <h3 class="map-title">Как нас найти</h3>
                <p class="map-address">Республика Дагестан, Дербент, ул. Гейдара Алиева</p>
                <a 
                  href="https://yandex.ru/maps/?text=Республика+Дагестан,+Дербент,+ул.+Гейдара+Алиева" 
                  target="_blank" 
                  class="map-btn"
                >
                  <span class="map-icon">🗺️</span>
                  Открыть в Яндекс.Картах
                </a>
              </div>
            </div>
            <div class="map-image">
              <!-- Здесь будет карта -->
              <div class="map-fallback">
                <span class="map-emoji">🗺️</span>
                <p>Карта будет загружена здесь</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { ref, computed, onMounted, onUnmounted } from 'vue'

export default {
  name: 'AppContacts',
  setup() {
    const copiedField = ref(null)
    const currentTime = ref(new Date())
    let timeInterval = null

    // Проверка времени работы
    const isOpenNow = computed(() => {
      const hours = currentTime.value.getHours()
      const day = currentTime.value.getDay() // 0 - воскресенье, 1 - понедельник и т.д.
      
      // Работаем ежедневно с 9:00 до 21:00
      return hours >= 9 && hours < 21
    })

    const copyToClipboard = async (text, field) => {
      try {
        await navigator.clipboard.writeText(text)
        copiedField.value = field
        
        // Сбрасываем через 2 секунды
        setTimeout(() => {
          copiedField.value = null
        }, 2000)
      } catch (err) {
        console.error('Ошибка копирования: ', err)
        // Альтернативный способ для старых браузеров
        const textArea = document.createElement('textarea')
        textArea.value = text
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand('copy')
        document.body.removeChild(textArea)
        
        copiedField.value = field
        setTimeout(() => {
          copiedField.value = null
        }, 2000)
      }
    }

    // Обновляем текущее время
    onMounted(() => {
      timeInterval = setInterval(() => {
        currentTime.value = new Date()
      }, 60000) // Обновляем каждую минуту
    })

    onUnmounted(() => {
      if (timeInterval) {
        clearInterval(timeInterval)
      }
    })

    return {
      copiedField,
      isOpenNow,
      copyToClipboard
    }
  }
}
</script>

<style scoped>
.contacts-section {
  
}



.contacts-wrapper {
  margin-bottom: 100px;
}




/* Сетка контактов */
.contacts-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  margin-bottom: 50px;
}

@media (max-width: 1024px) {
  .contacts-grid {
    grid-template-columns: 1fr;
  }
}

/* Контактные карточки */
.contact-info {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.contact-card {
  background: var(--background-color-secondary);
  border-radius: 20px;
  padding: 25px;
  border: 1px solid var(--card-border-color);
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.contact-card:hover {
  transform: translateY(-5px);
  border-color: #00ce62;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}



.contact-icon-wrapper {
  margin-bottom: 20px;
}

.contact-icon {
  width: 70px;
  height: 70px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  transition: all 0.3s ease;
}

.phone-icon {
  background: linear-gradient(135deg, #00a854, #008c46);
  color: white;
}

.location-icon {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
}

.time-icon {
  background: linear-gradient(135deg, #ff6b6b, #ff5252);
  color: white;
}


.contact-content {
  position: relative;
}

.contact-title {
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--text-color-tertiary);
  margin-bottom: 10px;
}

.contact-value {
  font-size: 1.4rem;
  font-weight: 700;
  color: #00a854;
  margin-bottom: 15px;
  line-height: 1.3;
  text-decoration: none;
  transition: color 0.3s ease;
}

a.contact-value:hover {
  color: #008c46;
}

.contact-description {
  font-size: 0.95rem;
  color: var(--text-color-secondary);
  line-height: 1.6;
  margin-bottom: 20px;
}

/* Действия */
.contact-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 12px;
  font-weight: 600;
  text-decoration: none;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.call-btn {
  background: #00a854;
  color: white;
}

.call-btn:hover {
  background: #008c46;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 168, 84, 0.3);
}

.whatsapp-btn {
  background: #25D366;
  color: white;
}

.whatsapp-btn:hover {
  background: #1da851;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(37, 211, 102, 0.3);
}

.map-btn {
  background: #ff6b6b;
  color: white;
}

.map-btn:hover {
  background: #ff5252;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(255, 107, 107, 0.3);
}

.btn-icon {
  font-size: 1.1rem;
}

/* Текущий статус */
.current-status {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 20px;
  padding: 15px;
  background: var(--background-color-tertiary);
  border-radius: 12px;
  border: 1px solid var(--card-border-color);
}

.status-label {
  font-weight: 600;
  color: var(--text-color-secondary);
}

.status-value {
  font-weight: 700;
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  gap: 8px;
}

.status-open {
  color: #00a854;
}

.status-closed {
  color: #ff6b6b;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.dot-open {
  background: #00a854;
  animation: pulse 2s infinite;
}

.dot-closed {
  background: #ff6b6b;
}

@keyframes pulse {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.2);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

/* Индикатор копирования */
.copy-indicator {
  position: absolute;
  top: 20px;
  right: 20px;
  background: #00a854;
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Социальные сети */
.social-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.social-card {
  background: var(--background-color-secondary);
  border-radius: 20px;
  padding: 30px;
  border: 1px solid var(--card-border-color);
}

.social-title {
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--text-color-tertiary);
  margin-bottom: 8px;
}

.social-subtitle {
  font-size: 0.95rem;
  color: var(--text-color-secondary);
  margin-bottom: 25px;
}

.social-links {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.social-link {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px 20px;
  border-radius: 15px;
  text-decoration: none;
  background: var(--background-color-tertiary);
  border: 1px solid var(--card-border-color);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.social-link:hover {
  transform: translateX(5px);
  border-color: #00ce62;
  background: rgba(0, 206, 98, 0.05);
}

.social-link::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: linear-gradient(to bottom, #00ce62, #00a854);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.social-link:hover::before {
  opacity: 1;
}

.social-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--background-color-secondary);
  border: 1px solid var(--card-border-color);
}

.social-icon img {
  width: 24px;
  height: 24px;
}

.social-name {
  flex: 1;
  font-weight: 600;
  color: var(--text-color-tertiary);
  font-size: 0.95rem;
}

.social-arrow {
  color: #00ce62;
  font-size: 1.2rem;
  transition: transform 0.3s ease;
}

.social-link:hover .social-arrow {
  transform: translateX(3px);
}

/* Быстрая связь */
.quick-contact {
  background: linear-gradient(135deg, #00ce62, #00a854);
  border-radius: 20px;
  padding: 30px;
  color: white;
}

.quick-title {
  font-size: 1.4rem;
  font-weight: 600;
  margin-bottom: 8px;
}

.quick-subtitle {
  font-size: 0.95rem;
  opacity: 0.9;
  margin-bottom: 25px;
}

.quick-buttons {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.quick-btn {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  text-decoration: none;
  color: white;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.quick-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
}

.quick-icon {
  font-size: 1.8rem;
}

.quick-content {
  flex: 1;
}

.quick-text {
  font-weight: 600;
  font-size: 1.1rem;
  margin-bottom: 4px;
}

.quick-hint {
  font-size: 0.85rem;
  opacity: 0.8;
}

.quick-arrow {
  font-size: 1.2rem;
  transition: transform 0.3s ease;
}

.quick-btn:hover .quick-arrow {
  transform: translateX(5px);
}

/* Карта */
.map-section {
  margin-top: 40px;
}

.map-placeholder {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  height: 300px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.map-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(0, 206, 98, 0.9), rgba(0, 168, 84, 0.9));
  z-index: 2;
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.map-info {
  max-width: 500px;
}

.map-title {
  font-size: 1.8rem;
  font-weight: 700;
  color: white;
  margin-bottom: 15px;
}

.map-address {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 25px;
  line-height: 1.5;
}

.map-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 15px 25px;
  background: white;
  color: #00a854;
  border-radius: 12px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.map-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  background: #00a854;
  color: white;
  border-color: white;
}

.map-icon {
  font-size: 1.2rem;
}

.map-image {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
}

.map-fallback {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
}

.map-emoji {
  font-size: 4rem;
  margin-bottom: 20px;
  opacity: 0.3;
}

.map-fallback p {
  font-size: 1rem;
  opacity: 0.5;
}

/* Адаптивность */
@media (max-width: 768px) {

  
  .section-title {
    font-size: 2rem;
  }
  
  .contacts-header {
    margin-bottom: 40px;
  }
  
  .contact-card {
    padding: 20px;
  }
  
  .contact-icon {
    width: 60px;
    height: 60px;
    font-size: 1.8rem;
  }
  
  .contact-value {
    font-size: 1.2rem;
  }
  
  .contact-actions {
    flex-direction: column;
  }
  
  .action-btn {
    width: 100%;
    justify-content: center;
  }
  
  .quick-btn {
    padding: 15px;
  }
  
  .map-overlay {
    padding: 20px;
  }
  
  .map-title {
    font-size: 1.5rem;
  }
}

@media (max-width: 480px) {
  
  
  .section-title {
    font-size: 1.7rem;
  }
  
  .section-subtitle {
    font-size: 1rem;
  }
  
  .contact-title {
    font-size: 1.2rem;
  }
  
  .current-status {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .social-card {
    padding: 20px;
  }
  
  .quick-contact {
    padding: 20px;
  }
}
</style>