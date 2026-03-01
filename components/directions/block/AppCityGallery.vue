<template>
        <!-- Галерея -->
    <section class="gallery-section">
      <div class="app-container">
        <h2 class="section-title">Махачкала в фотографиях</h2>
        <div 
          class="gallery-container"
          @mouseenter="stopAutoPlay"
          @mouseleave="startAutoPlay"
        >
          <div class="gallery-slide">
            <img 
              :src="galleryImages[currentImageIndex].src" 
              :alt="galleryImages[currentImageIndex].alt"
              class="gallery-image"
            >
          </div>
          <button class="gallery-btn prev" @click="prevImage" aria-label="Предыдущее фото">
            <span>‹</span>
          </button>
          <button class="gallery-btn next" @click="nextImage" aria-label="Следующее фото">
            <span>›</span>
          </button>
          <div class="gallery-dots">
            <button
              v-for="(image, index) in galleryImages"
              :key="index"
              class="gallery-dot"
              :class="{ active: currentImageIndex === index }"
              @click="goToImage(index)"
              :aria-label="'Перейти к фото ' + (index + 1)"
            >
              •
            </button>
          </div>
          
          <div class="gallery-caption">
            {{ galleryImages[currentImageIndex].alt }}
          </div>
        </div>
      </div>
    </section>
</template>

<style scoped>
/* Галерея */
.gallery-section {
  padding: 5rem 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.gallery-section .section-title {
  color: white;
}

.gallery-container {
  max-width: 1000px;
  margin: 0 auto;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  position: relative;
}

.gallery-slide {
  height: 500px;
  position: relative;
}

.gallery-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.gallery-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.gallery-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-50%) scale(1.1);
}

.gallery-btn.prev {
  left: 20px;
}

.gallery-btn.next {
  right: 20px;
}

.gallery-dots {
  position: absolute;
  bottom: 50px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  gap: 10px;
}

.gallery-dot {
  background: rgba(255, 255, 255, 0.5);
  border: none;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  cursor: pointer;
  padding: 0;
  font-size: 0;
  transition: all 0.3s ease;
}

.gallery-dot:hover {
  background: rgba(255, 255, 255, 0.8);
}

.gallery-dot.active {
  background: #00ce62;
  transform: scale(1.2);
}

.gallery-caption {
  position: absolute;
  bottom: 20px;
  left: 0;
  right: 0;
  text-align: center;
  color: white;
  font-size: 1rem;
  padding: 0.5rem 1rem;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(5px);
}
</style>