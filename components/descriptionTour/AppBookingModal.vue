<template>
  
    <div class="modal-header">
      <h2>Бронирование тура</h2>
    </div>
    

    <form @submit.prevent="submitBooking" class="booking-form">
      <div class="form-row">
        <div class="form-group">
          <label for="firstName">Имя *</label>
          <input 
            type="text" 
            id="firstName" 
            v-model="form.firstName"
            required
            placeholder="Ваше имя"
          >
        </div>
        
        <div class="form-group">
          <label for="lastName">Фамилия *</label>
          <input 
            type="text" 
            id="lastName" 
            v-model="form.lastName"
            required
            placeholder="Ваша фамилия"
          >
        </div>
      </div>
      <div class="form-row">
      <div class="form-group">
        <label for="phone">Телефон *</label>
        <div class="input-with-hint">
          <input 
            type="tel" 
            id="phone" 
            v-model="form.phone"
            required
            placeholder="+7 (999) 123-45-67"
          >
          <span class="input-hint">Формат: +7 (999) 123-45-67</span>
        </div>
      </div>
      
      <div class="form-group">
        <label for="email">Email <span class="optional">(необязательно)</span></label>
        <input 
          type="email" 
          id="email" 
          v-model="form.email"
          placeholder="your@email.com"
        >
      </div>
      </div>
      
      <div class="form-group">
        <label for="peopleCount">Количество человек *</label>
        <div class="people-selector">
          <button 
            v-for="count in [1, 2, 3, 4, 5, 6]" 
            :key="count"
            type="button"
            class="people-option"
            :class="{ 
              'selected': form.peopleCount == count.toString(),
              'plus': count === 6 
            }"
            @click="form.peopleCount = count.toString()"
          >
            <span v-if="count < 6">{{ count }}</span>
            <span v-else>6+</span>
            <span class="people-label">
              {{ getPeopleLabel(count) }}
            </span>
          </button>
        </div>
      </div>
      
      <div class="form-group">
        <div class="date-section">
          <div class="date-header">
            <label for="tourDate">Дата тура *</label>
            <button 
              type="button" 
              class="toggle-year-btn"
              @click="showYearGrouping = !showYearGrouping"
              :class="{ 'active': showYearGrouping }"
            >
              {{ showYearGrouping ? 'Списком' : 'По годам' }}
            </button>
          </div>
          
          <!-- Фильтр по диапазону дат -->
          <div class="date-range-filter">
            <div class="filter-header">
              <span class="filter-title">Фильтр дат</span>
              <button 
                type="button" 
                @click="resetDateFilter"
                class="reset-filter-btn"
                v-if="hasActiveFilter"
                :disabled="!hasActiveFilter"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M6 18L18 6M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
                Сбросить
              </button>
            </div>
            
            <div class="filter-controls">
              <div class="filter-group">
                <label for="filterStartDate">От:</label>
                <div class="date-input-wrapper">
                  <input 
                    type="date" 
                    id="filterStartDate" 
                    v-model="filterStartDate"
                    class="filter-date-input"
                    :min="minAvailableDate"
                    :max="filterEndDate || maxAvailableDate"
                  >
                  <svg class="calendar-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M8 2V6M16 2V6M3 10H21M5 4H19C20.1046 4 21 4.89543 21 6V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20V6C3 4.89543 3.89543 4 5 4Z" 
                      stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                </div>
              </div>
              
              <div class="filter-group">
                <label for="filterEndDate">До:</label>
                <div class="date-input-wrapper">
                  <input 
                    type="date" 
                    id="filterEndDate" 
                    v-model="filterEndDate"
                    class="filter-date-input"
                    :min="filterStartDate || minAvailableDate"
                    :max="maxAvailableDate"
                  >
                  <svg class="calendar-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M8 2V6M16 2V6M3 10H21M5 4H19C20.1046 4 21 4.89543 21 6V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20V6C3 4.89543 3.89543 4 5 4Z" 
                      stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                </div>
              </div>
            </div>
            
            <div v-if="hasActiveFilter" class="filter-info">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 8V12M12 16H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" 
                  stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <span>Показаны даты с <strong>{{ formatDate(filterStartDate) }}</strong> по <strong>{{ formatDate(filterEndDate) }}</strong></span>
              <span class="filter-count">({{ availableDatesForSelection.length }} из {{ availableDates.length }})</span>
            </div>
          </div>
          
          <!-- Выбор даты -->
          <div v-if="!showYearGrouping" class="date-select-wrapper">
            <select 
              id="tourDate" 
              v-model="form.tourDateId"
              required
              :disabled="loadingDates || !availableDatesForSelection.length"
              class="date-select"
            >
              <option value="" disabled>Выберите дату тура</option>
              <option 
                v-for="date in availableDatesForSelection" 
                :key="date.id" 
                :value="date.id"
              >
                {{ formatDate(date.start_date) }} - {{ formatDate(date.end_date) }} 
                ({{ date.days }} {{ getDayWord(date.days) }})
              </option>
            </select>
            <svg class="select-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          
          <!-- Группировка по годам -->
          <div v-else class="year-grouping">
            <div 
              v-for="(dates, year) in datesByYear" 
              :key="year"
              class="year-group"
            >
              <h4 class="year-title">{{ year }} год</h4>
              <div class="year-dates">
                <button 
                  v-for="date in dates" 
                  :key="date.id"
                  type="button"
                  class="year-date-option"
                  :class="{ 'selected': form.tourDateId == date.id }"
                  @click="selectDate(date.id)"
                >
                  <div class="date-range">
                    {{ formatDate(date.start_date) }} → {{ formatDate(date.end_date) }}
                  </div>
                  <div class="date-duration">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M12 8V12L14 14M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" 
                        stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                    {{ date.days }} {{ getDayWord(date.days) }}
                  </div>
                </button>
              </div>
            </div>
          </div>
          
          <div v-if="loadingDates" class="loading-dates">
            <div class="spinner"></div>
            <span>Загрузка доступных дат...</span>
          </div>
          
          <div v-if="!loadingDates && !availableDatesForSelection.length" class="no-dates">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 8V12M12 16H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" 
                stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <span v-if="hasActiveFilter">
              Нет доступных дат в выбранном диапазоне
            </span>
            <span v-else>
              На данный момент нет доступных дат
            </span>
          </div>
          
          <!-- Информация о выбранной дате -->
          <div v-if="selectedDateInfo" class="selected-date-info">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" 
                stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <div>
              <div class="selected-date-title">Выбранная дата:</div>
              <div class="selected-date-value">{{ selectedDateInfo }}</div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="form-footer">
        <button 
          type="submit" 
          class="submit-btn"
          :disabled="submitting || !form.tourDateId"
        >
          <span v-if="submitting" class="submit-loading">
            <div class="spinner small"></div>
            Отправка...
          </span>
          <span v-else class="submit-content">
            Забронировать тур
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </span>
        </button>
        
        <div class="form-hint">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" 
              stroke="currentColor" stroke-width="2"/>
            <path d="M12 16V12M12 8H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          После отправки формы с вами свяжется менеджер для подтверждения бронирования
        </div>
      </div>
      
      <div v-if="successMessage" class="success-message">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" 
            stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        {{ successMessage }}
      </div>
      
      <div v-if="errorMessage" class="error-message">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 8V12M12 16H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" 
            stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        {{ errorMessage }}
      </div>
    </form>

</template>

<script>
import { defineComponent, ref, onMounted, reactive, computed, watch } from 'vue'

export default defineComponent({
  props: {
    tour: {
      type: Object,
      required: true
    }
  },
  emits: ['close'],
  setup(props, { emit }) {
    const form = reactive({
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      peopleCount: '1',
      tourDateId: ''
    })
    
    const availableDates = ref([])
    const loadingDates = ref(false)
    const submitting = ref(false)
    const successMessage = ref('')
    const errorMessage = ref('')
    
    const filterStartDate = ref('')
    const filterEndDate = ref('')
    const showYearGrouping = ref(false)

    const getPeopleLabel = (count) => {
      if (count === 1) return 'человек'
      if (count >= 2 && count <= 4) return 'человека'
      return 'человек'
    }

    // Остальной код из оригинального компонента без изменений...
    const fetchAvailableDates = async () => {
      loadingDates.value = true
      errorMessage.value = ''
      
      try {
        const response = await fetch('/api/tour-dates.php')
        const data = await response.json()
        
        if (data.success && data.dates) {
          const today = new Date()
          today.setHours(0, 0, 0, 0)
          
          availableDates.value = data.dates.filter(date => {
            const endDate = new Date(date.end_date)
            return endDate >= today
          })
          
          setDefaultDateRange()
        } else if (data.error) {
          errorMessage.value = 'Ошибка загрузки дат: ' + data.error
        }
      } catch (error) {
        errorMessage.value = 'Ошибка соединения с сервером'
        console.error('Error fetching dates:', error)
      } finally {
        loadingDates.value = false
      }
    }
    
    const setDefaultDateRange = () => {
      if (availableDates.value.length === 0) return
      
      const today = new Date()
      const threeMonthsLater = new Date(today)
      threeMonthsLater.setMonth(today.getMonth() + 3)
      
      const dates = availableDates.value.map(d => new Date(d.start_date))
      const minDate = new Date(Math.min(...dates))
      const maxDate = new Date(Math.max(...dates.map(d => new Date(d.end_date))))
      
      filterStartDate.value = formatDateForInput(today)
      filterEndDate.value = formatDateForInput(threeMonthsLater)
      
      const minAvailable = formatDateForInput(minDate < today ? today : minDate)
      if (filterStartDate.value < minAvailable) {
        filterStartDate.value = minAvailable
      }
      
      if (filterEndDate.value > formatDateForInput(maxDate)) {
        filterEndDate.value = formatDateForInput(maxDate)
      }
    }
    
    const minAvailableDate = computed(() => {
      if (availableDates.value.length === 0) return ''
      const dates = availableDates.value.map(d => new Date(d.start_date))
      const minDate = new Date(Math.min(...dates))
      return formatDateForInput(minDate)
    })
    
    const maxAvailableDate = computed(() => {
      if (availableDates.value.length === 0) return ''
      const dates = availableDates.value.map(d => new Date(d.end_date))
      const maxDate = new Date(Math.max(...dates))
      return formatDateForInput(maxDate)
    })
    
    const hasActiveFilter = computed(() => {
      return filterStartDate.value !== '' || filterEndDate.value !== ''
    })
    
    const datesByYear = computed(() => {
      const grouped = {}
      availableDatesForSelection.value.forEach(date => {
        const year = new Date(date.start_date).getFullYear()
        if (!grouped[year]) {
          grouped[year] = []
        }
        grouped[year].push(date)
      })
      return grouped
    })
    
    const availableDatesForSelection = computed(() => {
      let filtered = availableDates.value
      
      if (filterStartDate.value) {
        const startFilter = new Date(filterStartDate.value)
        filtered = filtered.filter(date => {
          const endDate = new Date(date.end_date)
          return endDate >= startFilter
        })
      }
      
      if (filterEndDate.value) {
        const endFilter = new Date(filterEndDate.value)
        filtered = filtered.filter(date => {
          const startDate = new Date(date.start_date)
          return startDate <= endFilter
        })
      }
      
      return filtered.sort((a, b) => new Date(a.start_date) - new Date(b.start_date))
    })
    
    const selectedDateInfo = computed(() => {
      if (!form.tourDateId) return ''
      
      const date = availableDates.value.find(d => d.id == form.tourDateId)
      if (date) {
        return `${formatDate(date.start_date)} - ${formatDate(date.end_date)} (${date.days} ${getDayWord(date.days)})`
      }
      return ''
    })
    
    const formatDateForInput = (date) => {
      if (!date) return ''
      const d = new Date(date)
      const year = d.getFullYear()
      const month = String(d.getMonth() + 1).padStart(2, '0')
      const day = String(d.getDate()).padStart(2, '0')
      return `${year}-${month}-${day}`
    }
    
    const formatDate = (dateString) => {
      if (!dateString) return ''
      const date = new Date(dateString)
      return date.toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      })
    }
    
    const getDayWord = (days) => {
      if (days === 1) return 'день'
      if (days >= 2 && days <= 4) return 'дня'
      return 'дней'
    }
    
    const resetDateFilter = () => {
      filterStartDate.value = ''
      filterEndDate.value = ''
    }
    
    const selectDate = (dateId) => {
      form.tourDateId = dateId
    }
    
    watch([filterStartDate, filterEndDate], () => {
      if (form.tourDateId) {
        const selectedDate = availableDates.value.find(date => date.id == form.tourDateId)
        if (selectedDate) {
          const inRange = availableDatesForSelection.value.some(d => d.id == form.tourDateId)
          if (!inRange) {
            form.tourDateId = ''
          }
        }
      }
    })
    
    const submitBooking = async () => {
      submitting.value = true
      successMessage.value = ''
      errorMessage.value = ''
      
      try {
        const response = await fetch('/api/bookings.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            first_name: form.firstName,
            last_name: form.lastName,
            phone: form.phone,
            email: form.email || null,
            people_count: parseInt(form.peopleCount),
            tour_date_id: parseInt(form.tourDateId)
          })
        })
        
        const data = await response.json()
        
        if (data.success) {
          successMessage.value = `Бронирование #${data.bookingId} успешно создано! Мы свяжемся с вами для подтверждения.`
          
          Object.keys(form).forEach(key => {
            if (key !== 'peopleCount') form[key] = ''
          })
          form.peopleCount = '1'
          resetDateFilter()
          
          setTimeout(() => {
            emit('close')
          }, 3000)
        } else {
          errorMessage.value = 'Ошибка: ' + (data.error || 'Неизвестная ошибка')
        }
      } catch (error) {
        errorMessage.value = 'Ошибка соединения с сервером'
        console.error('Error submitting booking:', error)
      } finally {
        submitting.value = false
      }
    }
     
    onMounted(fetchAvailableDates)
    
    return {
      form,
      availableDates,
      loadingDates,
      submitting,
      successMessage,
      errorMessage,
      filterStartDate,
      filterEndDate,
      minAvailableDate,
      maxAvailableDate,
      hasActiveFilter,
      datesByYear,
      showYearGrouping,
      availableDatesForSelection,
      selectedDateInfo,
      formatDate,
      getDayWord,
      getPeopleLabel,
      resetDateFilter,
      selectDate,
      submitBooking,
    }
  }
})
</script>

<style scoped>


.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 32px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--card-border-color);
}

.modal-header h2 {
  margin: 0;
  color: #00ce62;
  font-size: 1.8rem;
  font-weight: 600;
}


.booking-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-row {
  display: flex;
  gap: 20px;
}

.form-row .form-group {
  flex: 1;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

label {
  font-weight: 500;
  color: white; /* Используем белый цвет для темной темы */
  font-size: 0.95rem;
}

:root.light-theme label {
  color: #1a1a1a; /* Используем темный цвет для светлой темы */
}

.optional {
  color: var(--text-color-secondary);
  font-weight: 400;
  font-size: 0.9em;
}

input, select {
  width: 100%;
  padding: 16px 20px;
  border: 1px solid var(--card-border-color);
  border-radius: 14px;
  font-size: 1rem;
  background: var(--background-color-secondary);
  color: white; /* Используем белый цвет для темной темы */
  transition: all 0.2s ease;
  font-family: inherit;
}

:root.light-theme input,
:root.light-theme select {
  color: #1a1a1a; /* Используем темный цвет для светлой темы */
}

input:focus, select:focus {
  outline: none;
  border-color: #00ce62;
  box-shadow: 0 0 0 3px rgba(0, 206, 98, 0.1);
}

input::placeholder {
  color: var(--text-color-tertiary);
  opacity: 0.7;
}

.input-with-hint {
  position: relative;
}

.input-hint {
  position: absolute;
  bottom: -20px;
  left: 0;
  font-size: 0.85rem;
  color: var(--text-color-secondary);
  opacity: 0;
  transform: translateY(5px);
  transition: all 0.2s ease;
}

.input-with-hint:focus-within .input-hint {
  opacity: 1;
  transform: translateY(0);
}

/* People Selector */
.people-selector {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 8px;
}

.people-option {
  background: var(--background-color-secondary);
  border: 2px solid var(--card-border-color);
  border-radius: 14px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
  color: white; /* Используем белый цвет для темной темы */
}

:root.light-theme .people-option {
  color: #1a1a1a; /* Используем темный цвет для светлой темы */
}

.people-option:hover:not(.selected) {
  border-color: var(--card-border-hover-color);
  background: var(--background-color-tertiary);
  transform: translateY(-2px);
}

.people-option.selected {
  background: rgba(0, 206, 98, 0.1);
  border-color: #00ce62;
  color: #00ce62; /* Используем зеленый для выделения */
}

.people-option span:first-child {
  font-size: 1.4rem;
  font-weight: 600;
}

.people-option.plus span:first-child {
  font-size: 1.2rem;
}

.people-label {
  font-size: 0.85rem;
  opacity: 0.8;
}

.people-option.selected .people-label {
  opacity: 1;
}

/* Date Section */
.date-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.date-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.toggle-year-btn {
  background: var(--background-color-secondary);
  border: 1px solid var(--card-border-color);
  border-radius: 10px;
  padding: 8px 16px;
  font-size: 0.9rem;
  color: var(--text-color-secondary);
  cursor: pointer;
  transition: all 0.2s ease;
}

.toggle-year-btn:hover {
  background: var(--background-color-tertiary);
  color: white; /* Используем белый цвет для темной темы */
}

:root.light-theme .toggle-year-btn:hover {
  color: #1a1a1a; /* Используем темный цвет для светлой темы */
}

.toggle-year-btn.active {
  background: rgba(0, 206, 98, 0.1);
  border-color: #00ce62;
  color: #00ce62;
}

/* Date Range Filter */
.date-range-filter {
  background: var(--background-color-secondary);
  border-radius: 14px;
  padding: 20px;
  border: 1px solid var(--card-border-color);
}

.filter-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.filter-title {
  font-weight: 500;
  color: white; /* Используем белый цвет для темной темы */
  font-size: 0.95rem;
}

:root.light-theme .filter-title {
  color: #1a1a1a; /* Используем темный цвет для светлой темы */
}

.reset-filter-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 107, 107, 0.1);
  border: 1px solid rgba(255, 107, 107, 0.2);
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 0.9rem;
  color: #ff6b6b;
  cursor: pointer;
  transition: all 0.2s ease;
}

.reset-filter-btn:hover:not(:disabled) {
  background: rgba(255, 107, 107, 0.2);
}

.reset-filter-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.filter-controls {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 16px;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.filter-group label {
  font-size: 0.9rem;
  color: var(--text-color-secondary);
  font-weight: 400;
}

.date-input-wrapper {
  position: relative;
}

.filter-date-input {
  width: 100%;
  padding: 12px 16px 12px 42px;
  background: var(--background-color-primary);
  border: 1px solid var(--card-border-color);
  border-radius: 10px;
  color: white; /* Используем белый цвет для темной темы */
  font-size: 0.95rem;
}

:root.light-theme .filter-date-input {
  color: #1a1a1a; /* Используем темный цвет для светлой темы */
}

.filter-date-input:focus {
  border-color: #00ce62;
  outline: none;
}

.calendar-icon {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-color-secondary);
}

.filter-info {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  background: rgba(0, 206, 98, 0.1);
  border-radius: 10px;
  color: #00ce62;
  font-size: 0.9rem;
}

.filter-info svg {
  flex-shrink: 0;
}

.filter-info span {
  color: #00ce62;
}

.filter-count {
  margin-left: auto;
  font-weight: 600;
  color: #00ce62;
}

/* Date Select */
.date-select-wrapper {
  position: relative;
}

.date-select {
  width: 100%;
  padding: 16px 52px 16px 20px;
  background: var(--background-color-secondary);
  border: 1px solid var(--card-border-color);
  border-radius: 14px;
  color: white; /* Используем белый цвет для темной темы */
  font-size: 1rem;
  appearance: none;
  cursor: pointer;
}

:root.light-theme .date-select {
  color: #1a1a1a; /* Используем темный цвет для светлой темы */
}

.date-select:focus {
  border-color: #00ce62;
  outline: none;
}

.date-select:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.select-arrow {
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-color-secondary);
  pointer-events: none;
}

/* Year Grouping */
.year-grouping {
  max-height: 300px;
  overflow-y: auto;
  padding-right: 8px;
}

.year-grouping::-webkit-scrollbar {
  width: 6px;
}

.year-grouping::-webkit-scrollbar-track {
  background: var(--background-color-secondary);
  border-radius: 3px;
}

.year-grouping::-webkit-scrollbar-thumb {
  background: var(--text-color-secondary);
  border-radius: 3px;
}

.year-title {
  margin: 0 0 12px 0;
  color: white; /* Используем белый цвет для темной темы */
  font-size: 1.1rem;
  font-weight: 600;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--card-border-color);
}

:root.light-theme .year-title {
  color: #1a1a1a; /* Используем темный цвет для светлой темы */
}

.year-dates {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 24px;
}

.year-date-option {
  background: var(--background-color-secondary);
  border: 2px solid var(--card-border-color);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
  font-family: inherit;
  color: white; /* Используем белый цвет для темной темы */
}

:root.light-theme .year-date-option {
  color: #1a1a1a; /* Используем темный цвет для светлой темы */
}

.year-date-option:hover:not(.selected) {
  border-color: var(--card-border-hover-color);
  background: var(--background-color-tertiary);
}

.year-date-option.selected {
  background: rgba(0, 206, 98, 0.1);
  border-color: #00ce62;
}

.date-range {
  font-weight: 500;
  font-size: 0.95rem;
}

.date-duration {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.9rem;
  color: var(--text-color-secondary);
}

.year-date-option.selected .date-duration {
  color: #00ce62;
}

/* Loading and No Dates States */
.loading-dates,
.no-dates {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 32px;
  text-align: center;
  color: var(--text-color-secondary);
}

.loading-dates {
  color: #00ce62;
}

.no-dates {
  color: #ff6b6b;
  background: rgba(255, 107, 107, 0.05);
  border: 1px solid rgba(255, 107, 107, 0.1);
  border-radius: 14px;
}

.no-dates svg {
  color: #ff6b6b;
}

.spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--card-border-color);
  border-top-color: #00ce62;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.spinner.small {
  width: 20px;
  height: 20px;
  border-width: 2px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Selected Date Info */
.selected-date-info {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 20px;
  background: rgba(0, 206, 98, 0.05);
  border: 1px solid rgba(0, 206, 98, 0.2);
  border-radius: 14px;
  color: #00ce62;
}

.selected-date-info svg {
  flex-shrink: 0;
  margin-top: 2px;
}

.selected-date-title {
  font-size: 0.9rem;
  color: #00ce62;
  opacity: 0.8;
  margin-bottom: 4px;
}

.selected-date-value {
  font-weight: 500;
  font-size: 1rem;
}

/* Form Footer */
.form-footer {
  margin-top: 10px;
}

.submit-btn {
  width: 100%;
  background: #00ce62;
  color: white;
  border: none;
  border-radius: 14px;
  padding: 20px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

.submit-btn:hover:not(:disabled) {
  background: #00b854;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 206, 98, 0.3);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.submit-loading {
  display: flex;
  align-items: center;
  gap: 10px;
}

.submit-content {
  display: flex;
  align-items: center;
  gap: 10px;
}

.form-hint {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 16px;
  padding: 16px;
  background: var(--background-color-secondary);
  border-radius: 12px;
  color: var(--text-color-secondary);
  font-size: 0.9rem;
  line-height: 1.5;
}

.form-hint svg {
  flex-shrink: 0;
  color: var(--text-color-secondary);
}

/* Messages */
.success-message,
.error-message {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 20px;
  border-radius: 14px;
  font-size: 0.95rem;
  line-height: 1.5;
  margin-top: 16px;
}

.success-message {
  background: rgba(0, 206, 98, 0.1);
  border: 1px solid rgba(0, 206, 98, 0.2);
  color: #00ce62;
}

.error-message {
  background: rgba(255, 107, 107, 0.1);
  border: 1px solid rgba(255, 107, 107, 0.2);
  color: #ff6b6b;
}

.success-message svg,
.error-message svg {
  flex-shrink: 0;
  margin-top: 2px;
}

/* Responsive */
@media (max-width: 768px) {
  .booking-modal {
    padding: 24px;
    margin: 16px;
  }
  
  .form-row {
    flex-direction: column;
    gap: 24px;
  }
  
  .filter-controls {
    grid-template-columns: 1fr;
  }
  
  .people-selector {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .year-grouping {
    max-height: 250px;
  }
  
  h2 {
    font-size: 1.5rem;
  }
}

@media (max-width: 480px) {
  .booking-modal {
    padding: 20px;
  }
  
  .modal-header {
    margin-bottom: 24px;
    padding-bottom: 16px;
  }
  
  .people-selector {
    grid-template-columns: 1fr;
  }
  
  .date-range-filter {
    padding: 16px;
  }
  
  .filter-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  .reset-filter-btn {
    align-self: stretch;
    justify-content: center;
  }
  
  .filter-info {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .filter-count {
    margin-left: 0;
  }
}
</style>