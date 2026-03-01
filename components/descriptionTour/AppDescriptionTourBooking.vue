<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
    props: {
        tour: {
            type: Object,
            required: true
        }
    },
    setup(props) {
        const showModal = ref(false)
        
        const openBookingModal = () => {
            showModal.value = true
        }
        
        const closeBookingModal = () => {
            showModal.value = false
        }
        
        return {
            showModal,
            openBookingModal,
            closeBookingModal
        }
    }
})
</script>

<template>
    <section class="quick-booking">
        <div class="booking-card">
            <div class="price-section">
                <div class="price-main">{{ tour.price }}</div>
                <div class="price-note">за человека</div>
            </div>
            <button class="book-now-btn" @click="openBookingModal">
                🎯 Забронировать тур
            </button>
        </div>
        <AppModalWindow 
            v-if="showModal"
            @close="closeBookingModal"
            :currentMaxWidth = "600"
            :currentMaxHeight = "90"
            :currentWidth = "100"
            :currentHeight = "100"
            :currentPadding = "40"
      >
        <app-booking-modal
        />
        
        </AppModalWindow>
    </section>
</template>

<style scoped>
/* Существующие стили остаются без изменений */
.quick-booking {
    margin-bottom: 24px;
}

.booking-card {
    background: var(--background-color-secondary);
    border-radius: 20px;
    padding: 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border: 1px solid var(--card-border-color);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.price-section {
    text-align: center;
}

.price-main {
    font-size: 2rem;
    font-weight: 700;
    color: #00ce62;
}

.price-note {
    font-size: 0.9rem;
    color: var(--text-color-secondary);
}

.book-now-btn {
    background: #00ce62;
    color: white;
    border: none;
    padding: 16px 32px;
    border-radius: 16px;
    font-size: 1.1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
}

.book-now-btn:hover {
    background: #00b854;
}

.book-now-btn:active {
    transform: scale(0.95);
}

@media (max-width: 768px) {
    .booking-card {
        flex-direction: column;
        gap: 20px;
        text-align: center;
    }
}
</style>