<template>
    <section class="app-videos__section">
        <div class="app-container">
            <div class="app-videos">
                <div class="app-videos__header">
                    <h2 class="app-videos__title">Видео из наших туров</h2>
                    <p class="app-videos__subtitle">Посмотрите, как проходят наши путешествия</p>
                </div>
                
                <div class="app-videos__scroll">
                    <div 
                        v-for="video in videos" 
                        :key="video.id" 
                        class="app-video-card"
                        @click="openVideo(video)"
                    >
                        <div class="app-video-card__thumbnail">
                            <img :src="video.thumbnail" :alt="video.title" class="video-thumbnail__image">
                            <div class="app-video-card__badge" v-if="video.badge">
                                {{ video.badge }}
                            </div>
                            <div class="app-video-card__duration">
                                {{ video.duration }}
                            </div>
                            <div class="app-video-card__play">
                                <div class="play-button">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                                        <path d="M8 5v14l11-7z"/>
                                    </svg>
                                </div>
                            </div>
                            <div class="app-video-card__platform">
                                {{ video.platform === 'youtube' ? '▶️ YouTube' : '🔵 VK Video' }}
                            </div>
                        </div>
                        
                        <div class="app-video-card__content">
                            <div class="app-video-card__header">
                                <h4 class="app-video-card__title">{{ video.title }}</h4>
                                <p class="app-video-card__description">{{ video.description }}</p>
                            </div>
                            
                            <div class="app-video-card__meta">
                                <div class="video-meta__item">
                                    <span class="meta-icon">👁️</span>
                                    <span class="meta-text">{{ video.views }}</span>
                                </div>
                                <div class="video-meta__item">
                                    <span class="meta-icon">📅</span>
                                    <span class="meta-text">{{ video.date }}</span>
                                </div>
                            </div>
                            
                            <div class="app-video-card__footer">
                                <NuxtLink 
                                    :to="`/tours/${video.tourId}`" 
                                    class="app-video-card__tour-btn"
                                    @click.stop
                                >
                                    Смотреть тур
                                </NuxtLink>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Модальное окно для видео -->
        <div v-if="selectedVideo" class="video-modal" @click.self="closeVideo">
            <div class="video-modal__content">
                <button class="video-modal__close" @click="closeVideo">×</button>
                <div class="video-modal__player">
                    <iframe
                        v-if="selectedVideo.platform === 'youtube'"
                        :src="`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=1`"
                        frameborder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowfullscreen
                    ></iframe>
                    
                    <iframe
                        v-else-if="selectedVideo.platform === 'vk'"
                        :src="`https://vk.com/video_ext.php?oid=${selectedVideo.ownerId}&id=${selectedVideo.videoId}&hash=${selectedVideo.hash}&autoplay=1`"
                        frameborder="0"
                        allow="autoplay; encrypted-media"
                        allowfullscreen
                    ></iframe>
                </div>
                <div class="video-modal__info">
                    <h3 class="video-modal__title">{{ selectedVideo.title }}</h3>
                    <p class="video-modal__description">{{ selectedVideo.description }}</p>
                    <div class="video-modal__meta">
                        <span class="video-meta__duration">{{ selectedVideo.duration }}</span>
                        <span class="video-meta__views">{{ selectedVideo.views }} просмотров</span>
                        <span class="video-meta__date">{{ selectedVideo.date }}</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
    name: 'AppVideoGallery',
    setup() {
        const videos = ref([
            {
                id: 1,
                title: 'Сулакский каньон',
                description: 'Вид с высоты птичьего полета на самый глубокий каньон в Европе',
                platform: 'youtube',
                videoId: 'dQw4w9WgXcQ', // Пример ID
                thumbnail: '/img/videos/canyon-thumb.jpg',
                duration: '2:45',
                views: '15.2K',
                date: '2 недели назад',
                badge: '🔥 Новое',
                tourId: 1
            },
            {
                id: 2,
                title: 'Аул Гамсутль',
                description: 'Прогулка по древнему аулу-призраку в горах Дагестана',
                platform: 'vk',
                ownerId: '-123456789',
                videoId: '456239019',
                hash: 'abc123def456',
                thumbnail: '/img/videos/gamsutl-thumb.jpg',
                duration: '4:20',
                views: '8.7K',
                date: '1 месяц назад',
                badge: '⭐ Популярное',
                tourId: 2
            },
            {
                id: 3,
                title: 'Хунзахские водопады',
                description: 'Мощные водопады в сердце горного Дагестана',
                platform: 'youtube',
                videoId: '9bZkp7q19f0', // Пример ID
                thumbnail: '/img/videos/waterfall-thumb.jpg',
                duration: '3:15',
                views: '12.4K',
                date: '3 недели назад',
                badge: '💎 Премиум',
                tourId: 1
            },
            {
                id: 4,
                title: 'Дербент - древний город',
                description: 'Путешествие в самый древний город России',
                platform: 'vk',
                ownerId: '-987654321',
                videoId: '789012345',
                hash: 'xyz789abc123',
                thumbnail: '/img/videos/derbent-thumb.jpg',
                duration: '5:30',
                views: '21.8K',
                date: '2 месяца назад',
                badge: '👑 Люкс',
                tourId: 4
            },
            {
                id: 5,
                title: 'Горные дороги Дагестана',
                description: 'Захватывающие виды с горных серпантинов',
                platform: 'youtube',
                videoId: 'J---aiyznGQ', // Пример ID
                thumbnail: '/img/videos/mountains-thumb.jpg',
                duration: '3:45',
                views: '9.3K',
                date: '1 неделю назад',
                badge: '📹 Эксклюзив',
                tourId: 3
            }
        ]);

        const selectedVideo = ref(null);

        const openVideo = (video) => {
            selectedVideo.value = video;
            document.body.style.overflow = 'hidden';
        };

        const closeVideo = () => {
            selectedVideo.value = null;
            document.body.style.overflow = 'auto';
        };

        return {
            videos,
            selectedVideo,
            openVideo,
            closeVideo
        };
    }
})
</script>

<style scoped>
/* Основные стили галереи */
.app-videos__section {
    margin-bottom: 120px;
    padding: 40px 0;
    background: var(--background-color-primary);
}

.app-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

.app-videos__header {
    text-align: center;
    margin-bottom: 40px;
}

.app-videos__title {
    font-size: 2rem;
    font-weight: 700;
    color: var(--text-color-tertiary);
    margin-bottom: 12px;
    background: linear-gradient(135deg, #00ce62, #00a854);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.app-videos__subtitle {
    font-size: 1.1rem;
    color: var(--text-color-secondary);
    max-width: 600px;
    margin: 0 auto;
}

.app-videos__scroll {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 24px;
    padding-bottom: 20px;
}

/* Стили карточки видео */
.app-video-card {
    min-width: 320px;
    background: var(--background-color-secondary);
    border-radius: 20px;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
    border: 1px solid var(--card-border-color);
}

.app-video-card:hover {
    transform: translateY(-4px);
    border-color: var(--card-border-hover-color);
}

.app-video-card:active {
    transform: scale(0.98);
}

.app-video-card__thumbnail {
    height: 180px;
    position: relative;
    overflow: hidden;
    background: var(--background-color-tertiary);
}

.video-thumbnail__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
}

.app-video-card:hover .video-thumbnail__image {
    transform: scale(1.05);
}

.app-video-card__badge {
    position: absolute;
    top: 12px;
    left: 12px;
    background: rgba(255, 107, 107, 0.9);
    padding: 4px 10px;
    border-radius: 12px;
    font-size: 0.7rem;
    font-weight: 600;
    color: white;
    backdrop-filter: blur(10px);
    z-index: 2;
}

.app-video-card__duration {
    position: absolute;
    bottom: 12px;
    right: 12px;
    background: rgba(0, 0, 0, 0.8);
    color: white;
    padding: 4px 8px;
    border-radius: 8px;
    font-size: 0.7rem;
    font-weight: 500;
    backdrop-filter: blur(10px);
    z-index: 2;
}

.app-video-card__play {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 2;
}

.play-button {
    width: 60px;
    height: 60px;
    background: rgba(0, 206, 98, 0.9);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    backdrop-filter: blur(10px);
    transition: all 0.3s ease;
    box-shadow: 0 4px 20px rgba(0, 206, 98, 0.3);
}

.app-video-card:hover .play-button {
    background: rgba(0, 206, 98, 1);
    transform: scale(1.1);
    box-shadow: 0 6px 30px rgba(0, 206, 98, 0.4);
}

.app-video-card__platform {
    position: absolute;
    top: 12px;
    right: 12px;
    background: rgba(0, 0, 0, 0.7);
    color: white;
    padding: 4px 8px;
    border-radius: 8px;
    font-size: 0.6rem;
    font-weight: 500;
    backdrop-filter: blur(10px);
    z-index: 2;
}

.app-video-card__content {
    padding: 20px;
}

.app-video-card__header {
    margin-bottom: 16px;
}

.app-video-card__title {
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--text-color-tertiary);
    margin-bottom: 8px;
    line-height: 1.3;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.app-video-card__description {
    font-size: 0.85rem;
    color: var(--text-color-secondary);
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.app-video-card__meta {
    display: flex;
    gap: 16px;
    margin-bottom: 20px;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--card-border-color);
}

.video-meta__item {
    display: flex;
    align-items: center;
    gap: 6px;
}

.meta-icon {
    font-size: 0.8rem;
}

.meta-text {
    font-size: 0.8rem;
    color: var(--text-color-secondary);
}

.app-video-card__footer {
    display: flex;
    justify-content: flex-end;
}

.app-video-card__tour-btn {
    display: inline-block;
    background: transparent;
    color: #00ce62;
    border: 1.5px solid #00ce62;
    border-radius: 12px;
    padding: 8px 16px;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    text-decoration: none;
    text-align: center;
}

.app-video-card__tour-btn:hover {
    background: #00ce62;
    color: white;
    transform: translateY(-2px);
}

.app-video-card__tour-btn:active {
    transform: scale(0.95);
}

/* Модальное окно */
.video-modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    backdrop-filter: blur(10px);
    padding: 20px;
    animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

.video-modal__content {
    background: var(--background-color-secondary);
    border-radius: 24px;
    max-width: 900px;
    width: 100%;
    overflow: hidden;
    position: relative;
    border: 1px solid var(--card-border-color);
    animation: slideUp 0.4s ease;
}

@keyframes slideUp {
    from { 
        opacity: 0;
        transform: translateY(20px);
    }
    to { 
        opacity: 1;
        transform: translateY(0);
    }
}

.video-modal__close {
    position: absolute;
    top: 16px;
    right: 16px;
    background: rgba(255, 255, 255, 0.1);
    border: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    font-size: 24px;
    color: white;
    cursor: pointer;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: center;
    backdrop-filter: blur(10px);
    transition: all 0.3s ease;
}

.video-modal__close:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: rotate(90deg);
}

.video-modal__player {
    position: relative;
    padding-bottom: 56.25%; /* 16:9 Aspect Ratio */
    height: 0;
    background: #000;
}

.video-modal__player iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: none;
}

.video-modal__info {
    padding: 24px;
}

.video-modal__title {
    font-size: 1.4rem;
    font-weight: 700;
    color: var(--text-color-tertiary);
    margin-bottom: 12px;
    line-height: 1.3;
}

.video-modal__description {
    font-size: 0.95rem;
    color: var(--text-color-secondary);
    margin-bottom: 20px;
    line-height: 1.5;
}

.video-modal__meta {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
    align-items: center;
    padding-top: 16px;
    border-top: 1px solid var(--card-border-color);
}

.video-meta__duration,
.video-meta__views,
.video-meta__date {
    font-size: 0.85rem;
    color: var(--text-color-secondary);
    display: flex;
    align-items: center;
    gap: 6px;
}

.video-meta__duration::before {
    content: '⏱️';
}

.video-meta__views::before {
    content: '👁️';
}

.video-meta__date::before {
    content: '📅';
}

/* Адаптивность */
@media (max-width: 768px) {
    .app-videos__scroll {
        display: flex;
        gap: 20px;
        overflow-x: auto;
        scrollbar-width: none;
        padding: 20px 0;
    }

    .app-videos__section {
        margin-bottom: 80px;
        padding: 30px 0;
    }

    .app-videos__title {
        font-size: 1.5rem;
    }

    .app-videos__subtitle {
        font-size: 1rem;
    }

    .app-video-card {
        min-width: 280px;
    }
    
    .app-video-card:last-child {
        margin-right: 20px;
    }
    
    .app-video-card:first-child {
        margin-left: 20px;
    }
    
    .app-video-card__thumbnail {
        height: 160px;
    }
    
    .app-video-card__content {
        padding: 16px;
    }
    
    .app-video-card__title {
        font-size: 1rem;
    }
    
    .play-button {
        width: 50px;
        height: 50px;
    }

    .video-modal__content {
        margin: 10px;
    }

    .video-modal__info {
        padding: 20px;
    }

    .video-modal__title {
        font-size: 1.2rem;
    }
}

@media (max-width: 480px) {
    .app-videos__section {
        margin-bottom: 60px;
        padding: 20px 0;
    }

    .app-videos__title {
        font-size: 1.3rem;
    }

    .app-videos__subtitle {
        font-size: 0.9rem;
        padding: 0 16px;
    }

    .app-video-card {
        min-width: 260px;
    }
    
    .app-video-card__thumbnail {
        height: 140px;
    }
    
    .app-video-card__tour-btn {
        padding: 6px 12px;
        font-size: 0.8rem;
    }

    .video-modal {
        padding: 10px;
    }

    .video-modal__content {
        border-radius: 16px;
    }

    .video-modal__info {
        padding: 16px;
    }

    .video-modal__title {
        font-size: 1.1rem;
    }

    .video-modal__meta {
        gap: 12px;
    }

    .video-meta__duration,
    .video-meta__views,
    .video-meta__date {
        font-size: 0.8rem;
    }
}
</style>