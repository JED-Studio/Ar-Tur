<template>
            <section class="dates-section">
                <h2>📆 Ближайшие даты</h2>
                <div class="dates-list">
                    <div 
                        v-for="date in tour.dates" 
                        :key="date.id"
                        class="date-card"
                        :class="{ 'date-card--available': date.available }"
                    >
                        <div class="date-info">
                            <div class="date-range">{{ date.range }}</div>
                            <div class="date-duration">{{ date.duration }}</div>
                            <div class="date-spots" v-if="date.available">
                                ✅ {{ date.spots }} мест
                            </div>
                            <div class="date-spots" v-else>
                                ❌ Завершен
                            </div>
                        </div>
                        <div class="date-price">{{ date.price }}</div>
                    </div>
                </div>
            </section>

            <!-- Плавающая кнопка бронирования 
        <div class="floating-booking">
            <button class="floating-book-btn" @click="showBookingModal = true">
                🎯 Забронировать за {{ tour.price }}
            </button>
        </div>-->

        <!-- Модальное окно бронирования -->
        <div v-if="showBookingModal" class="booking-modal" @click="showBookingModal = false">
            <div class="modal-content" @click.stop>
                <button class="modal-close" @click="showBookingModal = false">✕</button>
                <h3>Бронирование тура "{{ tour.title }}"</h3>
                <div class="booking-form">
                    <div class="form-group">
                        <label>Выберите дату:</label>
                        <select class="form-select">
                            <option 
                                v-for="date in availableDates" 
                                :key="date.id"
                                :value="date.id"
                            >
                                {{ date.range }} - {{ date.price }} ({{ date.spots }} мест)
                            </option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Количество человек:</label>
                        <input type="number" class="form-input" min="1" max="10" value="1">
                    </div>
                    <button class="submit-booking-btn" @click="submitBooking">
                        ✅ Подтвердить бронирование
                    </button>
                </div>
            </div>
        </div>
        
</template>

<style>

    

/* Даты туров */
.dates-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.date-card {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    background: #f8f9fa;
    border-radius: 16px;
    border: 2px solid transparent;
    transition: all 0.2s;
}

.date-card--available {
    border-color: #2c5530;
    background: white;
}

.date-range {
    font-weight: 600;
    color: #333;
    margin-bottom: 4px;
}

.date-duration {
    font-size: 0.9rem;
    color: #666;
}

.date-spots {
    font-size: 0.8rem;
}

.date-price {
    font-size: 1.2rem;
    font-weight: 700;
    color: #2c5530;
}



/* Плавающая кнопка */
.floating-booking {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: white;
    padding: 16px;
    box-shadow: 0 -2px 20px rgba(0, 0, 0, 0.1);
    z-index: 100;
}

.floating-book-btn {
    width: 100%;
    background: #d4a574;
    color: white;
    border: none;
    padding: 18px;
    border-radius: 16px;
    font-size: 1.1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
}

.floating-book-btn:active {
    transform: scale(0.98);
}

/* Модальное окно */
.booking-modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    padding: 20px;
}

.modal-content {
    background: white;
    border-radius: 24px;
    padding: 24px;
    max-width: 500px;
    width: 100%;
    position: relative;
    max-height: 80vh;
    overflow-y: auto;
}

.modal-close {
    position: absolute;
    top: 20px;
    right: 20px;
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #666;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.modal-close:active {
    background: #f8f9fa;
}

.modal-content h3 {
    font-size: 1.4rem;
    font-weight: 700;
    color: #2c5530;
    margin-bottom: 24px;
    padding-right: 40px;
}

.booking-form {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.form-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.form-group label {
    font-weight: 500;
    color: #333;
}

.form-select,
.form-input {
    padding: 12px 16px;
    border: 2px solid #e9ecef;
    border-radius: 12px;
    font-size: 1rem;
    transition: border-color 0.2s;
}

.form-select:focus,
.form-input:focus {
    outline: none;
    border-color: #2c5530;
}

.submit-booking-btn {
    background: #2c5530;
    color: white;
    border: none;
    padding: 16px;
    border-radius: 12px;
    font-size: 1.1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    margin-top: 12px;
}

.submit-booking-btn:active {
    background: #1e3a23;
    transform: scale(0.98);
}



</style>