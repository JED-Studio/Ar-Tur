<template>
    <div class="app-dagestan-tour__section">
        <div class="app-container">
            <app-dagestan-hero/>

            <!-- Блок информации о Дагестане -->
            <div class="app-dagestan-info">
                <!-- Достопримечательности -->
                <app-block-header-center title="Интересные места" subtitle="Уникальные места, которые стоит увидеть"/>
                <app-dagestan-attractions :attractions="attractions" @openDetail="openDetail"/>
                
                <app-block-header-center title="Национальная кухня" subtitle="Гастрономическое путешествие по Кавказу"/>
                <app-dagestan-kitchen :cuisine="cuisine" @openDetail="openDetail"/>
                <app-block-header-center title="Народные ремесла" subtitle="Традиции, передающиеся из поколения в поколение"/>
                <app-dagestan-craft :crafts="crafts" @openDetail="openDetail" />
                <app-block-header-center title="Культура и традиции" subtitle="Многогранная культура горного края"/>
                <app-dagestan-culture :culturalFeatures="culturalFeatures"/>
            </div>
        </div>

        <app-modal-window 
            v-if="selectedItem" 
             @close="closeModal"
            :currentMaxWidth = "1000"
            :currentMaxHeight = "90"
            :currentWidth = "100">
            <!-- Модальное окно -->
            <app-attractions-info v-if="modalType === 'attraction'" :selectedItem="selectedItem" />
            <app-kitchen-info v-else-if="modalType === 'cuisine'" :selectedItem="selectedItem" />
            <app-craft-info v-else-if="modalType === 'craft'" :selectedItem="selectedItem"/>
        </app-modal-window>
    </div>
</template>

<script>
import { ref, reactive, defineComponent } from 'vue'

export default defineComponent({
    setup() {
        // Состояния
        const selectedItem = ref(null)
        const modalType = ref('')

        // Данные о достопримечательностях (расширенные)
        const attractions = reactive([
            {
                id: 1,
                title: 'Крепость Нарын-Кала',
                description: 'Древняя крепость в Дербенте, объект ЮНЕСКО',
                category: '',
                image: '/img/derbent/attractions/Derbent.jpg',
                imageCaption: 'Вид на крепость с высоты птичьего полета',
                distance: 'Дербент',
                location: 'г. Дербент',
                time: '3-4 часа',
                history: 'Крепость Нарын-Кала — древняя цитадель в Дербенте, построенная в VI веке персидским шахом Хосровом I Ануширваном. Объект всемирного наследия ЮНЕСКО. Название переводится как "Солнечная крепость". За 1500 лет существования крепость видела персов, арабов, монголов, турок и русских.',
                interestingFacts: 'На территории крепости сохранились: древняя христианская церковь (IV-V вв.), ханские бани, подземная тюрьма "зиндан", система водоснабжения. С крепостных стен открывается панорамный вид на Каспийское море и старый город.',
                bestTime: 'Лучшее время для посещения — с апреля по октябрь. Утром меньше туристов, вечером — красивые закаты. Избегайте посещения в самые жаркие часы дня.',
                travelTip: 'Рекомендую взять экскурсию с гидом — без него вы не узнаете всех тайн крепости. Обязательно посетите подземную тюрьму и древнюю церковь.',
                features: {
                    'Возраст': '1500+ лет',
                    'Статус': 'Объект ЮНЕСКО',
                    'Высота стен': 'до 20 метров',
                    'Площадь': '4.5 га',
                    'Время постройки': 'VI век н.э.',
                    'Архитектура': 'Персидская, арабская',
                    'Музей': 'На территории есть музей',
                    'Стоимость': '300 руб. за вход'
                }
            },
            {
                id: 2,
                title: 'Сулакский каньон',
                description: 'Один из самых глубоких каньонов в мире',
                category: '',
                image: '/img/Sulac_can.jpg',
                imageCaption: 'Панорама каньона с обзорной площадки',
                distance: '180 км от Махачкалы',
                location: 'Кумыкский район',
                time: 'Целый день',
                history: 'Сулакский каньон образовался миллионы лет назад в результате тектонической активности и эрозии. Его глубина достигает 1920 метров, что делает его глубочайшим каньоном в Европе и одним из самых глубоких в мире. На дне каньона протекает река Сулак — одна из крупнейших рек Дагестана.',
                interestingFacts: 'Глубина каньона почти в 5 раз превышает глубину знаменитого Гранд-Каньона в США! На территории есть Чиркейская ГЭС — самая высокая арочная плотина в России. В каньоне уникальный микроклимат — на дне почти всегда прохладно.',
                bestTime: 'Идеальное время — с мая по сентябрь. Зимой доступ может быть ограничен. Лучшее время суток — утро, когда солнце освещает дно каньона.',
                travelTip: 'Возьмите теплую одежду — на смотровых площадках часто ветрено. Рекомендую лодочную экскурсию по Чиркейскому водохранилищу.',
                features: {
                    'Глубина': 'до 1920 м',
                    'Длина': '53 км',
                    'Ширина': 'до 3.2 км',
                    'Образование': 'Миллионы лет назад',
                    'ГЭС': 'Чиркейская ГЭС рядом',
                    'Смотровых площадок': '3 основные',
                    'Экскурсии': 'Лодочные, вертолетные',
                    'Особенность': 'Единственный в Европе'
                }
            },
            {
                id: 3,
                title: 'Аул Гамсутль',
                description: 'Заброшенный аул-призрак в горах',
                category: '',
                image: '/img/Gamsutl-aul.webp',
                imageCaption: 'Каменные дома, цепляющиеся за скалу',
                distance: 'Гунибский район',
                location: 'Горный аул',
                time: '5-6 часов',
                history: 'Гамсутль — один из древнейших аулов Дагестана, основанный более 2000 лет назад. Расположен на высоте 1500 метров на крутом горном склоне. В советское время здесь проживало до 300 человек, была школа, больница, почта. Последний житель покинул аул в 2015 году.',
                interestingFacts: 'Аул называют "кавказским Мачу-Пикчу" за его расположение. Дома построены в виде террас и кажутся вырастающими из скалы. Сохранились древние башни, мечеть XIX века, каменные улицы. Уникальная акустика — слова разносятся эхом по всему ущелью.',
                bestTime: 'Лучше посещать с мая по октябрь. Зимой подъем опасен. Идеально — ясный день для фотографий.',
                travelTip: 'Подъем пешком занимает 1.5-2 часа. Берите удобную обувь, воду, головной убор. Не забудьте фотоаппарат — виды потрясающие!',
                features: {
                    'Высота': '1500 метров над уровнем моря',
                    'Основан': 'Более 2000 лет назад',
                    'Расцвет': 'XIX век',
                    'Заброшен': 'С 2015 года',
                    'Подъем': 'Пеший 1.5-2 часа',
                    'Архитектура': 'Террасная застройка',
                    'Сохранилось': 'Каменные дома, мечеть',
                    'Особенность': 'Город-призрак'
                }
            },
            {
                id: 4,
                title: 'Сарыкумские барханы',
                description: 'Уникальная песчаная гора в предгорьях',
                category: '',
                image: '/img/barhan.jpg',
                imageCaption: 'Песчаная пустыня среди гор',
                distance: '20 км от Махачкалы',
                location: 'Кумторкалинский район',
                time: '2-3 часа',
                history: 'Сарыкум — самый крупный песчаный бархан в Европе, образовавшийся около 400 тысяч лет назад. Его высота достигает 262 метров. Уникальность в том, что он расположен не в пустыне, а среди гор и степей. Бархан постоянно движется и меняет форму.',
                interestingFacts: 'На Сарыкуме обитают виды, характерные для пустынь Средней Азии: ящерицы, скорпионы, пауки. Здесь снимались многие советские фильмы о пустыне. Температура песка летом достигает 60°C. Бархан включен в состав Дагестанского заповедника.',
                bestTime: 'Весна и осень — идеально. Летом очень жарко, зимой может быть сыро. Лучше приезжать утром или вечером.',
                travelTip: 'Берите солнцезащитный крем, очки и головной убор. Обувь должна быть закрытой — песок горячий. Не пытайтесь подняться на вершину в обуви на каблуках.',
                features: {
                    'Высота': '262 метра',
                    'Площадь': '600 гектаров',
                    'Возраст': '400 000 лет',
                    'Статус': 'Заповедник',
                    'Температура песка': 'До 60°C летом',
                    'Флора': 'Пустынные растения',
                    'Фауна': 'Скорпионы, ящерицы',
                    'Уникальность': 'Единственный в Европе'
                }
            }
        ])

        // Данные о кухне (расширенные)
        const cuisine = reactive([
            {
                id: 1,
                title: 'Хинкал',
                description: 'Национальное блюдо из теста с мясом',
                category: '',
                image: '/img/kitchen/hinkali.webp',
                type: 'Основное блюдо',
                origin: 'Горные районы Дагестана',
                preparationTime: '1.5-2 часа',
                isSpicy: true,
                dishHistory: 'Хинкал — одно из древнейших блюд дагестанской кухни, упоминаемое еще в средневековых хрониках. Изначально это была пища пастухов в горах — сытное, простое в приготовлении блюдо. Каждый народ Дагестана имеет свой вариант хинкала.',
                preparationTraditions: 'Тесто замешивается на воде с солью, раскатывается тонким слоем и нарезается ромбиками. Варится в мясном бульоне вместе с кусками баранины или говядины. Главный секрет — чесночный соус на сметане или катыке.',
                tasteFeatures: 'Нежное тесто, насыщенный мясной бульон, пикантный чесночный соус. Сочетание мягкого теста и острого соуса создает уникальный вкус. Традиционно едят руками.',
                recipe: [
                    'Мука пшеничная — 500 г',
                    'Баранина — 1 кг',
                    'Чеснок — 1 головка',
                    'Сметана — 200 г',
                    'Соль, перец по вкусу',
                    'Зелень (кинза, укроп)',
                    'Лук репчатый — 2 шт'
                ],
                features: {
                    'Основа': 'Пшеничная мука',
                    'Мясо': 'Баранина/Говядина',
                    'Соус': 'Чесночно-сметанный',
                    'Подача': 'На большом блюде',
                    'Традиция': 'Едят руками',
                    'Регионы': 'У каждого свой рецепт',
                    'Время приема': 'Обед, ужин',
                    'Сложность': 'Средняя'
                }
            },
            {
                id: 2,
                title: 'Курзе',
                description: 'Дагестанские пельмени с начинкой',
                category: '',
                image: '/img/kitchen/kurthe.jpg',
                type: 'Закуска',
                origin: 'По всему Дагестану',
                preparationTime: '40-60 минут',
                isSpicy: false,
                dishHistory: 'Курзе — традиционные дагестанские пельмени, история которых насчитывает несколько веков. Отличаются от обычных пельменей способом лепки — края защипываются "косичкой". Считается, что такая форма символизирует солнце.',
                preparationTraditions: 'Тесто тонко раскатывается, нарезается кружками. Начинка может быть мясной (баранина с луком), творожной или овощной. Главное — аккуратная лепка "косичкой". Варится в подсоленной воде или бульоне.',
                tasteFeatures: 'Тонкое тесто, сочная начинка. Мясные курзе — насыщенные, творожные — нежные с кислинкой. Подаются со сметаной, маслом или специальным соусом.',
                recipe: [
                    'Мука — 400 г',
                    'Фарш бараний — 500 г',
                    'Лук репчатый — 2 шт',
                    'Творог (для варианта) — 300 г',
                    'Зелень — пучок',
                    'Соль, специи',
                    'Яйцо — 1 шт'
                ],
                features: {
                    'Начинки': 'Мясная, творожная, овощная',
                    'Форма': 'С косичкой',
                    'Размер': '3-4 см',
                    'Бульон': 'Подается отдельно',
                    'Сезонность': 'Круглый год',
                    'Праздник': 'Готовят на торжества',
                    'Хранение': 'Можно заморозить',
                    'Подача': 'Горячими'
                }
            },
            {
                id: 3,
                title: 'Чуду',
                description: 'Тонкие пирожки с начинкой',
                category: '',
                image: '/img/kitchen/chudu.jpg',
                type: 'Выпечка',
                origin: 'Аварская кухни',
                preparationTime: '30-45 минут',
                isSpicy: true,
                dishHistory: 'Чуду — традиционные лепешки народов Дагестана, особенно популярные у аварцев. Исторически это была походная пища — питательная, долго не портящаяся. Готовились на углях в полевых условиях.',
                preparationTraditions: 'Тесто раскатывается очень тонко (2-3 мм). Начинка распределяется на одной половине, вторая накрывается сверху, края защипываются. Жарится на сухой сковороде без масла. Секрет — быстрая жарка на сильном огне.',
                tasteFeatures: 'Хрустящая корочка, сочная начинка. Картофельные — нежные, мясные — сытные, творожные — с кислинкой. Лучше всего есть горячими, свежеприготовленными.',
                recipe: [
                    'Мука — 500 г',
                    'Картофель — 5 шт (для картофельных)',
                    'Мясной фарш — 400 г (для мясных)',
                    'Творог — 400 г (для творожных)',
                    'Зелень, лук',
                    'Соль, перец',
                    'Кефир — 250 мл'
                ],
                features: {
                    'Толщина': '2-3 мм',
                    'Жарка': 'На сухой сковороде',
                    'Начинки': '10+ вариантов',
                    'Подача': 'Со сметаной, айраном',
                    'Время': 'Завтрак, перекус',
                    'Особенность': 'Без масла при жарке',
                    'Хранение': 'До 2 дней',
                    'Популярность': 'Самое популярное блюдо'
                }
            }
        ])

        // Данные о ремеслах (расширенные)
        const crafts = reactive([
            {
                id: 1,
                title: 'Кубачинская насечка',
                description: 'Ювелирное искусство с золотой насечкой',
                category: '',
                image: '/img/craft/kubachi.jpeg',
                village: 'Кубачи',
                masterName: 'Расул Гамзатов',
                centuries: 10,
                history: 'Кубачинское искусство зародилось в X-XII веках в высокогорном ауле Кубачи. Изначально мастера изготавливали оружие и доспехи для воинов. В XIX веке искусство достигло расцвета — кубачинские изделия получили мировое признание на международных выставках.',
                manufacturingTechnology: 'Техника золотой насечки по стали: на стальную поверхность наносится сложный рисунок, в прорези забивается золотая или серебряная проволока, затем полируется. Процесс требует ювелирной точности — один кинжал может делаться несколько месяцев.',
                artisticFeatures: 'Характерные элементы: арабская вязь, растительные орнаменты, изображения животных. Уникальность — сочетание геометрической строгости и растительной плавности. Каждое изделие подписывается мастером.',
                secrets: 'Секреты передаются только по мужской линии от отца к сыну. Особый состав полировальной пасты, температура обработки металла, техника нанесения рисунка — все это семейные тайны.',
                modernStatus: 'Сегодня в Кубачах работает около 100 мастеров. Искусство сохраняется, но сталкивается с проблемой подделок и массового производства.',
                features: {
                    'Техника': 'Золотая насечка по стали',
                    'Материалы': 'Сталь, золото, серебро',
                    'Изделия': 'Кинжалы, сабли, украшения',
                    'Время работы': 'От 1 месяца',
                    'Мастеров': 'Около 100',
                    'Статус': 'Нематериальное наследие',
                    'Экспорт': 'В 30 стран мира',
                    'Цена': 'От 50 000 руб.'
                }
            },
            {
                id: 2,
                title: 'Унцукульская насечка',
                description: 'Инкрустация дерева металлом',
                category: '',
                image: '/img/craft/uncukul.jpg',
                village: 'Унцукуль',
                masterName: 'Магомед Ибрагимов',
                centuries: 8,
                history: 'Ремесло возникло в ауле Унцукуль около 8 веков назад. Изначально мастера украшали деревянные детали оружия и конской сбруи. В XIX веке начали делать трости, которые стали визитной карточкой ремесла.',
                manufacturingTechnology: 'На деревянную заготовку (абрикос, кизил) наносится рисунок, по контуру делаются прорези, в которые вбивается металлическая проволока (мельхиор, серебро). Затем изделие полируется до зеркального блеска.',
                artisticFeatures: 'Основной мотив — арабская вязь с благопожеланиями. Часто используются растительные орнаменты. Уникальность — сочетание теплого дерева и холодного металла.',
                secrets: 'Особый способ сушки дерева (10-15 лет), секретный состав клея для фиксации металла, техника нанесения орнамента без эскиза — "от руки".',
                modernStatus: 'Ремесло переживает возрождение. Молодые мастера сочетают традиции с современным дизайном. Изделия популярны как сувениры.',
                features: {
                    'Дерево': 'Абрикос, кизил (выдержка 10+ лет)',
                    'Металл': 'Мельхиор, серебро, латунь',
                    'Узоры': 'Арабская вязь, геометрические',
                    'Время работы': 'От 2 недель',
                    'Изделия': 'Трости, вазы, шкатулки',
                    'Сложность': 'Высокая',
                    'Цена': 'От 5 000 руб.',
                    'Эксклюзив': 'Ручная работа'
                }
            },
            {
                id: 3,
                title: 'Балхарская керамика',
                description: 'Гончарное искусство без гончарного круга',
                category: '',
                image: '/img/craft/balharskay.jpeg',
                village: 'Балхар',
                masterName: 'Патимат Алиева',
                centuries: 12,
                history: 'Балхарская керамика известна с XII века. Уникальность в том, что этим ремеслом традиционно занимаются только женщины. В советское время был создан художественный комбинат, но сегодня мастерицы снова работают в домашних условиях.',
                manufacturingTechnology: 'Глину добывают в окрестностях села, очищают, замешивают. Изделия лепятся вручную без гончарного круга. После сушки расписываются минеральными красками (белая глина, охра). Обжиг происходит в домашних печах.',
                artisticFeatures: 'Характерные элементы: спирали, солярные знаки, стилизованные изображения птиц и животных. Цветовая гамма: белый, коричневый, терракотовый на красном фоне.',
                secrets: 'Секретный состав глины, температура обжига, рецепты красок из местных минералов передаются от матери к дочери. Каждая мастерица имеет свой "почерк".',
                modernStatus: 'В Балхаре работает около 50 мастериц. Ремесло сохраняется, изделия популярны у туристов. Проводятся мастер-классы для желающих.',
                features: {
                    'Техника': 'Ручная лепка (без круга)',
                    'Мастера': 'Только женщины',
                    'Краски': 'Минеральные (местные)',
                    'Обжиг': 'Домашние печи',
                    'Изделия': 'Кувшины, вазы, игрушки',
                    'Возраст традиции': '800+ лет',
                    'Мастериц': 'Около 50',
                    'Цена': 'От 1 000 руб.'
                }
            }
        ])

        // Культурные особенности
        const culturalFeatures = reactive([
            {
                id: 1,
                icon: '👥',
                title: 'Гостеприимство',
                description: 'Гость в Дагестане — посланник Аллаха. Вас всегда встретят с открытым сердцем и богато накрытым столом. Традиция гостеприимства — священна.'
            },
            {
                id: 2,
                icon: '🗣️',
                title: 'Языковое разнообразие',
                description: 'Более 30 национальных языков и 70 диалектов. Русский язык — общий для всех. Каждый народ бережно хранит свой язык.'
            },
            {
                id: 3,
                icon: '👗',
                title: 'Национальный костюм',
                description: 'Яркие папахи, чохто, кинжалы — каждый народ имеет свои традиционные наряды. Особенно красивы свадебные костюмы.'
            },
            {
                id: 4,
                icon: '💃',
                title: 'Лезгинка',
                description: 'Знаменитый танец народов Кавказа. Символ гордости, благородства и воинского духа. Научим основным движениям во время тура!'
            },
            {
                id: 5,
                icon: '🕌',
                title: 'Религиозные традиции',
                description: 'Мусульманские традиции гармонично сочетаются с древними обычаями и верованиями. Уважение к старшим — основа общества.'
            },
            {
                id: 6,
                icon: '🎶',
                title: 'Музыка и поэзия',
                description: 'Богатые традиции горского песенного искусства и поэзии Расула Гамзатова. Ашугское искусство признано ЮНЕСКО.'
            }
        ])

        // Методы
        const openDetail = (item, type) => {
            selectedItem.value = item
            modalType.value = type
            document.body.style.overflow = 'hidden'
        }

        const closeModal = () => {
            selectedItem.value = null
            modalType.value = ''
            document.body.style.overflow = 'auto'
        }

        return { 
            selectedItem,
            modalType,
            attractions,
            cuisine,
            crafts,
            culturalFeatures,
            openDetail, 
            closeModal 
        }
    }
})
</script>



<style>


/* Блок организатора туров */
.app-organizer-tour__header {
    text-align: center;
    margin-bottom: 40px;
    padding: 20px 0;
}

.app-organizer-tour__title {
    font-size: 2.5rem;
    font-weight: 800;
    color: #00ce62;
    margin-bottom: 10px;
    background: linear-gradient(45deg, #00ce62, #00a854);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.app-organizer-tour__subtitle {
    font-size: 1.1rem;
    color: var(--text-color-secondary);
    max-width: 600px;
    margin: 0 auto;
}

/* Карточка организатора */
.app-organizer-tour__card {
    background: var(--background-color-tertiary);
    border-radius: 24px;
    overflow: hidden;
    border: 1px solid var(--card-border-color);
    margin-bottom: 40px;
    transition: transform 0.3s ease;
}

.app-organizer-tour__card:hover {
    transform: translateY(-5px);
}

.app-organizer-tour__card-image {
    position: relative;
    height: 320px;
    overflow: hidden;
}

.app-organizer-tour__card-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
}

.app-organizer-tour__card:hover .app-organizer-tour__card-image img {
    transform: scale(1.05);
}

.app-organizer-tour__card-badge {
    position: absolute;
    top: 20px;
    right: 20px;
    background: rgba(0, 206, 98, 0.95);
    padding: 8px 16px;
    border-radius: 25px;
    font-size: 0.85rem;
    font-weight: 600;
    color: white;
    backdrop-filter: blur(10px);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.app-organizer-tour__card-info {
    padding: 30px;
}

.app-organizer-tour__card-header {
    margin-bottom: 20px;
}

.app-organizer-tour__card-name {
    font-size: 1.6rem;
    font-weight: 800;
    color: var(--text-color-primary);
    margin-bottom: 5px;
}

.app-organizer-tour__card-role {
    color: #00ce62;
    margin-bottom: 15px;
    font-size: 1rem;
    font-weight: 500;
}

.app-organizer-tour__card-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 10px;
}

.app-organizer-tour__card-tag {
    background: rgba(0, 206, 98, 0.1);
    padding: 6px 12px;
    border-radius: 15px;
    font-size: 0.8rem;
    color: #00ce62;
    border: 1px solid rgba(0, 206, 98, 0.2);
}

/* Статистика организатора */
.app-organizer-tour__stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 15px;
    background: var(--background-color-secondary);
    border-radius: 16px;
    padding: 20px;
    margin: 25px 0;
    border: 1px solid var(--card-border-color);
}

.app-organizer-tour__stat {
    text-align: center;
    padding: 10px;
}

.app-organizer-tour__stat-value {
    display: block;
    font-size: 1.3rem;
    font-weight: 800;
    color: #00ce62;
    margin-bottom: 5px;
}

.app-organizer-tour__stat-label {
    display: block;
    font-size: 0.75rem;
    color: var(--text-color-tertiary);
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

/* Кнопки организатора */
.app-organizer-tour__actions {
    display: flex;
    gap: 15px;
    margin-top: 25px;
}

.app-organizer-tour__action-btn {
    flex: 1;
    padding: 16px 24px;
    border: none;
    border-radius: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    font-size: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
}

.app-organizer-tour__action-btn:active {
    transform: scale(0.98);
}

.app-organizer-tour__action-btn--primary {
    background: linear-gradient(135deg, #00ce62 0%, #00a854 100%);
    color: white;
    box-shadow: 0 4px 15px rgba(0, 206, 98, 0.3);
}

.app-organizer-tour__action-btn--primary:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(0, 206, 98, 0.4);
}

.app-organizer-tour__action-btn--secondary {
    background: var(--background-color-tertiary);
    color: var(--text-color-primary);
    border: 2px solid var(--card-border-color);
}

.app-organizer-tour__action-btn--secondary:hover {
    background: var(--background-color-secondary);
    border-color: #00ce62;
    color: #00ce62;
    transform: translateY(-3px);
}


/* Сетка элементов */
.app-dagestan-category__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 20px;
    margin-bottom: 100px;
}

.app-dagestan-item {
    background: var(--background-color-secondary);
    border-radius: 16px;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.3s ease;
    border: 1px solid var(--card-border-color);
}

.app-dagestan-item:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
    border-color: var(--card-border-hover-color);
    
}

.app-dagestan-item__image {
    position: relative;
    height: 200px;
    overflow: hidden;
}

.app-dagestan-item__image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
}

.app-dagestan-item:hover .app-dagestan-item__image img {
    transform: scale(1.1);
}

.app-dagestan-item__badge {
    position: absolute;
    bottom: 15px;
    right: 15px;
    background: #00ce62;
    color: white;
    padding: 5px 12px;
    border-radius: 15px;
    font-size: 0.75rem;
    font-weight: 600;
}

.app-dagestan-item__badge--spicy {
    background: rgba(220, 53, 69, 0.9);
}

.app-dagestan-item__info {
    padding: 20px;
}

.app-dagestan-item__title {
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--dropdown-title-color);
    margin-bottom: 10px;
}

.app-dagestan-item__description {
    color: var(--text-color-secondary);
    font-size: 0.9rem;
    line-height: 1.5;
    margin-bottom: 15px;
}

.app-dagestan-item__features {
    display: flex;
    justify-content: space-between;
    font-size: 0.8rem;
    color: var(--text-color-tertiary);
}

/* Особенности культуры */
.app-dagestan-features {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
    margin-bottom: 100px;
}

.app-dagestan-feature {
    background: var(--background-color-tertiary);
    border-radius: 16px;
    padding: 20px;
    display: flex;
    align-items: flex-start;
    gap: 15px;
    transition: transform 0.3s ease;
    border: 1px solid var(--card-border-color);
}

.app-dagestan-feature:hover {
    transform: translateY(-3px);
    border-color: var(--card-border-hover-color);
}

.app-dagestan-feature__icon {
    font-size: 2rem;
    flex-shrink: 0;
}

.app-dagestan-feature__content {
    flex: 1;
}

.app-dagestan-feature__title {
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--dropdown-title-color);
    margin-bottom: 5px;
}

.app-dagestan-feature__description {
    color: var(--text-color-secondary);
    font-size: 0.9rem;
    line-height: 1.5;
}

/* Призыв к действию */
.app-dagestan-cta {
    background: linear-gradient(135deg, #00ce62 0%, #00a854 100%);
    border-radius: 24px;
    padding: 50px 30px;
    text-align: center;
    margin-top: 40px;
}

.app-dagestan-cta__content {
    max-width: 600px;
    margin: 0 auto;
}

.app-dagestan-cta__title {
    font-size: 2rem;
    font-weight: 800;
    color: white;
    margin-bottom: 15px;
}

.app-dagestan-cta__subtitle {
    font-size: 1.1rem;
    color: rgba(255, 255, 255, 0.9);
    margin-bottom: 30px;
}

.app-dagestan-cta__actions {
    display: flex;
    gap: 15px;
    justify-content: center;
    flex-wrap: wrap;
}

.app-dagestan-cta__btn {
    padding: 15px 30px;
    border: none;
    border-radius: 50px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    min-width: 200px;
}

.app-dagestan-cta__btn--primary {
    background: white;
    color: #00ce62;
}

.app-dagestan-cta__btn--primary:hover {
    background: #f8f9fa;
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.app-dagestan-cta__btn--secondary {
    background: transparent;
    color: white;
    border: 2px solid rgba(255, 255, 255, 0.3);
}

.app-dagestan-cta__btn--secondary:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: white;
    transform: translateY(-3px);
}

/* Модальное окно */
.app-dagestan-modal {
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
    padding: 20px;
    backdrop-filter: blur(10px);
}

.app-dagestan-modal__content {
    background: var(--background-color-secondary);
    border-radius: 24px;
    max-width: 900px;
    max-height: 90vh;
    overflow: auto;
    position: relative;
    scrollbar-width: none;
    animation: modalAppear 0.3s ease;
    border: 1px solid var(--card-border-color);
}

@keyframes modalAppear {
    from {
        opacity: 0;
        transform: scale(0.9);
    }
    to {
        opacity: 1;
        transform: scale(1);
    }
}

.app-dagestan-modal__close {
    position: absolute;
    top: 15px;
    right: 15px;
    background: none;
    border: none;
    font-size: 2rem;
    color: var(--text-color-primary);
    cursor: pointer;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.3s;
    z-index: 10;
    background: rgba(44, 85, 48, 0.9);
}

.app-dagestan-modal__close:hover {
    background: rgba(0, 206, 98, 0.3);
}

.app-dagestan-modal__image {
    position: relative;
    height: 400px;
    overflow: hidden;
    border-radius: 0 0 16px 16px;
}

.app-dagestan-modal__image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.app-dagestan-modal__image-caption {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.8);
    color: white;
    padding: 10px 20px;
    font-size: 0.9rem;
}

.app-dagestan-modal__info {
    padding: 30px;
    overflow-y: auto;
}

.app-dagestan-modal__category {
    color: #00ce62;
    font-weight: 600;
    margin-bottom: 10px;
    font-size: 0.9rem;
}

.app-dagestan-modal__title {
    font-size: 2rem;
    font-weight: 800;
    color: var(--text-color-primary);
    margin-bottom: 25px;
    line-height: 1.2;
}

.app-dagestan-modal__section {
    margin-bottom: 25px;
}

.app-dagestan-modal__section-title {
    font-size: 1.2rem;
    font-weight: 700;
    color: #00ce62;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    gap: 10px;
}

.app-dagestan-modal__text {
    color: var(--text-color-secondary);
    line-height: 1.6;
    font-size: 1rem;
}

.app-dagestan-modal__recipe {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    margin-top: 10px;
}

.app-dagestan-modal__ingredient {
    color: var(--text-color-secondary);
    font-size: 0.9rem;
    padding: 5px 0;
}

.app-dagestan-modal__features {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
    background: var(--background-color-tertiary);
    padding: 20px;
    border-radius: 12px;
    margin-top: 30px;
    border: 1px solid var(--card-border-color);
}

.app-dagestan-modal__feature {
    color: var(--text-color-secondary);
    font-size: 0.9rem;
    line-height: 1.4;
}

.app-dagestan-modal__feature strong {
    color: #00ce62;
}

.app-dagestan-modal__footer {
    margin-top: 30px;
    padding-top: 20px;
    border-top: 1px solid var(--card-border-color);
}

.app-dagestan-modal__tip {
    color: var(--text-color-secondary);
    font-style: italic;
    font-size: 0.95rem;
    line-height: 1.5;
}

/* Адаптивность */
@media (max-width: 768px) {
    .app-organizer-tour__title {
        font-size: 2rem;
    }
    
    .app-organizer-tour__stats {
        grid-template-columns: repeat(2, 1fr);
    }
    
    .app-organizer-tour__actions {
        flex-direction: column;
    }
    
    .app-dagestan-cta__btn {
        min-width: 100%;
    }
    
    .app-organizer-tour__card-image {
        height: 250px;
    }
    
    .app-dagestan-category {
        padding: 20px;
    }
    
    .app-dagestan-modal__image {
        height: 250px;
        border-radius: 16px 16px 0 0;
    }
    
    .app-dagestan-modal__features {
        grid-template-columns: 1fr;
    }
    
    .app-dagestan-hero__stats {
        grid-template-columns: repeat(2, 1fr);
    }
    
    .app-dagestan-hero__features {
        grid-template-columns: 1fr;
    }
}

@media (min-width: 1024px) {
    .app-organizer-tour__card {
        display: flex;
        height: 400px;
    }
    
    .app-organizer-tour__card-image {
        width: 40%;
        height: 100%;
    }
    
    .app-organizer-tour__card-info {
        width: 60%;
        padding: 40px;
    }
    
    .app-organizer-tour__card-name {
        font-size: 2rem;
    }
}

@media (max-width: 480px) {
    .app-organizer-tour__title {
        font-size: 1.7rem;
    }
    
    .app-organizer-tour__card-image {
        height: 200px;
    }
    
    .app-dagestan-category__grid {
        grid-template-columns: 1fr;
    }
    
    .app-dagestan-features {
        grid-template-columns: 1fr;
    }
    
    .app-dagestan-modal__recipe {
        grid-template-columns: 1fr;
    }
}
</style>