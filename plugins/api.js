export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  
  // Создаем объект API
  const api = {
    // Базовый URL
    baseUrl: config.public.apiBaseUrl,
    
    // Общая функция для запросов
    async request(endpoint, options = {}) {
      try {
        const url = `${this.baseUrl}${endpoint}`
        const defaultOptions = {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          }
        }
        
        const finalOptions = { ...defaultOptions, ...options }
        
        // Добавляем токен авторизации, если есть
        const token = useCookie('auth_token').value
        if (token) {
          finalOptions.headers.Authorization = `Bearer ${token}`
        }
        
        const response = await $fetch(url, finalOptions)
        return response
        
      } catch (error) {
        console.error('API Error:', error)
        
        // Обработка ошибок
        if (error.status === 401) {
          // Перенаправляем на страницу входа если не авторизован
          navigateTo('/admin/login')
        }
        
        return {
          success: false,
          message: error.message || 'Ошибка сети',
          error: error.data || null
        }
      }
    },
    
    // Методы для туров
    async getTours() {
      return await this.request('/tours')
    },
    
    async getTour(id) {
      return await this.request(`/tours/${id}`)
    },
    
    async getTourDates(tourId) {
      return await this.request(`/dates/tour/${tourId}`)
    },
    
    // Методы для бронирования
    async createBooking(bookingData) {
      return await this.request('/bookings', {
        method: 'POST',
        body: bookingData
      })
    },
    
    async getBooking(id) {
      return await this.request(`/bookings/${id}`)
    },
    
    // Методы для админки
    async adminLogin(credentials) {
      return await this.request('/admin/login', {
        method: 'POST',
        body: credentials
      })
    },
    
    async adminAddTourDate(dateData) {
      return await this.request('/admin/dates', {
        method: 'POST',
        body: dateData
      })
    },
    
    async adminGetBookings() {
      return await this.request('/admin/bookings')
    },
    
    async adminUpdateBooking(id, data) {
      return await this.request(`/admin/bookings/${id}`, {
        method: 'PUT',
        body: data
      })
    },
    
    // Загрузка файлов (например, фото туров)
    async uploadFile(file, type = 'tour') {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('type', type)
      
      return await this.request('/upload', {
        method: 'POST',
        body: formData,
        headers: {
          // Заголовок Content-Type не указываем для FormData
        }
      })
    }
  }
  
  // Добавляем $api в контекст приложения
  return {
    provide: {
      api
    }
  }
})