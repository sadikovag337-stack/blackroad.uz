'use strict';

// ========================================
// ПЕРЕВОДЫ (RU / UZ / EN)
// Атрибуты в HTML:
//   data-lang-key="ключ"          — textContent
//   data-lang-placeholder="ключ"  — placeholder
//   data-lang-aria="ключ"         — aria-label
// ========================================
(function () {
    const translations = {
        ru: {
            meta_title: 'BLACK ROAD — асфальтирование и дорожные работы',
            meta_desc: 'BLACK ROAD — профессиональная укладка асфальта, строительство дорог и благоустройство в Узбекистане.',
            nav_home: 'Главная', nav_services: 'Услуги', nav_works: 'Наши работы', nav_about: 'О нас', nav_contacts: 'Контакты',
            aria_logo: 'BLACK ROAD — на главную', aria_nav: 'Основная навигация', aria_burger: 'Открыть меню', aria_lang: 'Выбор языка',
            skip: 'Перейти к содержимому', aria_prev: 'Предыдущий слайд', aria_next: 'Следующий слайд', aria_top: 'Наверх', aria_slide: 'Слайд',

            hero_badge: 'ПРОФЕССИОНАЛЬНАЯ УКЛАДКА',
            hero_title_1: 'Асфальтируем', hero_title_2: 'дороги будущего',
            hero_desc: 'Качественный асфальт, укладка дорог и гидроизоляция в Узбекистане. Работаем с 2010 года.',
            hero_order: 'Заказать сейчас',
            stats_years: 'лет опыта', stats_projects: 'проектов', stats_clients: 'довольных клиентов',

            services_eyebrow: 'НАШИ ВОЗМОЖНОСТИ', services_title: 'Профессиональные дорожные работы',
            s1_t: 'Строительство дорог', s1_p: 'Новая дорога с подготовкой основания и качественным покрытием.',
            s2_t: 'Асфальтирование дворов', s2_p: 'Парковки, придворные территории и внутриквартальные проезды.',
            s3_t: 'Тротуары', s3_p: 'Благоустройство пешеходных зон и подъездов.',
            s4_t: 'Ремонт покрытия', s4_p: 'Ямочный ремонт и восстановление изношенного асфальта.',

            works_eyebrow: 'РЕАЛИЗОВАННЫЕ ПРОЕКТЫ', works_title: 'Качество видно в каждой детали',
            w1_t: 'Дорожное покрытие', w1_p: 'Современное оборудование и точный контроль толщины слоя.',
            w2_t: 'Городские объекты', w2_p: 'Работы в плотном графике с соблюдением сроков и безопасности.',
            w3_t: 'Благоустройство', w3_p: 'Аккуратная подготовка оснований и ровная укладка асфальта.',

            about_eyebrow: 'О BLACK ROAD', about_title: 'Надёжный подрядчик с собственным парком техники',
            about_p: 'Мы выполняем комплексные дорожные работы: от обследования и подготовки основания до укладки асфальтобетонного покрытия.',
            about_li1: 'Контроль качества на каждом этапе', about_li2: 'Современная техника и опытные специалисты', about_li3: 'Гарантия на выполненные работы',

            calc_eyebrow: 'ПРЕДВАРИТЕЛЬНЫЙ РАСЧЁТ', calc_title: 'Узнайте примерную стоимость',
            calc_type: 'Тип работ', calc_t_road: 'Строительство дороги', calc_t_yard: 'Асфальтирование двора', calc_t_sidewalk: 'Тротуар', calc_t_repair: 'Ремонт покрытия',
            calc_area: 'Площадь, м²', calc_area_ph: 'Например, 500',
            calc_material: 'Материал', calc_m_asphalt: 'Асфальтобетон', calc_m_crushed: 'Щебень', calc_m_bitumen: 'Битумная смесь',
            calc_btn: 'Рассчитать', calc_total: 'Итого:', calc_currency: 'сум',
            calc_note: 'Предварительная оценка. Точную стоимость назовём после осмотра объекта.',
            err_area: 'Введите площадь — целое число от 1 до 100 000.',
            err_network: 'Ошибка сети. Проверьте подключение и попробуйте снова.',
            err_generic: 'Что-то пошло не так. Попробуйте позже.',
            err_bad_area: 'Введите площадь — целое число от 1 до 100 000.',
            err_bad_work_type: 'Выберите тип работ из списка.',
            err_bad_material: 'Выберите материал из списка.',
            err_bad_name: 'Имя должно содержать от 2 до 50 символов.',
            err_bad_phone: 'Проверьте номер телефона.',
            err_bad_message: 'Комментарий слишком длинный (максимум 1000 символов).',
            err_rate_limited: 'Слишком много запросов. Попробуйте чуть позже.',
            err_unavailable: 'Сервис временно недоступен. Позвоните нам по телефону.',
            err_send_failed: 'Не удалось отправить заявку. Попробуйте позже или позвоните нам.',
            err_timeout: 'Сервер не отвечает. Попробуйте ещё раз.',

            contact_eyebrow: 'СВЯЖИТЕСЬ С НАМИ', contact_title: 'Обсудим ваш проект',
            contact_p: 'Оставьте заявку, и мы перезвоним для уточнения деталей.',
            form_name: 'Ваше имя', form_phone: 'Телефон', form_message: 'Комментарий (необязательно)', form_message_ph: 'Что и где нужно сделать?',
            form_submit: 'Отправить заявку', form_sending: 'Отправка…',
            form_ok: '✅ Заявка отправлена! Мы свяжемся с вами.',
            form_fill: 'Пожалуйста, укажите имя и телефон.',
            footer_rights: '© 2026 BLACK ROAD. Все права защищены.'
        },

        uz: {
            meta_title: 'BLACK ROAD — asfalt yotqizish va yo‘l ishlari',
            meta_desc: 'BLACK ROAD — O‘zbekistonda professional asfalt yotqizish, yo‘l qurilishi va obodonlashtirish.',
            nav_home: 'Bosh sahifa', nav_services: 'Xizmatlar', nav_works: 'Bizning ishlar', nav_about: 'Biz haqimizda', nav_contacts: 'Kontaktlar',
            aria_logo: 'BLACK ROAD — bosh sahifaga', aria_nav: 'Asosiy navigatsiya', aria_burger: 'Menyuni ochish', aria_lang: 'Tilni tanlash',
            skip: 'Asosiy kontentga o‘tish', aria_prev: 'Oldingi slayd', aria_next: 'Keyingi slayd', aria_top: 'Yuqoriga', aria_slide: 'Slayd',

            hero_badge: 'PROFESSIONAL ASFALTLASH',
            hero_title_1: 'Kelajak yo‘llarini', hero_title_2: 'asfaltlaymiz',
            hero_desc: 'O‘zbekistonda sifatli asfalt, yo‘l qurilishi va gidroizolyatsiya. 2010-yildan beri ishlaymiz.',
            hero_order: 'Hozir buyurtma berish',
            stats_years: 'yillik tajriba', stats_projects: 'loyiha', stats_clients: 'mamnun mijoz',

            services_eyebrow: 'IMKONIYATLARIMIZ', services_title: 'Professional yo‘l ishlari',
            s1_t: 'Yo‘l qurilishi', s1_p: 'Asosni tayyorlash va sifatli qoplama bilan yangi yo‘l.',
            s2_t: 'Hovlilarni asfaltlash', s2_p: 'Avtoturargohlar, hovli hududlari va mahalla ichidagi yo‘llar.',
            s3_t: 'Trotuarlar', s3_p: 'Piyodalar zonalari va kirish yo‘llarini obodonlashtirish.',
            s4_t: 'Qoplamani ta’mirlash', s4_p: 'Chuqurlarni ta’mirlash va eskirgan asfaltni tiklash.',

            works_eyebrow: 'AMALGA OSHIRILGAN LOYIHALAR', works_title: 'Sifat har bir detalda ko‘rinadi',
            w1_t: 'Yo‘l qoplamasi', w1_p: 'Zamonaviy uskunalar va qatlam qalinligini aniq nazorat qilish.',
            w2_t: 'Shahar obyektlari', w2_p: 'Qisqa muddatda, xavfsizlik qoidalariga rioya qilgan holda bajarilgan ishlar.',
            w3_t: 'Obodonlashtirish', w3_p: 'Asoslarni puxta tayyorlash va asfaltni tekis yotqizish.',

            about_eyebrow: 'BLACK ROAD HAQIDA', about_title: 'O‘z texnika parkiga ega ishonchli pudratchi',
            about_p: 'Biz kompleks yo‘l ishlarini bajaramiz: obyektni o‘rganish va asosni tayyorlashdan asfaltbeton qoplamasini yotqizishgacha.',
            about_li1: 'Har bir bosqichda sifat nazorati', about_li2: 'Zamonaviy texnika va tajribali mutaxassislar', about_li3: 'Bajarilgan ishlarga kafolat',

            calc_eyebrow: 'DASTLABKI HISOB-KITOB', calc_title: 'Taxminiy narxni bilib oling',
            calc_type: 'Ish turi', calc_t_road: 'Yo‘l qurilishi', calc_t_yard: 'Hovlini asfaltlash', calc_t_sidewalk: 'Trotuar', calc_t_repair: 'Qoplamani ta’mirlash',
            calc_area: 'Maydon, m²', calc_area_ph: 'Masalan, 500',
            calc_material: 'Material', calc_m_asphalt: 'Asfaltbeton', calc_m_crushed: 'Shag‘al', calc_m_bitumen: 'Bitumli aralashma',
            calc_btn: 'Hisoblash', calc_total: 'Jami:', calc_currency: 'so‘m',
            calc_note: 'Dastlabki baho. Aniq narxni obyektni ko‘rib chiqqach aytamiz.',
            err_area: 'Maydonni kiriting — 1 dan 100 000 gacha butun son.',
            err_network: 'Tarmoq xatosi. Ulanishni tekshirib, qayta urinib ko‘ring.',
            err_generic: 'Nimadir xato ketdi. Keyinroq urinib ko‘ring.',
            err_bad_area: 'Maydonni kiriting — 1 dan 100 000 gacha butun son.',
            err_bad_work_type: 'Ish turini ro‘yxatdan tanlang.',
            err_bad_material: 'Materialni ro‘yxatdan tanlang.',
            err_bad_name: 'Ism 2 dan 50 tagacha belgidan iborat bo‘lishi kerak.',
            err_bad_phone: 'Telefon raqamini tekshiring.',
            err_bad_message: 'Izoh juda uzun (ko‘pi bilan 1000 belgi).',
            err_rate_limited: 'So‘rovlar juda ko‘p. Birozdan keyin urinib ko‘ring.',
            err_unavailable: 'Xizmat vaqtincha ishlamayapti. Bizga qo‘ng‘iroq qiling.',
            err_send_failed: 'Arizani yuborib bo‘lmadi. Keyinroq urinib ko‘ring yoki qo‘ng‘iroq qiling.',
            err_timeout: 'Server javob bermayapti. Qayta urinib ko‘ring.',

            contact_eyebrow: 'BIZ BILAN BOG‘LANING', contact_title: 'Loyihangizni muhokama qilamiz',
            contact_p: 'Ariza qoldiring, tafsilotlarni aniqlashtirish uchun sizga qo‘ng‘iroq qilamiz.',
            form_name: 'Ismingiz', form_phone: 'Telefon', form_message: 'Izoh (ixtiyoriy)', form_message_ph: 'Nima va qayerda qilish kerak?',
            form_submit: 'Ariza yuborish', form_sending: 'Yuborilmoqda…',
            form_ok: '✅ Ariza yuborildi! Siz bilan bog‘lanamiz.',
            form_fill: 'Iltimos, ism va telefon raqamini kiriting.',
            footer_rights: '© 2026 BLACK ROAD. Barcha huquqlar himoyalangan.'
        },

        en: {
            meta_title: 'BLACK ROAD — asphalt paving and road works',
            meta_desc: 'BLACK ROAD — professional asphalt paving, road construction and site improvement in Uzbekistan.',
            nav_home: 'Home', nav_services: 'Services', nav_works: 'Our works', nav_about: 'About', nav_contacts: 'Contacts',
            aria_logo: 'BLACK ROAD — home', aria_nav: 'Main navigation', aria_burger: 'Open menu', aria_lang: 'Choose language',
            skip: 'Skip to content', aria_prev: 'Previous slide', aria_next: 'Next slide', aria_top: 'Back to top', aria_slide: 'Slide',

            hero_badge: 'PROFESSIONAL PAVING',
            hero_title_1: 'We pave', hero_title_2: 'the roads of the future',
            hero_desc: 'High-quality asphalt, road construction and waterproofing in Uzbekistan. Working since 2010.',
            hero_order: 'Order now',
            stats_years: 'years of experience', stats_projects: 'projects', stats_clients: 'happy clients',

            services_eyebrow: 'WHAT WE DO', services_title: 'Professional road works',
            s1_t: 'Road construction', s1_p: 'A new road with proper base preparation and a quality surface.',
            s2_t: 'Yard paving', s2_p: 'Parking lots, courtyards and driveways inside residential areas.',
            s3_t: 'Sidewalks', s3_p: 'Landscaping of pedestrian zones and entrances.',
            s4_t: 'Surface repair', s4_p: 'Pothole repair and restoration of worn asphalt.',

            works_eyebrow: 'COMPLETED PROJECTS', works_title: 'Quality shows in every detail',
            w1_t: 'Road surfacing', w1_p: 'Modern equipment and precise control of layer thickness.',
            w2_t: 'City projects', w2_p: 'Work on tight schedules, on time and with safety in mind.',
            w3_t: 'Site improvement', w3_p: 'Careful base preparation and smooth asphalt laying.',

            about_eyebrow: 'ABOUT BLACK ROAD', about_title: 'A reliable contractor with its own fleet of machinery',
            about_p: 'We carry out complete road works: from site survey and base preparation to laying asphalt concrete.',
            about_li1: 'Quality control at every stage', about_li2: 'Modern machinery and experienced specialists', about_li3: 'Warranty on completed work',

            calc_eyebrow: 'PRELIMINARY ESTIMATE', calc_title: 'Get an approximate price',
            calc_type: 'Type of work', calc_t_road: 'Road construction', calc_t_yard: 'Yard paving', calc_t_sidewalk: 'Sidewalk', calc_t_repair: 'Surface repair',
            calc_area: 'Area, m²', calc_area_ph: 'For example, 500',
            calc_material: 'Material', calc_m_asphalt: 'Asphalt concrete', calc_m_crushed: 'Crushed stone', calc_m_bitumen: 'Bitumen mix',
            calc_btn: 'Calculate', calc_total: 'Total:', calc_currency: 'UZS',
            calc_note: 'Preliminary estimate. The exact price is given after a site inspection.',
            err_area: 'Enter the area — a whole number from 1 to 100,000.',
            err_network: 'Network error. Check your connection and try again.',
            err_generic: 'Something went wrong. Please try again later.',
            err_bad_area: 'Enter the area — a whole number from 1 to 100,000.',
            err_bad_work_type: 'Choose a type of work from the list.',
            err_bad_material: 'Choose a material from the list.',
            err_bad_name: 'The name must be 2 to 50 characters long.',
            err_bad_phone: 'Please check the phone number.',
            err_bad_message: 'The comment is too long (1,000 characters max).',
            err_rate_limited: 'Too many requests. Please try again in a moment.',
            err_unavailable: 'The service is temporarily unavailable. Please call us.',
            err_send_failed: 'Could not send your request. Please try again later or call us.',
            err_timeout: 'The server is not responding. Please try again.',

            contact_eyebrow: 'CONTACT US', contact_title: 'Let’s discuss your project',
            contact_p: 'Leave a request and we will call you back to clarify the details.',
            form_name: 'Your name', form_phone: 'Phone', form_message: 'Comment (optional)', form_message_ph: 'What needs to be done, and where?',
            form_submit: 'Send request', form_sending: 'Sending…',
            form_ok: '✅ Request sent! We will contact you soon.',
            form_fill: 'Please enter your name and phone number.',
            footer_rights: '© 2026 BLACK ROAD. All rights reserved.'
        }
    };

    const LOCALES = { ru: 'ru-RU', uz: 'uz-UZ', en: 'en-US' };
    const STORAGE_KEY = 'br_lang';

    function safeStorage(op, value) {
        try {
            return op === 'get' ? localStorage.getItem(STORAGE_KEY) : localStorage.setItem(STORAGE_KEY, value);
        } catch (e) { return null; }
    }

    let current = 'ru';

    // Язык по умолчанию: сохранённый выбор → язык браузера (uz/ru/en) → русский
    function detectLang() {
        const saved = safeStorage('get');
        if (translations[saved]) return saved;
        const langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
        for (const l of langs) {
            const code = String(l).slice(0, 2).toLowerCase();
            if (translations[code]) return code;
        }
        return 'ru';
    }

    const has = (key) => Boolean(translations[current] && translations[current][key]) || Boolean(translations.ru[key]);

    function t(key) {
        return (translations[current] && translations[current][key]) || translations.ru[key] || key;
    }

    function apply(lang) {
        document.documentElement.lang = lang;
        document.title = t('meta_title');
        const desc = document.querySelector('meta[name="description"]');
        if (desc) desc.setAttribute('content', t('meta_desc'));

        document.querySelectorAll('[data-lang-key]').forEach(el => { el.textContent = t(el.dataset.langKey); });
        document.querySelectorAll('[data-lang-placeholder]').forEach(el => { el.placeholder = t(el.dataset.langPlaceholder); });
        document.querySelectorAll('[data-lang-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.langAria)); });

        document.querySelectorAll('.lang-btn').forEach(btn => {
            const active = btn.dataset.lang === lang;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-pressed', String(active));
        });
    }

    function setLang(lang) {
        if (!translations[lang]) return;
        current = lang;
        safeStorage('set', lang);
        apply(lang);
        document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang } }));
    }

    function formatNumber(n) {
        try { return new Intl.NumberFormat(LOCALES[current] || 'ru-RU').format(n); }
        catch (e) { return String(n); }
    }

    window.I18N = { t, has, setLang, formatNumber, getLang: () => current, translations };

    function initI18n() {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => setLang(btn.dataset.lang));
        });
        setLang(detectLang());
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initI18n);
    } else {
        initI18n();
    }
})();
