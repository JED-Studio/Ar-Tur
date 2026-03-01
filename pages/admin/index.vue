<template>
  <div class="admin-container">
    <div v-if="!isAuthenticated" class="login-form">
      <h2>Вход в админ-панель</h2>
      <form @submit.prevent="login">
        <div class="form-group">
          <label>Логин</label>
          <input type="text" v-model="loginForm.username" required>
        </div>
        <div class="form-group">
          <label>Пароль</label>
          <input type="password" v-model="loginForm.password" required>
        </div>
        <button type="submit" :disabled="loggingIn">
          {{ loggingIn ? 'Вход...' : 'Войти' }}
        </button>
        <div v-if="loginError" class="error">{{ loginError }}</div>
      </form>
    </div>
    
    <div v-else class="admin-panel">
      <header class="admin-header">
        <h1>Панель управления</h1>
        <button @click="logout" class="logout-btn">Выйти</button>
      </header>
      
      <div class="admin-sections">
        <!-- Добавление дат -->
        <section class="add-dates">
          <h2>Добавить даты тура</h2>
          <form @submit.prevent="addDate" class="date-form">
            <div class="form-row">
              <div class="form-group">
                <label>Дата начала</label>
                <input type="date" v-model="newDate.start" required>
              </div>
              <div class="form-group">
                <label>Дата окончания</label>
                <input type="date" v-model="newDate.end" required>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <div class="calculated-days" v-if="calculatedDays">
                  Количество дней: {{ calculatedDays }}
                </div>
              </div>
            </div>
            <button type="submit" :disabled="addingDate">
              {{ addingDate ? 'Добавление...' : 'Добавить даты' }}
            </button>
          </form>
        </section>
        
        <!-- Список дат -->
        <section class="dates-list">
          <h2>Доступные даты</h2>
          <div v-if="loadingDates" class="loading">Загрузка...</div>
          <div v-else-if="tourDates.length === 0" class="no-data">
            Нет доступных дат
          </div>
          <div v-else class="dates-grid">
            <div v-for="date in tourDates" :key="date.id" class="date-card">
              <div class="date-info">
                <div class="date-range">
                  {{ formatDate(date.start_date) }} - {{ formatDate(date.end_date) }}
                </div>
                <div class="date-days">{{ date.days }} {{ getDayWord(date.days) }}</div>
              </div>
              <button 
                @click="deleteDate(date.id)"
                class="delete-btn"
                :disabled="deletingDate === date.id"
              >
                {{ deletingDate === date.id ? 'Удаление...' : '×' }}
              </button>
            </div>
          </div>
        </section>
        
        <!-- Список бронирований -->
        <section class="bookings-section">
          <h2>Бронирования</h2>
          
          <!-- Вкладки -->
          <div class="bookings-tabs">
            <button 
              @click="activeBookingsTab = 'active'"
              :class="{ active: activeBookingsTab === 'active' }"
            >
              Активные ({{ activeBookingsCount }})
            </button>
            <button 
              @click="activeBookingsTab = 'deleted'"
              :class="{ active: activeBookingsTab === 'deleted' }"
            >
              Удаленные ({{ deletedBookingsCount }})
            </button>
          </div>
          
          <!-- Фильтры -->
          <div class="bookings-filters">
            <div class="filter-row">
              <select v-model="bookingsFilter.status">
                <option value="">Все статусы</option>
                <option value="pending">Ожидание</option>
                <option value="confirmed">Подтверждено</option>
                <option value="cancelled">Отменено</option>
              </select>
              
              <input type="date" v-model="bookingsFilter.start_date" placeholder="Дата с">
              <input type="date" v-model="bookingsFilter.end_date" placeholder="Дата по">
              
              <select v-model="bookingsFilter.days">
                <option value="">Все дни</option>
                <option value="1">1 день</option>
                <option value="2">2 дня</option>
                <option value="3">3 дня</option>
                <option value="4">4 дня</option>
                <option value="5">5 дней</option>
                <option value="6">6 дней</option>
                <option value="7">7 дней</option>
              </select>
              
              <button @click="applyBookingsFilters" class="filter-btn apply">Применить</button>
              <button @click="clearBookingsFilters" class="filter-btn clear">Сбросить</button>
            </div>
          </div>
          
          <!-- Активные бронирования -->
          <div v-if="activeBookingsTab === 'active'" class="bookings-list">
            <div v-if="loadingBookings" class="loading">Загрузка...</div>
            <div v-else-if="bookings.length === 0" class="no-data">
              Нет активных бронирований
            </div>
            <div v-else class="bookings-table">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Имя</th>
                    <th>Телефон</th>
                    <th>Даты</th>
                    <th>Кол-во</th>
                    <th>Дата брони</th>
                    <th>Статус</th>
                    <th>Действия</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="booking in bookings" :key="booking.id">
                    <td>#{{ booking.id }}</td>
                    <td>{{ booking.first_name }} {{ booking.last_name }}</td>
                    <td>{{ booking.phone }}</td>
                    <td>
                      {{ formatDate(booking.start_date) }} - {{ formatDate(booking.end_date) }}
                    </td>
                    <td>{{ booking.people_count }} чел.</td>
                    <td>{{ formatDateTime(booking.created_at) }}</td>
                    <td>
                      <select 
                        :value="booking.status" 
                        @change="updateBookingStatus(booking.id, $event.target.value)"
                        class="status-select"
                      >
                        <option value="pending">Ожидание</option>
                        <option value="confirmed">Подтверждено</option>
                        <option value="cancelled">Отменено</option>
                      </select>
                    </td>
                    <td>
                      <button 
                        @click="deleteBooking(booking.id)"
                        class="small-delete-btn"
                        title="Удалить бронирование"
                      >
                        Удалить
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          
          <!-- Удаленные бронирования -->
          <div v-else class="deleted-bookings-list">
            <div v-if="loadingBookings" class="loading">Загрузка...</div>
            <div v-else-if="deletedBookings.length === 0" class="no-data">
              Нет удаленных бронирований
            </div>
            <div v-else>
              <h3>История удаленных бронирований</h3>
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Имя</th>
                    <th>Телефон</th>
                    <th>Даты</th>
                    <th>Кол-во</th>
                    <th>Статус</th>
                    <th>Удалено</th>
                    <th>Кем удалено</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="booking in deletedBookings" :key="booking.id">
                    <td>#{{ booking.booking_id }}</td>
                    <td>{{ booking.first_name }} {{ booking.last_name }}</td>
                    <td>{{ booking.phone }}</td>
                    <td>
                      <span v-if="booking.start_date && booking.end_date">
                        {{ formatDate(booking.start_date) }} - {{ formatDate(booking.end_date) }}
                      </span>
                      <span v-else>Даты удалены</span>
                    </td>
                    <td>{{ booking.people_count }} чел.</td>
                    <td>
                      <span class="status-badge" :class="booking.status">
                        {{ getStatusText(booking.status) }}
                      </span>
                    </td>
                    <td>{{ formatDateTime(booking.deleted_at) }}</td>
                    <td>{{ booking.deleted_by }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script>
import { defineComponent, ref, reactive, onMounted, computed, watch } from 'vue'

export default defineComponent({
  setup() {
    const isAuthenticated = ref(false)
    const loggingIn = ref(false)
    const loginError = ref('')
    const loginForm = reactive({
      username: '',
      password: ''
    })
    
    const tourDates = ref([])
    const loadingDates = ref(false)
    const addingDate = ref(false)
    const deletingDate = ref(null)
    
    const bookings = ref([])
    const deletedBookings = ref([])
    const loadingBookings = ref(false)
    const activeBookingsTab = ref('active')
    
    const newDate = reactive({
      start: '',
      end: ''
    })
    
    const bookingsFilter = reactive({
      status: '',
      start_date: '',
      end_date: '',
      days: ''
    })
    
    const authToken = ref('')
    
    // Вычисляемые свойства
    const calculatedDays = computed(() => {
      if (!newDate.start || !newDate.end) return 0
      
      const start = new Date(newDate.start)
      const end = new Date(newDate.end)
      
      if (end < start) return 0
      
      const diffTime = Math.abs(end - start)
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))+1
      return diffDays
    })
    
    const activeBookingsCount = computed(() => bookings.value.length)
    const deletedBookingsCount = computed(() => deletedBookings.value.length)
    
    // Наблюдатель за вкладкой бронирований
    watch(activeBookingsTab, () => {
      fetchBookings()
    })
    
    const checkAuth = () => {
      const token = localStorage.getItem('admin_token')
      if (token) {
        authToken.value = token
        isAuthenticated.value = true
        fetchData()
      }
    }
    
    const login = async () => {
      loggingIn.value = true
      loginError.value = ''
      
      try {
        const response = await fetch('/api/auth.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(loginForm)
        })
        
        const data = await response.json()
        
        if (data.success) {
          localStorage.setItem('admin_token', data.token)
          authToken.value = data.token
          isAuthenticated.value = true
          fetchData()
        } else {
          loginError.value = data.error || 'Ошибка входа'
        }
      } catch (error) {
        loginError.value = 'Ошибка соединения'
      } finally {
        loggingIn.value = false
      }
    }
    
    const logout = () => {
      localStorage.removeItem('admin_token')
      isAuthenticated.value = false
      authToken.value = ''
    }
    
    const fetchData = async () => {
      await Promise.all([
        fetchTourDates(),
        fetchBookings()
      ])
    }
    
    const fetchTourDates = async () => {
      loadingDates.value = true
      try {
        const response = await fetch('/api/tour-dates.php')
        const data = await response.json()
        tourDates.value = data.dates || []
      } catch (error) {
        console.error('Error fetching dates:', error)
      } finally {
        loadingDates.value = false
      }
    }
    
    const fetchBookings = async () => {
      loadingBookings.value = true
      try {
        // Собираем параметры запроса
        const params = new URLSearchParams({
          admin: 'true',
          show_deleted: activeBookingsTab.value === 'deleted' ? 'true' : 'false'
        })
        
        if (bookingsFilter.status) params.append('status', bookingsFilter.status)
        if (bookingsFilter.start_date) params.append('start_date', bookingsFilter.start_date)
        if (bookingsFilter.end_date) params.append('end_date', bookingsFilter.end_date)
        if (bookingsFilter.days) params.append('days', bookingsFilter.days)
        
        const response = await fetch(`/api/bookings.php?${params.toString()}`, {
          headers: {
            'Authorization': `Bearer ${authToken.value}`
          }
        })
        
        const data = await response.json()
        
        if (data.success) {
          if (activeBookingsTab.value === 'active') {
            bookings.value = data.bookings || []
          } else {
            deletedBookings.value = data.deleted_bookings || []
          }
        }
      } catch (error) {
        console.error('Error fetching bookings:', error)
      } finally {
        loadingBookings.value = false
      }
    }
    
    const addDate = async () => {
      if (!newDate.start || !newDate.end) {
        alert('Заполните обе даты')
        return
      }
      
      if (calculatedDays.value === 0) {
        alert('Дата окончания должна быть после даты начала')
        return
      }
      
      addingDate.value = true
      try {
        const response = await fetch('/api/tour-dates.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${authToken.value}`
          },
          body: JSON.stringify({
            start_date: newDate.start,
            end_date: newDate.end
          })
        })
        
        const data = await response.json()
        
        if (data.success) {
          alert('Даты успешно добавлены!')
          newDate.start = ''
          newDate.end = ''
          await fetchTourDates()
        } else {
          alert('Ошибка: ' + (data.error || 'Неизвестная ошибка'))
        }
      } catch (error) {
        console.error('Error adding date:', error)
        alert('Ошибка: ' + error.message)
      } finally {
        addingDate.value = false
      }
    }
    
    const deleteDate = async (id) => {
      if (!confirm('Удалить эти даты и все связанные бронирования?')) return
      
      deletingDate.value = id
      
      try {
        const response = await fetch(`/api/tour-dates.php?id=${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${authToken.value}`,
            'Accept': 'application/json'
          }
        })
        
        const data = await response.json()
        
        if (data.success) {
          alert('Дата успешно удалена!')
          await fetchTourDates()
          await fetchBookings()
        } else {
          alert('Ошибка: ' + (data.error || 'Неизвестная ошибка'))
        }
      } catch (error) {
        console.error('Error deleting date:', error)
        alert('Ошибка: ' + error.message)
      } finally {
        deletingDate.value = null
      }
    }
    
    const updateBookingStatus = async (bookingId, status) => {
      try {
        const response = await fetch('/api/bookings.php', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${authToken.value}`
          },
          body: JSON.stringify({
            id: bookingId,
            status: status
          })
        })
        
        const data = await response.json()
        
        if (data.success) {
          // Обновляем статус локально
          const booking = bookings.value.find(b => b.id === bookingId)
          if (booking) {
            booking.status = status
          }
        } else {
          alert('Ошибка обновления статуса: ' + (data.error || 'Неизвестная ошибка'))
        }
      } catch (error) {
        console.error('Error updating booking status:', error)
        alert('Ошибка обновления статуса: ' + error.message)
      }
    }
    
    const deleteBooking = async (bookingId) => {
      if (!confirm('Удалить это бронирование?')) return
      
      try {
        const response = await fetch(`/api/bookings.php?id=${bookingId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${authToken.value}`,
            'Accept': 'application/json'
          }
        })
        
        const data = await response.json()
        
        if (data.success) {
          alert('Бронирование успешно удалено!')
          // Обновляем список
          await fetchBookings()
        } else {
          alert('Ошибка: ' + (data.error || 'Неизвестная ошибка'))
        }
      } catch (error) {
        console.error('Error deleting booking:', error)
        alert('Ошибка: ' + error.message)
      }
    }
    
    const applyBookingsFilters = () => {
      fetchBookings()
    }
    
    const clearBookingsFilters = () => {
      bookingsFilter.status = ''
      bookingsFilter.start_date = ''
      bookingsFilter.end_date = ''
      bookingsFilter.days = ''
      fetchBookings()
    }
    
    const formatDate = (dateString) => {
      if (!dateString) return ''
      const date = new Date(dateString)
      return date.toLocaleDateString('ru-RU')
    }
    
    const formatDateTime = (dateTimeString) => {
      if (!dateTimeString) return ''
      const date = new Date(dateTimeString)
      return date.toLocaleString('ru-RU')
    }
    
    const getDayWord = (days) => {
      if (days === 1) return 'день'
      if (days >= 2 && days <= 4) return 'дня'
      return 'дней'
    }
    
    const getStatusText = (status) => {
      const statusMap = {
        'pending': 'Ожидание',
        'confirmed': 'Подтверждено',
        'cancelled': 'Отменено'
      }
      return statusMap[status] || status
    }
    
    onMounted(checkAuth)
    
    return {
      isAuthenticated,
      loggingIn,
      loginError,
      loginForm,
      login,
      logout,
      tourDates,
      loadingDates,
      addingDate,
      deletingDate,
      bookings,
      deletedBookings,
      loadingBookings,
      activeBookingsTab,
      newDate,
      bookingsFilter,
      calculatedDays,
      activeBookingsCount,
      deletedBookingsCount,
      addDate,
      deleteDate,
      updateBookingStatus,
      deleteBooking,
      applyBookingsFilters,
      clearBookingsFilters,
      formatDate,
      formatDateTime,
      getDayWord,
      getStatusText
    }
  }
})
</script>

<style scoped>
.admin-container {
  min-height: 100vh;
  background: var(--background-color-primary);
  padding: 40px;
}

.login-form {
  max-width: 400px;
  margin: 100px auto;
  background: var(--background-color-secondary);
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
}

.login-form h2 {
  margin: 0 0 30px 0;
  text-align: center;
  color: var(--text-color-primary);
}

.login-form .form-group {
  margin-bottom: 20px;
}

.login-form label {
  display: block;
  margin-bottom: 8px;
  color: var(--text-color-primary);
  font-weight: 600;
}

.login-form input {
  width: 100%;
  padding: 14px;
  border: 2px solid var(--card-border-color);
  border-radius: 12px;
  background: var(--background-color-primary);
  color: var(--text-color-primary);
}

.login-form button {
  width: 100%;
  padding: 16px;
  background: #00ce62;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
}

.login-form button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error {
  margin-top: 15px;
  padding: 10px;
  background: rgba(255, 59, 48, 0.1);
  color: #ff3b30;
  border-radius: 8px;
  text-align: center;
}

.admin-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  padding-bottom: 20px;
  border-bottom: 2px solid var(--card-border-color);
}

.admin-header h1 {
  margin: 0;
  color: var(--text-color-primary);
}

.logout-btn {
  background: #ff3b30;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
}

.admin-sections {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

section h2 {
  margin: 0 0 20px 0;
  color: var(--text-color-primary);
  font-size: 1.4rem;
}

.date-form {
  background: var(--background-color-secondary);
  padding: 30px;
  border-radius: 16px;
  margin-bottom: 20px;
}

.form-row {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.form-row .form-group {
  flex: 1;
}

.date-form button {
  background: #00ce62;
  color: white;
  border: none;
  padding: 14px 28px;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
}

.date-form button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.calculated-days {
  padding: 10px;
  background: #f0f9ff;
  border-radius: 8px;
  color: #0066cc;
  font-weight: 600;
}

.dates-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.date-card {
  background: var(--background-color-secondary);
  padding: 20px;
  border-radius: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 2px solid var(--card-border-color);
}

.date-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.date-range {
  font-weight: 600;
  color: var(--text-color-primary);
}

.date-days {
  color: var(--text-color-secondary);
  font-size: 0.9rem;
}

.delete-btn {
  background: #ff3b30;
  color: white;
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.delete-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Стили для раздела бронирований */
.bookings-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  border-bottom: 2px solid var(--card-border-color);
  padding-bottom: 10px;
}

.bookings-tabs button {
  padding: 10px 20px;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 1rem;
  color: var(--text-color-secondary);
  border-bottom: 3px solid transparent;
  transition: all 0.2s;
}

.bookings-tabs button:hover {
  color: var(--text-color-primary);
}

.bookings-tabs button.active {
  color: #00ce62;
  border-bottom-color: #00ce62;
  font-weight: 600;
}

.bookings-filters {
  background: var(--background-color-secondary);
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
}

.filter-row {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
}

.filter-row select,
.filter-row input {
  padding: 10px 12px;
  border: 2px solid var(--card-border-color);
  border-radius: 8px;
  background: var(--background-color-primary);
  color: var(--text-color-primary);
  min-width: 150px;
}

.filter-btn {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.filter-btn.apply {
  background: #00ce62;
  color: white;
}

.filter-btn.clear {
  background: #ff9500;
  color: white;
}

.bookings-table,
.deleted-bookings-list table {
  width: 100%;
  border-collapse: collapse;
  background: var(--background-color-secondary);
  border-radius: 16px;
  overflow: hidden;
}

thead {
  background: var(--card-border-color);
}

th {
  padding: 16px;
  text-align: left;
  color: var(--text-color-primary);
  font-weight: 600;
}

td {
  padding: 16px;
  border-top: 1px solid var(--card-border-color);
  color: var(--text-color-primary);
}

.status-select {
  padding: 8px 12px;
  border: 2px solid var(--card-border-color);
  border-radius: 8px;
  background: var(--background-color-primary);
  color: var(--text-color-primary);
  cursor: pointer;
}

.small-delete-btn {
  background: #ff3b30;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 0.2s;
}

.small-delete-btn:hover {
  background: #d32f2f;
}

.small-delete-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.status-badge {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}

.status-badge.pending {
  background: #fff3cd;
  color: #856404;
}

.status-badge.confirmed {
  background: #d4edda;
  color: #155724;
}

.status-badge.cancelled {
  background: #f8d7da;
  color: #721c24;
}

.loading {
  text-align: center;
  padding: 40px;
  color: var(--text-color-secondary);
}

.no-data {
  text-align: center;
  padding: 40px;
  color: var(--text-color-secondary);
  font-style: italic;
  background: var(--background-color-secondary);
  border-radius: 12px;
}

@media (max-width: 768px) {
  .admin-container {
    padding: 20px;
  }
  
  .form-row {
    flex-direction: column;
    gap: 15px;
  }
  
  .dates-grid {
    grid-template-columns: 1fr;
  }
  
  .filter-row {
    flex-direction: column;
    align-items: stretch;
  }
  
  .filter-row select,
  .filter-row input,
  .filter-btn {
    width: 100%;
  }
  
  table {
    font-size: 0.9rem;
    display: block;
    overflow-x: auto;
  }
  
  th, td {
    padding: 12px 8px;
  }
}
</style>