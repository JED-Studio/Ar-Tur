<template>
    <div class="admin-panel">
        <!-- Форма входа -->
        <div v-if="!isAuthenticated" class="login-container">
            <div class="login-card">
                <h2>Вход в админ панель</h2>
                <form @submit.prevent="login" class="login-form">
                    <div class="form-group">
                        <label for="username">Логин</label>
                        <input 
                            type="text" 
                            id="username"
                            v-model="loginForm.username"
                            required
                            placeholder="Введите логин"
                        >
                    </div>
                    
                    <div class="form-group">
                        <label for="password">Пароль</label>
                        <input 
                            type="password" 
                            id="password"
                            v-model="loginForm.password"
                            required
                            placeholder="Введите пароль"
                        >
                    </div>
                    
                    <button type="submit" class="login-btn" :disabled="isLoggingIn">
                        {{ isLoggingIn ? 'Вход...' : 'Войти' }}
                    </button>
                    
                    <div v-if="loginError" class="error-message">
                        {{ loginError }}
                    </div>
                </form>
            </div>
        </div>
        
        <!-- Админ панель -->
        <div v-else class="admin-container">
            <div class="admin-header">
                <h1>Панель администратора</h1>
                <div class="admin-info">
                    <span>Вы вошли как: <strong>{{ user.username }}</strong></span>
                    <button @click="logout" class="logout-btn">Выйти</button>
                </div>
            </div>
            
            <div class="admin-grid">
                <!-- Добавление новых дат -->
                <div class="admin-card">
                    <h2>Добавить новые даты тура</h2>
                    <form @submit.prevent="addTourDate" class="admin-form">
                        <div class="form-row">
                            <div class="form-group">
                                <label>Дата начала:</label>
                                <input type="date" v-model="newDate.startDate" required>
                            </div>
                            <div class="form-group">
                                <label>Дата окончания:</label>
                                <input type="date" v-model="newDate.endDate" required>
                            </div>
                        </div>
                        <div class="form-group">
                            <label>Максимальное количество человек:</label>
                            <input type="number" v-model="newDate.maxPersons" min="1" max="50" required>
                        </div>
                        <button type="submit" class="btn-primary" :disabled="isAddingDate">
                            {{ isAddingDate ? 'Добавление...' : 'Добавить даты' }}
                        </button>
                    </form>
                </div>
                
                <!-- Список бронирований -->
                <div class="admin-card">
                    <div class="card-header">
                        <h2>Бронирования</h2>
                        <button @click="fetchBookings" class="refresh-btn" title="Обновить">
                            🔄
                        </button>
                    </div>
                    
                    <div class="filters">
                        <select v-model="bookingFilter" @change="filterBookings">
                            <option value="all">Все бронирования</option>
                            <option value="pending">Ожидают подтверждения</option>
                            <option value="confirmed">Подтвержденные</option>
                            <option value="cancelled">Отмененные</option>
                        </select>
                    </div>
                    
                    <div class="bookings-list">
                        <div v-if="filteredBookings.length === 0" class="empty-state">
                            Нет бронирований
                        </div>
                        
                        <div v-for="booking in filteredBookings" :key="booking.id" class="booking-item">
                            <div class="booking-header">
                                <span class="booking-id">Бронирование #{{ booking.id }}</span>
                                <span class="booking-status" :class="booking.status">
                                    {{ getStatusText(booking.status) }}
                                </span>
                            </div>
                            <div class="booking-info">
                                <p><strong>👤 {{ booking.first_name }} {{ booking.last_name }}</strong></p>
                                <p>📅 {{ formatDate(booking.start_date) }} - {{ formatDate(booking.end_date) }}</p>
                                <p>👥 {{ booking.persons }} человек</p>
                                <p>📞 {{ booking.phone }}</p>
                                <p v-if="booking.email">📧 {{ booking.email }}</p>
                                <p v-if="booking.notes">💭 {{ booking.notes }}</p>
                                <p class="booking-date">📅 Забронировано: {{ formatDateTime(booking.created_at) }}</p>
                            </div>
                            <div class="booking-actions">
                                <button v-if="booking.status === 'pending'" 
                                        @click="updateBookingStatus(booking.id, 'confirmed')" 
                                        class="btn-success">
                                    ✅ Подтвердить
                                </button>
                                <button v-if="booking.status === 'pending' || booking.status === 'confirmed'"
                                        @click="updateBookingStatus(booking.id, 'cancelled')"
                                        class="btn-danger">
                                    ❌ Отменить
                                </button>
                                <button v-if="booking.status === 'cancelled'"
                                        @click="updateBookingStatus(booking.id, 'pending')"
                                        class="btn-warning">
                                    ↩️ Восстановить
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Управление датами туров -->
                <div class="admin-card">
                    <div class="card-header">
                        <h2>Управление датами туров</h2>
                        <button @click="fetchAllDates" class="refresh-btn" title="Обновить">
                            🔄
                        </button>
                    </div>
                    
                    <div class="dates-list">
                        <div v-if="tourDates.length === 0" class="empty-state">
                            Нет добавленных дат
                        </div>
                        
                        <div v-for="date in tourDates" :key="date.id" class="date-item">
                            <div class="date-info">
                                <p class="date-range">
                                    📅 {{ formatDate(date.start_date) }} - {{ formatDate(date.end_date) }}
                                    <span class="duration">({{ date.duration }} {{ getDayWord(date.duration) }})</span>
                                </p>
                                <p>👥 Макс. человек: {{ date.max_persons }}</p>
                                <p :class="date.is_available ? 'available' : 'unavailable'">
                                    {{ date.is_available ? '✅ Доступно' : '❌ Недоступно' }}
                                </p>
                            </div>
                            <div class="date-actions">
                                <button @click="toggleDateAvailability(date.id, date.is_available ? 0 : 1)"
                                        :class="date.is_available ? 'btn-danger' : 'btn-success'">
                                    {{ date.is_available ? 'Скрыть' : 'Показать' }}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Статистика -->
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-number">{{ stats.totalBookings }}</div>
                    <div class="stat-label">Всего бронирований</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">{{ stats.pendingBookings }}</div>
                    <div class="stat-label">Ожидают подтверждения</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">{{ stats.availableDates }}</div>
                    <div class="stat-label">Доступных дат</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">{{ stats.totalDates }}</div>
                    <div class="stat-label">Всего дат</div>
                </div>
            </div>
        </div>
        
        <!-- Уведомления -->
        <div v-if="notification.show" :class="['notification', notification.type]">
            <p>{{ notification.message }}</p>
            <button @click="hideNotification">×</button>
        </div>
    </div>
</template>

<script>
import { defineComponent, ref, reactive, computed, onMounted } from 'vue'

export default defineComponent({
    setup() {
        const API_URL = 'http://localhost/api.php'
        
        // Состояние аутентификации
        const isAuthenticated = ref(false)
        const user = ref(null)
        const isLoggingIn = ref(false)
        const loginError = ref('')
        
        // Форма входа
        const loginForm = reactive({
            username: '',
            password: ''
        })
        
        // Данные админ панели
        const tourDates = ref([])
        const bookings = ref([])
        const bookingFilter = ref('all')
        const isAddingDate = ref(false)
        
        // Новая дата
        const newDate = reactive({
            startDate: '',
            endDate: '',
            maxPersons: 10
        })
        
        // Уведомления
        const notification = reactive({
            show: false,
            message: '',
            type: 'success'
        })
        
        // Статистика
        const stats = reactive({
            totalBookings: 0,
            pendingBookings: 0,
            availableDates: 0,
            totalDates: 0
        })
        
        // Проверка авторизации при загрузке
        const checkAuth = () => {
            const token = localStorage.getItem('admin_token')
            const savedUser = localStorage.getItem('admin_user')
            
            if (token && savedUser) {
                isAuthenticated.value = true
                user.value = JSON.parse(savedUser)
                fetchData()
            }
        }
        
        // Вход в систему
        const login = async () => {
            isLoggingIn.value = true
            loginError.value = ''
            
            try {
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        action: 'login',
                        username: loginForm.username,
                        password: loginForm.password
                    })
                })
                
                const result = await response.json()
                
                if (result.success) {
                    localStorage.setItem('admin_token', result.token)
                    localStorage.setItem('admin_user', JSON.stringify(result.user))
                    
                    isAuthenticated.value = true
                    user.value = result.user
                    
                    showNotification('Успешный вход!', 'success')
                    fetchData()
                } else {
                    loginError.value = result.error || 'Ошибка авторизации'
                    showNotification(loginError.value, 'error')
                }
            } catch (error) {
                loginError.value = 'Ошибка соединения с сервером'
                showNotification(loginError.value, 'error')
            } finally {
                isLoggingIn.value = false
            }
        }
        
        // Выход из системы
        const logout = () => {
            localStorage.removeItem('admin_token')
            localStorage.removeItem('admin_user')
            isAuthenticated.value = false
            user.value = null
            showNotification('Вы вышли из системы', 'info')
        }
        
        // Загрузка данных
        const fetchData = async () => {
            await Promise.all([
                fetchAllDates(),
                fetchBookings()
            ])
        }
        
        // Получение всех дат (включая недоступные)
        const fetchAllDates = async () => {
            try {
                const token = localStorage.getItem('admin_token')
                const response = await fetch(`${API_URL}?action=all_dates`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                })
                
                const result = await response.json()
                
                if (result.error) {
                    if (result.error === 'Доступ запрещен') {
                        logout()
                    }
                    showNotification(result.error, 'error')
                    return
                }
                
                tourDates.value = result
                calculateStats()
            } catch (error) {
                console.error('Error fetching dates:', error)
                showNotification('Ошибка загрузки дат', 'error')
            }
        }
        
        // Получение бронирований
        const fetchBookings = async () => {
            try {
                const token = localStorage.getItem('admin_token')
                const response = await fetch(`${API_URL}?action=bookings`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                })
                
                const result = await response.json()
                
                if (result.error) {
                    if (result.error === 'Доступ запрещен') {
                        logout()
                    }
                    showNotification(result.error, 'error')
                    return
                }
                
                bookings.value = result
                calculateStats()
            } catch (error) {
                console.error('Error fetching bookings:', error)
                showNotification('Ошибка загрузки бронирований', 'error')
            }
        }
        
        // Добавление новой даты
        const addTourDate = async () => {
            if (!newDate.startDate || !newDate.endDate) {
                showNotification('Заполните все поля', 'error')
                return
            }
            
            isAddingDate.value = true
            
            try {
                const token = localStorage.getItem('admin_token')
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        action: 'add_date',
                        start_date: newDate.startDate,
                        end_date: newDate.endDate,
                        max_persons: newDate.maxPersons
                    })
                })
                
                const result = await response.json()
                
                if (result.success) {
                    showNotification('Даты успешно добавлены!', 'success')
                    newDate.startDate = ''
                    newDate.endDate = ''
                    newDate.maxPersons = 10
                    fetchAllDates()
                } else {
                    showNotification(result.error, 'error')
                }
            } catch (error) {
                showNotification('Ошибка соединения с сервером', 'error')
            } finally {
                isAddingDate.value = false
            }
        }
        
        // Обновление статуса бронирования
        const updateBookingStatus = async (bookingId, status) => {
            try {
                const token = localStorage.getItem('admin_token')
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        action: 'update_booking_status',
                        booking_id: bookingId,
                        status: status
                    })
                })
                
                const result = await response.json()
                
                if (result.success) {
                    showNotification(`Статус бронирования обновлен на: ${getStatusText(status)}`, 'success')
                    fetchBookings()
                } else {
                    showNotification(result.error, 'error')
                }
            } catch (error) {
                showNotification('Ошибка обновления статуса', 'error')
            }
        }
        
        // Изменение доступности даты
        const toggleDateAvailability = async (dateId, isAvailable) => {
            try {
                const token = localStorage.getItem('admin_token')
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        action: 'update_date_availability',
                        date_id: dateId,
                        is_available: isAvailable
                    })
                })
                
                const result = await response.json()
                
                if (result.success) {
                    showNotification(`Доступность даты изменена`, 'success')
                    fetchAllDates()
                } else {
                    showNotification(result.error, 'error')
                }
            } catch (error) {
                showNotification('Ошибка изменения доступности', 'error')
            }
        }
        
        // Фильтрация бронирований
        const filteredBookings = computed(() => {
            if (bookingFilter.value === 'all') {
                return bookings.value
            }
            return bookings.value.filter(booking => booking.status === bookingFilter.value)
        })
        
        const filterBookings = () => {
            // Фильтрация происходит автоматически через computed свойство
        }
        
        // Расчет статистики
        const calculateStats = () => {
            stats.totalBookings = bookings.value.length
            stats.pendingBookings = bookings.value.filter(b => b.status === 'pending').length
            
            stats.totalDates = tourDates.value.length
            stats.availableDates = tourDates.value.filter(d => d.is_available).length
        }
        
        // Форматирование дат
        const formatDate = (dateString) => {
            const date = new Date(dateString)
            return date.toLocaleDateString('ru-RU')
        }
        
        const formatDateTime = (dateTimeString) => {
            const date = new Date(dateTimeString)
            return date.toLocaleString('ru-RU')
        }
        
        const getStatusText = (status) => {
            const statusMap = {
                'pending': 'Ожидает',
                'confirmed': 'Подтверждено',
                'cancelled': 'Отменено'
            }
            return statusMap[status] || status
        }
        
        const getDayWord = (days) => {
            if (days % 10 === 1 && days % 100 !== 11) return 'день'
            if ([2,3,4].includes(days % 10) && ![12,13,14].includes(days % 100)) return 'дня'
            return 'дней'
        }
        
        // Уведомления
        const showNotification = (message, type = 'success') => {
            notification.message = message
            notification.type = type
            notification.show = true
            
            setTimeout(() => {
                hideNotification()
            }, 5000)
        }
        
        const hideNotification = () => {
            notification.show = false
        }
        
        onMounted(() => {
            checkAuth()
            
            // Устанавливаем минимальную дату как сегодня
            const today = new Date().toISOString().split('T')[0]
            newDate.startDate = today
            
            // Автоматически устанавливаем endDate на 3 дня позже
            const endDate = new Date()
            endDate.setDate(endDate.getDate() + 3)
            newDate.endDate = endDate.toISOString().split('T')[0]
        })
        
        return {
            // Состояние
            isAuthenticated,
            user,
            isLoggingIn,
            loginError,
            loginForm,
            tourDates,
            bookings,
            bookingFilter,
            isAddingDate,
            newDate,
            notification,
            stats,
            
            // Computed
            filteredBookings,
            
            // Методы
            login,
            logout,
            fetchBookings,
            fetchAllDates,
            addTourDate,
            updateBookingStatus,
            toggleDateAvailability,
            filterBookings,
            formatDate,
            formatDateTime,
            getStatusText,
            getDayWord,
            showNotification,
            hideNotification
        }
    }
})
</script>

<style scoped>
.admin-panel {
    min-height: 100vh;
    background: #f5f5f5;
}

/* Форма входа */
.login-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    padding: 20px;
}

.login-card {
    background: white;
    border-radius: 20px;
    padding: 40px;
    width: 100%;
    max-width: 400px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
}

.login-card h2 {
    margin: 0 0 30px 0;
    text-align: center;
    color: #333;
}

.login-form .form-group {
    margin-bottom: 20px;
}

.login-form label {
    display: block;
    margin-bottom: 8px;
    color: #555;
    font-weight: 500;
}

.login-form input {
    width: 100%;
    padding: 12px 16px;
    border: 2px solid #e0e0e0;
    border-radius: 10px;
    font-size: 1rem;
    transition: border-color 0.2s;
}

.login-form input:focus {
    outline: none;
    border-color: #00ce62;
}

.login-btn {
    width: 100%;
    background: #00ce62;
    color: white;
    border: none;
    padding: 14px;
    border-radius: 10px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
}

.login-btn:hover:not(:disabled) {
    background: #00b854;
}

.login-btn:disabled {
    background: #ccc;
    cursor: not-allowed;
}

.error-message {
    margin-top: 15px;
    padding: 10px;
    background: #ffebee;
    color: #c62828;
    border-radius: 8px;
    font-size: 0.9rem;
}

/* Админ панель */
.admin-container {
    padding: 30px;
    max-width: 1400px;
    margin: 0 auto;
}

.admin-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 40px;
    padding: 20px;
    background: white;
    border-radius: 15px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
}

.admin-header h1 {
    margin: 0;
    color: #333;
}

.admin-info {
    display: flex;
    align-items: center;
    gap: 20px;
    color: #666;
}

.logout-btn {
    background: #ff4444;
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.2s;
}

.logout-btn:hover {
    background: #cc0000;
}

.admin-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: 30px;
    margin-bottom: 30px;
}

.admin-card {
    background: white;
    border-radius: 15px;
    padding: 25px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
}

.card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}

.card-header h2 {
    margin: 0;
    color: #444;
    font-size: 1.3rem;
}

.refresh-btn {
    background: none;
    border: none;
    font-size: 1.2rem;
    cursor: pointer;
    color: #666;
    transition: all 0.2s;
}

.refresh-btn:hover {
    color: #00ce62;
    transform: rotate(180deg);
}

/* Формы */
.admin-form {
    margin-bottom: 20px;
}

.form-row {
    display: flex;
    gap: 15px;
    margin-bottom: 15px;
}

.form-row .form-group {
    flex: 1;
}

.form-group label {
    display: block;
    margin-bottom: 8px;
    color: #666;
    font-weight: 500;
    font-size: 0.9rem;
}

.form-group input,
.form-group select {
    width: 100%;
    padding: 10px 12px;
    border: 2px solid #e0e0e0;
    border-radius: 8px;
    font-size: 0.95rem;
    transition: border-color 0.2s;
}

.form-group input:focus,
.form-group select:focus {
    outline: none;
    border-color: #00ce62;
}

.btn-primary,
.btn-success,
.btn-danger,
.btn-warning {
    padding: 10px 20px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    font-size: 0.9rem;
    transition: all 0.2s;
}

.btn-primary {
    background: #00ce62;
    color: white;
}

.btn-primary:hover:not(:disabled) {
    background: #00b854;
    transform: translateY(-2px);
}

.btn-primary:disabled {
    background: #ccc;
    cursor: not-allowed;
}

.btn-success {
    background: #28a745;
    color: white;
}

.btn-success:hover {
    background: #218838;
}

.btn-danger {
    background: #dc3545;
    color: white;
}

.btn-danger:hover {
    background: #c82333;
}

.btn-warning {
    background: #ffc107;
    color: #333;
}

.btn-warning:hover {
    background: #e0a800;
}

/* Фильтры */
.filters {
    margin-bottom: 20px;
}

.filters select {
    width: 100%;
    padding: 10px 12px;
    border: 2px solid #e0e0e0;
    border-radius: 8px;
    font-size: 0.95rem;
    background: white;
    cursor: pointer;
}

.filters select:focus {
    outline: none;
    border-color: #00ce62;
}

/* Списки */
.bookings-list,
.dates-list {
    max-height: 500px;
    overflow-y: auto;
}

.empty-state {
    text-align: center;
    padding: 40px 20px;
    color: #999;
    font-style: italic;
}

.booking-item,
.date-item {
    border: 1px solid #eee;
    border-radius: 10px;
    padding: 15px;
    margin-bottom: 15px;
    background: #fafafa;
}

.booking-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
    padding-bottom: 10px;
    border-bottom: 1px solid #eee;
}

.booking-id {
    font-weight: bold;
    color: #666;
    font-size: 0.9rem;
}

.booking-status {
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 600;
}

.booking-status.pending {
    background: #fff3cd;
    color: #856404;
}

.booking-status.confirmed {
    background: #d4edda;
    color: #155724;
}

.booking-status.cancelled {
    background: #f8d7da;
    color: #721c24;
}

.booking-info p {
    margin: 6px 0;
    font-size: 0.9rem;
    color: #555;
    line-height: 1.4;
}

.booking-info strong {
    color: #333;
}

.booking-date {
    font-size: 0.8rem !important;
    color: #888 !important;
    margin-top: 10px !important;
    padding-top: 10px;
    border-top: 1px dashed #ddd;
}

.booking-actions {
    display: flex;
    gap: 10px;
    margin-top: 15px;
    flex-wrap: wrap;
}

.date-info {
    margin-bottom: 10px;
}

.date-range {
    font-weight: 600;
    color: #333;
    margin-bottom: 5px !important;
}

.date-range .duration {
    font-weight: normal;
    color: #666;
}

.date-info p {
    margin: 3px 0;
    font-size: 0.9rem;
    color: #555;
}

.available {
    color: #28a745;
    font-weight: 600;
}

.unavailable {
    color: #dc3545;
    font-weight: 600;
}

.date-actions {
    display: flex;
    justify-content: flex-end;
}

/* Статистика */
.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    margin-top: 30px;
}

.stat-card {
    background: white;
    border-radius: 15px;
    padding: 25px;
    text-align: center;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
}

.stat-number {
    font-size: 2.5rem;
    font-weight: 700;
    color: #00ce62;
    margin-bottom: 10px;
}

.stat-label {
    color: #666;
    font-size: 0.9rem;
}

/* Уведомления */
.notification {
    position: fixed;
    bottom: 20px;
    right: 20px;
    padding: 16px 20px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    max-width: 400px;
    z-index: 1001;
    animation: slideIn 0.3s ease;
}

.notification.success {
    background: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
}

.notification.error {
    background: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
}

.notification.info {
    background: #d1ecf1;
    color: #0c5460;
    border: 1px solid #bee5eb;
}

.notification button {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: inherit;
    line-height: 1;
    opacity: 0.7;
}

.notification button:hover {
    opacity: 1;
}

@keyframes slideIn {
    from {
        transform: translateY(100%);
        opacity: 0;
    }
    to {
        transform: translateY(0);
        opacity: 1;
    }
}

/* Адаптивность */
@media (max-width: 768px) {
    .admin-container {
        padding: 15px;
    }
    
    .admin-header {
        flex-direction: column;
        gap: 15px;
        text-align: center;
    }
    
    .admin-grid {
        grid-template-columns: 1fr;
    }
    
    .form-row {
        flex-direction: column;
        gap: 10px;
    }
    
    .booking-actions {
        flex-direction: column;
    }
    
    .booking-actions button {
        width: 100%;
    }
    
    .notification {
        left: 20px;
        right: 20px;
        max-width: none;
    }
}

@media (max-width: 480px) {
    .login-card {
        padding: 25px;
    }
    
    .admin-card {
        padding: 20px;
    }
    
    .stats-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}
</style>