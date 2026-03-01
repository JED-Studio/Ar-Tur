<script>
import { defineComponent } from 'vue'

export default defineComponent({
    props: {
        tour: {
            type: Object,
            required: true
        }
    },

    
    
})
</script>

<template>
    <div class="tour-detail-page">
 

            <!-- Галерея тура -->
        <AppDescriptionTourGallery :tour="tour" />

            <!-- Основной контент -->
        <main class="tour-detail-content">
            <!-- Быстрое бронирование -->
           
            <AppDescriptionTourBooking :tour="tour" />

            <!-- Описание тура -->

            <AppDescriptionTourInfo :tour="tour" />

            <!-- Программа по дням -->
            
            <AppDescriptionTourItinerary :tour="tour" />

            <!-- Включено в стоимость -->
            
            <AppDescriptionTourIncluded :tour="tour" />

            <!-- Дополнительные услуги -->

            <AppDescriptionTourExtras />
        </main>

    </div>
</template>



<style>
.tour-detail-page {
    min-height: 100vh;
    padding-bottom: 80px;
}

/* Основной контент */
.tour-detail-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 16px;
}

/* Секции */
.tour-description,
.itinerary-section,
.included-section,
.extras-section,
.dates-section {
    background: white;
    border-radius: 20px;
    padding: 24px;
    margin-bottom: 24px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.tour-description h2,
.itinerary-section h2,
.included-section h2,
.extras-section h2,
.dates-section h2 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #2c5530;
    margin-bottom: 20px;
}


@media (max-width: 480px) {
    
    .tour-detail-content {
        padding: 0 12px;
    }
    
    .tour-description,
    .itinerary-section,
    .included-section,
    .extras-section,
    .dates-section {
        padding: 20px;
    }
}
</style>