<script>
import { defineComponent, ref } from 'vue'
import AppModalWindow from '../modal_window/AppModalWindow.vue'

export default defineComponent({
  components: { AppModalWindow },
  props: {
      limit: {
          type: Number,
          default: 0
      }
  },
  setup(props) {
    const showModal = ref(false)
    const currentImageIndex = ref(0)

    const gallery = ref([
      {
        id: 1,
        url: '/img/gallery/IMG_6180.jpg',
      },
      {
        id: 2,
        url: '/img/gallery/IMG_0202.png',
      },
      {
        id: 3,
        url: '/img/gallery/IMG_8589.jpg',
      },
      {
        id: 4,
        url: '/img/gallery/IMG_0476.jpg',
      },
      {
        id: 5,
        url: '/img/gallery/IMG_0475.jpg',
      },
      {
        id: 6,
        url: '/img/gallery/IMG_8569.jpg',
      },
      {
        id: 7,
        url: '/img/gallery/IMG_0052.jpg',
      },
      {
        id: 8,
        url: '/img/gallery/IMG_9945.jpg',
      },
      {
        id: 9,
        url: '/img/gallery/IMG_0040.jpg',
      },
      {
        id: 10,
        url: '/img/gallery/IMG_0922.jpg',
      },
      {
        id: 11,
        url: '/img/gallery/IMG_0429.jpg',
      },
      {
        id: 12,
        url: '/img/gallery/IMG_0118.jpg',
      },
      {
        id: 13,
        url: '/img/gallery/IMG_0436.jpg',
      },
      {
        id: 14,
        url: '/img/gallery/IMG_0518.jpg',
      },
      {
        id: 15,
        url: '/img/gallery/IMG_0550.jpg',
      },
      {
        id: 16,
        url: '/img/gallery/IMG_0340.jpg',
      },
      {
        id: 17,
        url: '/img/gallery/IMG_6166.jpg',
      },
      {
        id: 18,
        url: '/img/gallery/IMG_0176.jpg',
        type: 'mountains',
      },
      {
        id: 19,
        url: '/img/gallery/IMG_8592.jpg',
      },
      {
        id: 20,
        url: '/img/gallery/IMG_0532.jpg',
      },
      {
        id: 21,
        url: '/img/gallery/IMG_0468.jpg',
      },
      {
        id: 22,
        url: '/img/gallery/IMG_8586.jpg',
      },
      {
        id: 23,
        url: '/img/gallery/IMG_6165.jpg',
      },
      {
        id: 24,
        url: '/img/gallery/IMG_8589.jpg',
      },
    ])

      const displayedGallery = computed(() => {
      if (props.limit && props.limit > 0) {
        return gallery.value.slice(0, props.limit)
      }
      return gallery.value
    })

    const openModal = (index) => {
      currentImageIndex.value = index
      showModal.value = true
    }

    const nextImage = () => {
      currentImageIndex.value = (currentImageIndex.value + 1) % displayedGallery.value.length
    }

    const prevImage = () => {
      currentImageIndex.value = (currentImageIndex.value - 1 + displayedGallery.value.length) % displayedGallery.value.length
    }

    const closeModal = () => {
      showModal.value = false
    }

    // Обработка клавиш для навигации
    const handleKeydown = (event) => {
      if (!showModal.value) return
      
      if (event.key === 'ArrowRight') {
        nextImage()
      } else if (event.key === 'ArrowLeft') {
        prevImage()
      } else if (event.key === 'Escape') {
        closeModal()
      }
    }

    // Добавляем обработчик клавиш
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', handleKeydown)
    }

    return {
      gallery,
      displayedGallery,
      showModal,
      currentImageIndex,
      openModal,
      nextImage,
      prevImage,
      closeModal
    }
  },
})
</script>

<template>
  <div class="app-gallery__section">
    <div class="app-container">
      <div class="app-gallery">
        <div
          @click="openModal(index)"
          v-for="(item, index) in displayedGallery"
          :key="item.id"
          class="app-gallery__grid"
        >
           <NuxtImg 
                 :src="item.url"
                 quality="70"
                 width="150"
                 format="webp"
                 loading="lazy"
                 itemprop="contentUrl"
                 :alt="`Image ${item.id}`"
            />
        </div>
      </div>

      <app-modal-window v-if="showModal" @close="closeModal">
        <div class="modal-content">
          <button class="nav-button prev-button" @click="prevImage">
            ‹
          </button>
          
          <div class="modal-image-container">
            <NuxtImg 
                 :src="displayedGallery[currentImageIndex].url" 
                 class="modal-image"
                 quality="70"
                 height="600"
                 format="webp"
                 itemprop="contentUrl"
                 loading="lazy"
                 :alt="`Image ${displayedGallery[currentImageIndex].id}`"
            />
            <div class="image-counter">
              {{ currentImageIndex + 1 }} / {{ displayedGallery.length }}
            </div>
          </div>
          
          <button class="nav-button next-button" @click="nextImage">
            ›
          </button>
        </div>
      </app-modal-window>
    </div>
  </div>
</template>

<style scoped>

.app-gallery__section {
  margin-bottom: 100px;
}

.app-gallery {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

.app-gallery__grid {
  width: 100%;
  height: 300px;
  overflow: hidden;
  border-radius: 16px;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.app-gallery__grid:hover {
  transform: scale(1.03);
}

.app-gallery__grid img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.app-gallery__grid:hover img {
  transform: scale(1.1);
}

/* Стили для модального окна */
.modal-content {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 100%;
  height: 100%;
}

.modal-image-container {
  position: relative;
  max-width: 90vw;
  max-height: 90vh;
}

.modal-image {
  display: block;
  width: 100%;
  height: auto;
  max-height: 80vh;
  object-fit: contain;
  border-radius: 8px;
}

.nav-button {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: var(--background-color-secondary);
  border: 1px solid var(--card-border-color);
  border-radius: 12px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-color-secondary);
  font-size: 24px;
  cursor: pointer;
  z-index: 2;
  transition: all 0.2s ease;
}

.nav-button:hover {
  background: var(--background-color-tertiary);
  color: var(--nav-item-hover-color); 
  border-color: var(--card-border-hover-color);
}

.prev-button {
  left: 20px;
}

.next-button {
  right: 20px;
}

.image-counter {
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  color: white;
  background: rgba(0, 0, 0, 0.7);
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 14px;
}

@media (max-width: 1024px) {
  .app-gallery {
    grid-template-columns: repeat(4, 1fr);
  }
}


/* Адаптивность для мобильных устройств */
@media (max-width: 768px) {
  .app-gallery {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .app-gallery__grid {
    height: 300px;
  }
  
  .nav-button {
    width: 40px;
    height: 40px;
    font-size: 20px;
  }
  
  .prev-button {
    left: 10px;
  }
  
  .next-button {
    right: 10px;
  }
}

@media (max-width: 480px) {
  .app-gallery {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .app-gallery__grid {
    height: 300px;
  }
}
</style>