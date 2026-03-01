 export const attractions = ref([
      {
        id: 1,
        title: 'Крепость Нарын-Кала',
        category: 'Архитектура',
        description: 'Древняя крепость, включенная в список Всемирного наследия ЮНЕСКО. Главная достопримечательность Дербента.',
        image: 'https://images.unsplash.com/photo-1590845947676-c2e34d5f1800?auto=format&fit=crop&w=800',
        facts: [
          'Основана в VI веке нашей эры',
          'Площадь крепости: 4.5 гектара',
          'Высота стен: до 20 метров'
        ],
        tip: 'Лучшее время для посещения — утро'
      },
      {
        id: 2,
        title: 'Джума-мечеть',
        category: 'Религия',
        description: 'Старейшая мечеть в России и на территории СНГ, построенная в 733 году.',
        image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800',
        facts: [
          'Построена в 733 году',
          'Площадь: 67 × 17 метров',
          'Исторический памятник федерального значения'
        ],
        tip: 'Посещение возможно вне времени молитв'
      },
      {
        id: 3,
        title: 'Дербентские стены',
        category: 'История',
        description: 'Двойная стена, защищавшая город с суши и моря. Протяженность сохранившихся участков — 3.6 км.',
        image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800',
        facts: [
          'Протяженность: 3.6 км',
          'Толщина стен: до 3.8 метров',
          'Высота: до 12 метров'
        ],
        tip: 'Прогуляйтесь по крепостной стене'
      },
      {
        id: 4,
        title: 'Армянский храм',
        category: 'Культура',
        description: 'Церковь Святого Всеспасителя — памятник армянской архитектуры XIX века.',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800',
        facts: [
          'Построена в 1870 году',
          'Архитектурный стиль: армянский классицизм',
          'Реставрирована в 1980-х годах'
        ],
        tip: 'Проверьте график работы'
      },
      {
        id: 5,
        title: 'Музей ковра',
        category: 'Искусство',
        description: 'Музей, посвященный традиционному дагестанскому ковроткачеству.',
        image: 'https://images.unsplash.com/photo-1534008897995-27a23e859048?auto=format&fit=crop&w=800',
        facts: [
          'Основан в 1982 году',
          'Более 500 экспонатов',
          'Коллекция ковров XVIII-XX веков'
        ],
        tip: 'Идеальное место для покупки сувениров'
      },
      {
        id: 6,
        title: 'Ханские бани',
        category: 'Архитектура',
        description: 'Подземные бани XVII века с уникальной системой отопления и водоснабжения.',
        image: 'https://images.unsplash.com/photo-1519516276-d7fbf4f6d9c1?auto=format&fit=crop&w=800',
        facts: [
          'Построены в XVII веке',
          'Глубина: 5-6 метров',
          'Сохранилась оригинальная система отопления'
        ],
        tip: 'Экскурсии проводятся по расписанию'
      }
    ])

    // Исторические факты с фото
export const historyFacts = ref([
      {
        year: '438 г. н.э.',
        title: 'Основание города',
        description: 'Дербент основан персидским царем Йездигердом II как крепость для защиты от кочевников.',
        image: 'https://images.unsplash.com/photo-1590845947676-c2e34d5f1800?auto=format&fit=crop&w=600&q=80',
        imageAlt: 'Древний Дербент',
        period: 'Античность'
      },
      {
        year: 'VI век',
        title: 'Строительство крепости',
        description: 'Шах Хосров I Ануширван построил крепость Нарын-Кала и мощные оборонительные стены.',
        image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=600&q=80',
        imageAlt: 'Крепостные стены',
        period: 'Средневековье'
      },
      {
        year: '733 г.',
        title: 'Первая мечеть',
        description: 'Построена Джума-мечеть — старейшая мечеть на территории современной России.',
        image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=80',
        imageAlt: 'Джума-мечеть',
        period: 'Исламский период'
      },
      {
        year: '1722 г.',
        title: 'Русский период',
        description: 'Петр I присоединил Дербент к Российской империи после Персидского похода.',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80',
        imageAlt: 'Русский период',
        period: 'Имперский период'
      },
      {
        year: '2003 г.',
        title: 'ЮНЕСКО',
        description: 'Исторический центр Дербента включен в список Всемирного наследия ЮНЕСКО.',
        image: 'https://images.unsplash.com/photo-1534008897995-27a23e859048?auto=format&fit=crop&w=600&q=80',
        imageAlt: 'Современный Дербент',
        period: 'Современность'
      }
    ])

    // Интересные места с фото
export const interestingPlaces = ref([
      {
        id: 1,
        name: 'Старый город (Магалы)',
        type: 'Архитектура',
        description: 'Аутентичные кварталы с узкими улочками, каменными домами и древними источниками.',
        icon: '🏘️',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80',
        imageAlt: 'Старый город Дербента',
        distance: 'В центре города',
        travelTime: 'Пешая прогулка'
      },
      {
        id: 2,
        name: 'Девичья баня',
        type: 'История',
        description: 'Уникальный памятник архитектуры с подземными помещениями и сложной системой коммуникаций.',
        icon: '🛁',
        image: 'https://images.unsplash.com/photo-1519516276-d7fbf4f6d9c1?auto=format&fit=crop&w=600&q=80',
        imageAlt: 'Девичья баня',
        distance: 'В старом городе',
        travelTime: '10 минут пешком'
      },
      {
        id: 3,
        name: 'Килиса-даг',
        type: 'Природа',
        description: 'Гора с панорамным видом на город и Каспийское море. Отличное место для фотографий.',
        icon: '🏔️',
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80',
        imageAlt: 'Вид с горы Килиса-даг',
        distance: '5 км от центра',
        travelTime: '15 минут на авто'
      },
      {
        id: 4,
        name: 'Музей истории',
        type: 'Культура',
        description: 'Краеведческий музей с артефактами от античности до современности.',
        icon: '🏛️',
        image: 'https://images.unsplash.com/photo-1534008897995-27a23e859048?auto=format&fit=crop&w=600&q=80',
        imageAlt: 'Музей истории',
        distance: 'В центре города',
        travelTime: 'Пешая прогулка'
      },
      {
        id: 5,
        name: 'Рынок Чайхана',
        type: 'Еда и покупки',
        description: 'Традиционный восточный базар с специями, сухофруктами и местными деликатесами.',
        icon: '🛒',
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
        imageAlt: 'Рынок Чайхана',
        distance: 'В старом городе',
        travelTime: '5 минут пешком'
      },
      {
        id: 6,
        name: 'Набережная Дербента',
        type: 'Отдых',
        description: 'Современная набережная Каспийского моря с парками, кафе и видовыми площадками.',
        icon: '🌊',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=600&q=80',
        imageAlt: 'Набережная Дербента',
        distance: '2 км от центра',
        travelTime: '25 минут пешком'
      }
    ])

    // Практическая информация
export const practicalInfo = ref([
      {
        title: 'Лучшее время для посещения',
        content: 'Апрель-июнь и сентябрь-октябрь: комфортная температура для осмотра достопримечательностей'
      },
      {
        title: 'Как добраться',
        content: 'Поездом до станции Дербент, автобусом из Махачкалы (125 км) или на автомобиле'
      },
      {
        title: 'Транспорт в городе',
        content: 'Пешие прогулки по старому городу, такси, маршрутки. Лучше всего исследовать пешком'
      },
      {
        title: 'Кухня',
        content: 'Обязательно попробуйте: долму, шашлык, плов, местные сладости и чай с травами'
      },
      {
        title: 'Сувениры',
        content: 'Ковры, медные изделия, керамика, местные специи, восточные сладости'
      },
      {
        title: 'Особенности',
        content: 'Носите удобную обувь для прогулок по брусчатке и лестницам старого города'
      }
    ])

    // Уникальные факты о Дербенте
export const uniqueFacts = ref([
      {
        icon: '📜',
        title: 'Самый древний',
        description: 'Дербент — древнейший город России, ему более 2000 лет'
      },
      {
        icon: '🏰',
        title: 'ЮНЕСКО',
        description: 'Исторический центр включен в список Всемирного наследия ЮНЕСКО'
      },
      {
        icon: '🕌',
        title: 'Первая мечеть',
        description: 'Джума-мечеть — старейшая мечеть на территории России'
      },
      {
        icon: '🌉',
        title: 'Ворота Кавказа',
        description: 'Историческое название — "Железные врата" или "Ворота Кавказа"'
      }
    ])

    // Галерея
export const galleryImages = ref([
      {
        src: 'https://images.unsplash.com/photo-1590845947676-c2e34d5f1800?auto=format&fit=crop&w=800',
        alt: 'Крепость Нарын-Кала'
      },
      {
        src: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800',
        alt: 'Джума-мечеть'
      },
      {
        src: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800',
        alt: 'Дербентские стены'
      },
      {
        src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800',
        alt: 'Старый город'
      },
      {
        src: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=800',
        alt: 'Набережная Дербента'
      }
    ])
