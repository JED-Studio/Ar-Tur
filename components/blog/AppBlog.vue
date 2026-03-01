<template>
    <div class="blog-page">
        <!-- Хедер блога -->
        <header class="blog-header">
            <div class="blog-header__content">
                <h1 class="blog-title">📝 Блог о путешествиях</h1>
                <p class="blog-subtitle">Советы, истории и полезная информация для ваших путешествий по Дагестану</p>
                
                <!-- Поиск и фильтры -->
                <div class="blog-controls">
                    <div class="search-box">
                        <input 
                            v-model="searchQuery"
                            type="text" 
                            placeholder="Поиск статей..."
                            class="search-input"
                        >
                        <span class="search-icon">🔍</span>
                    </div>
                    
                    <div class="filter-tabs">
                        <button 
                            v-for="category in categories" 
                            :key="category.id"
                            class="filter-tab"
                            :class="{ 'filter-tab--active': activeCategory === category.id }"
                            @click="setCategory(category.id)"
                        >
                            {{ category.name }}
                            <span class="tab-count">{{ category.count }}</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>

        <!-- Основной контент -->
        <main class="blog-content">
            <div class="blog-container">
                <!-- Featured статьи -->
                <section v-if="featuredPosts.length > 0" class="featured-section">
                    <h2 class="section-title">🔥 Популярные статьи</h2>
                    <div class="featured-grid">
                        <article 
                            v-for="post in featuredPosts" 
                            :key="post.id"
                            class="featured-card"
                            @click="openPost(post)"
                        >
                            <div class="featured-image">
                                <img :src="post.image" :alt="post.title">
                                <div class="featured-badge">Избранное</div>
                                <div class="reading-time">{{ post.readingTime }}</div>
                            </div>
                            <div class="featured-content">
                                <div class="post-meta">
                                    <span class="post-category" :class="`category-${post.category}`">
                                        {{ getCategoryName(post.category) }}
                                    </span>
                                    <span class="post-date">{{ formatDate(post.date) }}</span>
                                </div>
                                <h3 class="post-title">{{ post.title }}</h3>
                                <p class="post-excerpt">{{ post.excerpt }}</p>
                                <div class="post-stats">
                                    <span class="stat">
                                        <span class="stat-icon">👁️</span>
                                        {{ post.views }}
                                    </span>
                                    <span class="stat">
                                        <span class="stat-icon">💬</span>
                                        {{ post.comments }}
                                    </span>
                                    <span class="stat">
                                        <span class="stat-icon">❤️</span>
                                        {{ post.likes }}
                                    </span>
                                </div>
                                <div class="author-info">
                                    <img :src="post.author.avatar" :alt="post.author.name" class="author-avatar">
                                    <div class="author-details">
                                        <span class="author-name">{{ post.author.name }}</span>
                                        <span class="author-role">{{ post.author.role }}</span>
                                    </div>
                                </div>
                            </div>
                        </article>
                    </div>
                </section>

                <!-- Основная сетка статей -->
                <section class="posts-section">
                    <div class="posts-header">
                        <h2 class="section-title">
                            {{ activeCategory === 'all' ? 'Все статьи' : getCategoryName(activeCategory) }}
                            <span class="posts-count">({{ filteredPosts.length }})</span>
                        </h2>
                        
                        <div class="sort-controls">
                            <select v-model="sortBy" class="sort-select">
                                <option value="newest">Сначала новые</option>
                                <option value="oldest">Сначала старые</option>
                                <option value="popular">По популярности</option>
                            </select>
                        </div>
                    </div>

                    <div class="posts-grid">
                        <article 
                            v-for="post in paginatedPosts" 
                            :key="post.id"
                            class="post-card"
                            @click="openPost(post)"
                        >
                            <div class="post-image">
                                <img :src="post.image" :alt="post.title">
                                <div class="post-category-badge" :class="`category-${post.category}`">
                                    {{ getCategoryName(post.category) }}
                                </div>
                                <div class="reading-time">{{ post.readingTime }}</div>
                            </div>
                            
                            <div class="post-content">
                                <h3 class="post-title">{{ post.title }}</h3>
                                <p class="post-excerpt">{{ post.excerpt }}</p>
                                
                                <div class="post-meta">
                                    <div class="author-mini">
                                        <img :src="post.author.avatar" :alt="post.author.name" class="author-avatar-mini">
                                        <span class="author-name-mini">{{ post.author.name }}</span>
                                    </div>
                                    <span class="post-date">{{ formatDate(post.date) }}</span>
                                </div>
                                
                                <div class="post-stats">
                                    <span class="stat">
                                        <span class="stat-icon">👁️</span>
                                        {{ post.views }}
                                    </span>
                                    <span class="stat">
                                        <span class="stat-icon">💬</span>
                                        {{ post.comments }}
                                    </span>
                                </div>
                            </div>
                        </article>
                    </div>

                    <!-- Пагинация -->
                    <div v-if="totalPages > 1" class="pagination">
                        <button 
                            class="pagination-btn"
                            :disabled="currentPage === 1"
                            @click="changePage(currentPage - 1)"
                        >
                            ← Назад
                        </button>
                        
                        <div class="pagination-numbers">
                            <button 
                                v-for="page in visiblePages" 
                                :key="page"
                                class="pagination-number"
                                :class="{ 'pagination-number--active': currentPage === page }"
                                @click="changePage(page)"
                            >
                                {{ page }}
                            </button>
                            
                            <span v-if="showEllipsis" class="pagination-ellipsis">...</span>
                        </div>
                        
                        <button 
                            class="pagination-btn"
                            :disabled="currentPage === totalPages"
                            @click="changePage(currentPage + 1)"
                        >
                            Вперед →
                        </button>
                    </div>
                </section>

                <!-- Sidebar -->
                <aside class="blog-sidebar">
                    <!-- О блоге -->
                    <div class="sidebar-widget">
                        <h3 class="widget-title">О нашем блоге</h3>
                        <p class="widget-text">
                            Делимся полезными советами, историями путешественников и секретными местами Дагестана. 
                            Присоединяйтесь к нашему сообществу!
                        </p>
                        <button class="subscribe-btn" @click="showSubscribeModal = true">
                            📧 Подписаться на обновления
                        </button>
                    </div>

                    <!-- Популярные теги -->
                    <div class="sidebar-widget">
                        <h3 class="widget-title">Популярные теги</h3>
                        <div class="tags-cloud">
                            <span 
                                v-for="tag in popularTags" 
                                :key="tag.name"
                                class="tag"
                                :class="`tag--${tag.size}`"
                                @click="searchByTag(tag.name)"
                            >
                                #{{ tag.name }}
                            </span>
                        </div>
                    </div>

                    <!-- Последние комментарии -->
                    <div class="sidebar-widget">
                        <h3 class="widget-title">Последние комментарии</h3>
                        <div class="comments-list">
                            <div 
                                v-for="comment in recentComments" 
                                :key="comment.id"
                                class="comment-item"
                            >
                                <div class="comment-author">
                                    <img :src="comment.avatar" :alt="comment.author" class="comment-avatar">
                                    <span class="comment-author-name">{{ comment.author }}</span>
                                </div>
                                <p class="comment-text">{{ comment.text }}</p>
                                <span class="comment-post">{{ comment.postTitle }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Архив -->
                    <div class="sidebar-widget">
                        <h3 class="widget-title">Архив по месяцам</h3>
                        <div class="archive-list">
                            <button 
                                v-for="month in archiveMonths" 
                                :key="month.period"
                                class="archive-item"
                                @click="filterByMonth(month.period)"
                            >
                                <span class="archive-period">{{ month.period }}</span>
                                <span class="archive-count">{{ month.count }}</span>
                            </button>
                        </div>
                    </div>
                </aside>
            </div>
        </main>

        <!-- Модальное окно подписки -->
        <div v-if="showSubscribeModal" class="modal-overlay" @click="showSubscribeModal = false">
            <div class="modal-content" @click.stop>
                <button class="modal-close" @click="showSubscribeModal = false">✕</button>
                <h3>Подписаться на обновления</h3>
                <p>Получайте новые статьи и советы о путешествиях первыми!</p>
                <form @submit.prevent="subscribe" class="subscribe-form">
                    <input 
                        v-model="subscribeEmail"
                        type="email" 
                        placeholder="Ваш email" 
                        required
                        class="subscribe-input"
                    >
                    <button type="submit" class="subscribe-submit">Подписаться</button>
                </form>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Состояния
const searchQuery = ref('')
const activeCategory = ref('all')
const sortBy = ref('newest')
const currentPage = ref(1)
const postsPerPage = ref(6)
const showSubscribeModal = ref(false)
const subscribeEmail = ref('')

// Данные блога
const categories = ref([
    { id: 'all', name: 'Все статьи', count: 28 },
    { id: 'tips', name: 'Советы', count: 8 },
    { id: 'stories', name: 'Истории', count: 6 },
    { id: 'guides', name: 'Гайды', count: 7 },
    { id: 'news', name: 'Новости', count: 5 },
    { id: 'reviews', name: 'Отзывы', count: 2 }
])

const blogPosts = ref([
    {
        id: 1,
        title: '10 вещей, которые нужно взять в горный поход по Дагестану',
        excerpt: 'Полный список необходимого снаряжения и одежды для комфортного путешествия по горам Дагестана.',
        content: '...',
        image: '/img/blog/hiking-gear.jpg',
        category: 'tips',
        date: new Date('2024-10-15'),
        readingTime: '5 мин',
        views: 1247,
        likes: 89,
        comments: 23,
        isFeatured: true,
        tags: ['снаряжение', 'горы', 'советы'],
        author: {
            name: 'Александр Петров',
            role: 'Профессиональный гид',
            avatar: '/img/authors/author1.jpg'
        }
    },
    {
        id: 2,
        title: 'Неделя в горах: история нашего путешествия по Сулакскому каньону',
        excerpt: 'Личный опыт недельного треккинга по самым живописным местам Дагестана.',
        content: '...',
        image: '/img/blog/canyon-story.jpg',
        category: 'stories',
        date: new Date('2024-10-12'),
        readingTime: '8 мин',
        views: 892,
        likes: 67,
        comments: 15,
        isFeatured: true,
        tags: ['история', 'треккинг', 'каньон'],
        author: {
            name: 'Мария Иванова',
            role: 'Путешественник',
            avatar: '/img/authors/author2.jpg'
        }
    },
    {
        id: 3,
        title: 'Полный гид по Дербенту: что посмотреть в древнем городе',
        excerpt: 'Маршруты, достопримечательности и секретные места самого старого города России.',
        content: '...',
        image: '/img/blog/derbent-guide.jpg',
        category: 'guides',
        date: new Date('2024-10-08'),
        readingTime: '6 мин',
        views: 1563,
        likes: 112,
        comments: 31,
        isFeatured: false,
        tags: ['гид', 'Дербент', 'достопримечательности'],
        author: {
            name: 'Сергей Волков',
            role: 'Историк-краевед',
            avatar: '/img/authors/author3.jpg'
        }
    },
    {
        id: 4,
        title: 'Лучшее время для посещения Дагестана: сезонный календарь',
        excerpt: 'Когда ехать, чтобы застать цветение альпийских лугов или золотую осень в горах.',
        content: '...',
        image: '/img/blog/seasons.jpg',
        category: 'tips',
        date: new Date('2024-10-05'),
        readingTime: '4 мин',
        views: 734,
        likes: 45,
        comments: 12,
        isFeatured: false,
        tags: ['сезоны', 'погода', 'советы'],
        author: {
            name: 'Александр Петров',
            role: 'Профессиональный гид',
            avatar: '/img/authors/author1.jpg'
        }
    },
    {
        id: 5,
        title: 'Национальная кухня Дагестана: что попробовать обязательно',
        excerpt: 'От хинкала до чуду - гид по самым вкусным блюдам дагестанской кухни.',
        content: '...',
        image: '/img/blog/cuisine.jpg',
        category: 'guides',
        date: new Date('2024-10-01'),
        readingTime: '7 мин',
        views: 987,
        likes: 78,
        comments: 19,
        isFeatured: true,
        tags: ['кухня', 'еда', 'традиции'],
        author: {
            name: 'Аиша Магомедова',
            role: 'Шеф-повар',
            avatar: '/img/authors/author4.jpg'
        }
    },
    {
        id: 6,
        title: 'Фототур по Дагестану: лучшие локации для съемки',
        excerpt: 'Секретные места и ракурсы для потрясающих фотографий горных пейзажей.',
        content: '...',
        image: '/img/blog/photography.jpg',
        category: 'tips',
        date: new Date('2024-09-28'),
        readingTime: '5 мин',
        views: 1123,
        likes: 94,
        comments: 27,
        isFeatured: false,
        tags: ['фото', 'пейзажи', 'советы'],
        author: {
            name: 'Дмитрий Соколов',
            role: 'Фотограф',
            avatar: '/img/authors/author5.jpg'
        }
    }
])

// Вычисляемые свойства
const featuredPosts = computed(() => {
    return blogPosts.value.filter(post => post.isFeatured)
})

const filteredPosts = computed(() => {
    let posts = blogPosts.value

    // Фильтрация по категории
    if (activeCategory.value !== 'all') {
        posts = posts.filter(post => post.category === activeCategory.value)
    }

    // Поиск
    if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        posts = posts.filter(post => 
            post.title.toLowerCase().includes(query) ||
            post.excerpt.toLowerCase().includes(query) ||
            post.tags.some(tag => tag.toLowerCase().includes(query))
        )
    }

    // Сортировка
    posts = [...posts].sort((a, b) => {
        switch (sortBy.value) {
            case 'newest':
                return new Date(b.date) - new Date(a.date)
            case 'oldest':
                return new Date(a.date) - new Date(b.date)
            case 'popular':
                return b.views - a.views
            default:
                return 0
        }
    })

    return posts
})

const paginatedPosts = computed(() => {
    const start = (currentPage.value - 1) * postsPerPage.value
    const end = start + postsPerPage.value
    return filteredPosts.value.slice(start, end)
})

const totalPages = computed(() => {
    return Math.ceil(filteredPosts.value.length / postsPerPage.value)
})

const visiblePages = computed(() => {
    const pages = []
    const total = totalPages.value
    const current = currentPage.value
    
    if (total <= 7) {
        for (let i = 1; i <= total; i++) {
            pages.push(i)
        }
    } else {
        if (current <= 4) {
            for (let i = 1; i <= 5; i++) pages.push(i)
            pages.push('...')
            pages.push(total)
        } else if (current >= total - 3) {
            pages.push(1)
            pages.push('...')
            for (let i = total - 4; i <= total; i++) pages.push(i)
        } else {
            pages.push(1)
            pages.push('...')
            for (let i = current - 1; i <= current + 1; i++) pages.push(i)
            pages.push('...')
            pages.push(total)
        }
    }
    
    return pages
})

const showEllipsis = computed(() => {
    return totalPages.value > 7
})

const popularTags = computed(() => {
    const allTags = blogPosts.value.flatMap(post => post.tags)
    const tagCounts = {}
    
    allTags.forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1
    })
    
    return Object.entries(tagCounts)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 15)
        .map(([name, count]) => ({
            name,
            count,
            size: count > 5 ? 'large' : count > 2 ? 'medium' : 'small'
        }))
})

const recentComments = computed(() => [
    {
        id: 1,
        author: 'Иван Сидоров',
        avatar: '/img/avatars/user1.jpg',
        text: 'Отличные советы по снаряжению! Воспользовался ими в прошлом походе.',
        postTitle: '10 вещей для горного похода'
    },
    {
        id: 2,
        author: 'Елена Ковалева',
        avatar: '/img/avatars/user2.jpg',
        text: 'Обязательно попробую эти маршруты в следующей поездке!',
        postTitle: 'Гид по Дербенту'
    },
    {
        id: 3,
        author: 'Андрей Попов',
        avatar: '/img/avatars/user3.jpg',
        text: 'Фотографии просто потрясающие! Хочу повторить ваш маршрут.',
        postTitle: 'Фототур по Дагестану'
    }
])

const archiveMonths = computed(() => [
    { period: 'Октябрь 2024', count: 6 },
    { period: 'Сентябрь 2024', count: 8 },
    { period: 'Август 2024', count: 7 },
    { period: 'Июль 2024', count: 5 },
    { period: 'Июнь 2024', count: 4 }
])

// Методы
const getCategoryName = (categoryId) => {
    const category = categories.value.find(cat => cat.id === categoryId)
    return category ? category.name : 'Все статьи'
}

const formatDate = (date) => {
    return new Intl.DateTimeFormat('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(new Date(date))
}

const setCategory = (categoryId) => {
    activeCategory.value = categoryId
    currentPage.value = 1
}

const changePage = (page) => {
    if (page >= 1 && page <= totalPages.value) {
        currentPage.value = page
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }
}

const openPost = (post) => {
    router.push(`/blog/${post.id}`)
}

const searchByTag = (tag) => {
    searchQuery.value = tag
    activeCategory.value = 'all'
}

const filterByMonth = (period) => {
    console.log('Filter by month:', period)
    // Здесь будет логика фильтрации по месяцам
}

const subscribe = () => {
    console.log('Subscribe email:', subscribeEmail.value)
    showSubscribeModal.value = false
    subscribeEmail.value = ''
    // Здесь будет логика подписки
}

// Хук жизненного цикла
onMounted(() => {
    // Можно добавить загрузку данных с API
})
</script>

<style scoped>
.blog-page {
    min-height: 100vh;
    background: #f8f9fa;
}

/* Хедер блога */
.blog-header {
    background: linear-gradient(135deg, #2c5530 0%, #4a7c59 100%);
    color: white;
    padding: 60px 0 40px;
}

.blog-header__content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

.blog-title {
    font-size: 3rem;
    font-weight: 800;
    margin-bottom: 16px;
    text-align: center;
}

.blog-subtitle {
    font-size: 1.2rem;
    text-align: center;
    opacity: 0.9;
    margin-bottom: 40px;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
}

/* Элементы управления */
.blog-controls {
    display: flex;
    flex-direction: column;
    gap: 24px;
    align-items: center;
}

.search-box {
    position: relative;
    max-width: 400px;
    width: 100%;
}

.search-input {
    width: 100%;
    padding: 16px 50px 16px 20px;
    border: none;
    border-radius: 50px;
    font-size: 1rem;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
}

.search-icon {
    position: absolute;
    right: 20px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 1.2rem;
    color: #666;
}

.filter-tabs {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    justify-content: center;
}

.filter-tab {
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.3);
    color: white;
    padding: 10px 20px;
    border-radius: 25px;
    font-size: 0.9rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 8px;
    backdrop-filter: blur(10px);
}

.filter-tab:hover {
    background: rgba(255, 255, 255, 0.2);
    border-color: rgba(255, 255, 255, 0.5);
}

.filter-tab--active {
    background: #d4a574;
    border-color: #d4a574;
    color: white;
}

.tab-count {
    background: rgba(255, 255, 255, 0.2);
    padding: 2px 8px;
    border-radius: 10px;
    font-size: 0.8rem;
}

/* Основной контент */
.blog-content {
    padding: 60px 0;
}

.blog-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    display: grid;
    grid-template-columns: 1fr 300px;
    gap: 40px;
    align-items: start;
}

/* Заголовки секций */
.section-title {
    font-size: 1.8rem;
    font-weight: 700;
    color: #2c5530;
    margin-bottom: 30px;
    display: flex;
    align-items: center;
    gap: 12px;
}

.posts-count {
    font-size: 1rem;
    color: #666;
    font-weight: 400;
}

/* Featured статьи */
.featured-section {
    margin-bottom: 60px;
    grid-column: 1 / -1;
}

.featured-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
    gap: 30px;
}

.featured-card {
    background: white;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
    cursor: pointer;
    transition: all 0.3s ease;
    display: grid;
    grid-template-columns: 1fr 1fr;
}

.featured-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
}

.featured-image {
    position: relative;
    overflow: hidden;
}

.featured-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
}

.featured-card:hover .featured-image img {
    transform: scale(1.05);
}

.featured-badge {
    position: absolute;
    top: 20px;
    left: 20px;
    background: #d4a574;
    color: white;
    padding: 6px 12px;
    border-radius: 12px;
    font-size: 0.8rem;
    font-weight: 600;
}

.reading-time {
    position: absolute;
    bottom: 20px;
    right: 20px;
    background: rgba(0, 0, 0, 0.7);
    color: white;
    padding: 4px 8px;
    border-radius: 8px;
    font-size: 0.8rem;
    backdrop-filter: blur(10px);
}

.featured-content {
    padding: 30px;
    display: flex;
    flex-direction: column;
}

.post-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
}

.post-category {
    padding: 4px 12px;
    border-radius: 12px;
    font-size: 0.8rem;
    font-weight: 600;
}

.category-tips { background: #e8f5e8; color: #2c5530; }
.category-stories { background: #fff3cd; color: #856404; }
.category-guides { background: #d1ecf1; color: #0c5460; }
.category-news { background: #e2e3e5; color: #383d41; }
.category-reviews { background: #f8d7da; color: #721c24; }

.post-date {
    font-size: 0.8rem;
    color: #666;
}

.post-title {
    font-size: 1.4rem;
    font-weight: 700;
    color: #2c5530;
    margin-bottom: 12px;
    line-height: 1.3;
}

.post-excerpt {
    color: #666;
    line-height: 1.6;
    margin-bottom: 20px;
    flex: 1;
}

.post-stats {
    display: flex;
    gap: 16px;
    margin-bottom: 20px;
}

.stat {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 0.8rem;
    color: #666;
}

.stat-icon {
    font-size: 0.9rem;
}

.author-info {
    display: flex;
    align-items: center;
    gap: 12px;
}

.author-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    object-fit: cover;
}

.author-details {
    display: flex;
    flex-direction: column;
}

.author-name {
    font-weight: 600;
    color: #2c5530;
    font-size: 0.9rem;
}

.author-role {
    font-size: 0.8rem;
    color: #666;
}

/* Основные статьи */
.posts-section {
    grid-column: 1;
}

.posts-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
}

.sort-controls {
    display: flex;
    gap: 12px;
}

.sort-select {
    padding: 8px 16px;
    border: 2px solid #e9ecef;
    border-radius: 8px;
    background: white;
    color: #333;
    font-size: 0.9rem;
}

.posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 30px;
    margin-bottom: 40px;
}

.post-card {
    background: white;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
    cursor: pointer;
    transition: all 0.3s ease;
}

.post-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
}

.post-image {
    position: relative;
    height: 200px;
    overflow: hidden;
}

.post-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
}

.post-card:hover .post-image img {
    transform: scale(1.05);
}

.post-category-badge {
    position: absolute;
    top: 12px;
    left: 12px;
    padding: 4px 10px;
    border-radius: 8px;
    font-size: 0.7rem;
    font-weight: 600;
    backdrop-filter: blur(10px);
}

.post-content {
    padding: 20px;
}

.post-title {
    font-size: 1.1rem;
    font-weight: 700;
    color: #2c5530;
    margin-bottom: 8px;
    line-height: 1.3;
}

.post-excerpt {
    color: #666;
    font-size: 0.9rem;
    line-height: 1.5;
    margin-bottom: 16px;
}

.post-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
}

.author-mini {
    display: flex;
    align-items: center;
    gap: 8px;
}

.author-avatar-mini {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    object-fit: cover;
}

.author-name-mini {
    font-size: 0.8rem;
    font-weight: 600;
    color: #2c5530;
}

/* Пагинация */
.pagination {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
}

.pagination-btn {
    padding: 10px 20px;
    border: 2px solid #e9ecef;
    background: white;
    color: #333;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s ease;
    font-weight: 500;
}

.pagination-btn:hover:not(:disabled) {
    border-color: #2c5530;
    color: #2c5530;
}

.pagination-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.pagination-numbers {
    display: flex;
    gap: 8px;
    align-items: center;
}

.pagination-number {
    width: 40px;
    height: 40px;
    border: 2px solid #e9ecef;
    background: white;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s ease;
    font-weight: 500;
}

.pagination-number:hover {
    border-color: #2c5530;
    color: #2c5530;
}

.pagination-number--active {
    background: #2c5530;
    border-color: #2c5530;
    color: white;
}

.pagination-ellipsis {
    color: #666;
    padding: 0 8px;
}

/* Sidebar */
.blog-sidebar {
    display: flex;
    flex-direction: column;
    gap: 30px;
    position: sticky;
    top: 100px;
}

.sidebar-widget {
    background: white;
    padding: 24px;
    border-radius: 16px;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
}

.widget-title {
    font-size: 1.1rem;
    font-weight: 700;
    color: #2c5530;
    margin-bottom: 16px;
}

.widget-text {
    color: #666;
    line-height: 1.5;
    margin-bottom: 16px;
}

.subscribe-btn {
    width: 100%;
    padding: 12px;
    background: #2c5530;
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
}

.subscribe-btn:hover {
    background: #1e3a23;
    transform: translateY(-2px);
}

/* Облако тегов */
.tags-cloud {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.tag {
    padding: 6px 12px;
    background: #f8f9fa;
    color: #666;
    border-radius: 12px;
    font-size: 0.8rem;
    cursor: pointer;
    transition: all 0.3s ease;
}

.tag:hover {
    background: #2c5530;
    color: white;
}

.tag--large { font-size: 0.9rem; padding: 8px 14px; }
.tag--medium { font-size: 0.8rem; padding: 6px 12px; }
.tag--small { font-size: 0.7rem; padding: 4px 10px; }

/* Комментарии */
.comments-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.comment-item {
    padding: 16px;
    background: #f8f9fa;
    border-radius: 12px;
}

.comment-author {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
}

.comment-avatar {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    object-fit: cover;
}

.comment-author-name {
    font-size: 0.8rem;
    font-weight: 600;
    color: #2c5530;
}

.comment-text {
    font-size: 0.8rem;
    color: #666;
    line-height: 1.4;
    margin-bottom: 6px;
}

.comment-post {
    font-size: 0.7rem;
    color: #999;
}

/* Архив */
.archive-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.archive-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0;
    background: none;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
    border-bottom: 1px solid #f0f0f0;
}

.archive-item:hover {
    color: #2c5530;
}

.archive-period {
    font-size: 0.9rem;
}

.archive-count {
    background: #f8f9fa;
    color: #666;
    padding: 2px 8px;
    border-radius: 8px;
    font-size: 0.8rem;
}

/* Модальное окно */
.modal-overlay {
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
    padding: 30px;
    border-radius: 20px;
    max-width: 400px;
    width: 100%;
    position: relative;
    text-align: center;
}

.modal-close {
    position: absolute;
    top: 15px;
    right: 15px;
    background: none;
    border: none;
    font-size: 1.2rem;
    cursor: pointer;
    color: #666;
}

.modal-content h3 {
    font-size: 1.4rem;
    font-weight: 700;
    color: #2c5530;
    margin-bottom: 8px;
}

.modal-content p {
    color: #666;
    margin-bottom: 20px;
}

.subscribe-form {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.subscribe-input {
    padding: 12px 16px;
    border: 2px solid #e9ecef;
    border-radius: 8px;
    font-size: 1rem;
}

.subscribe-submit {
    padding: 12px;
    background: #2c5530;
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
}

.subscribe-submit:hover {
    background: #1e3a23;
}

/* Адаптивность */
@media (max-width: 1024px) {
    .blog-container {
        grid-template-columns: 1fr;
        gap: 40px;
    }
    
    .blog-sidebar {
        grid-column: 1;
        position: static;
    }
    
    .featured-grid {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 768px) {
    .blog-title {
        font-size: 2.2rem;
    }
    
    .featured-card {
        grid-template-columns: 1fr;
    }
    
    .posts-header {
        flex-direction: column;
        gap: 16px;
        align-items: flex-start;
    }
    
    .posts-grid {
        grid-template-columns: 1fr;
    }
    
    .pagination {
        flex-direction: column;
        gap: 16px;
    }
    
    .filter-tabs {
        justify-content: flex-start;
    }
}

@media (max-width: 480px) {
    .blog-header {
        padding: 40px 0 30px;
    }
    
    .blog-title {
        font-size: 1.8rem;
    }
    
    .blog-subtitle {
        font-size: 1rem;
    }
    
    .section-title {
        font-size: 1.4rem;
    }
    
    .featured-content {
        padding: 20px;
    }
    
    .post-title {
        font-size: 1.2rem;
    }
    
    .sidebar-widget {
        padding: 20px;
    }
}
</style>