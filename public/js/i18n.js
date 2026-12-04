// ========================================
// ПЕРЕВОДЫ (i18n)
// ========================================

const translations = {
    ru: {
        home: 'Главная',
        catalog: 'Каталог',
        services: 'Услуги',
        about: 'О нас',
        contacts: 'Контакты',
        badge: 'ПРОФЕССИОНАЛЬНАЯ УКЛАДКА',
        banner_desc: 'Качественный асфальт, укладка дорог и гидроизоляция в Узбекистане. Работаем с 2010 года.',
        order_now: 'Заказать сейчас',
        our_works: 'Наши работы',
        years: 'лет опыта',
        projects: 'проектов',
        clients: 'довольных клиентов',
        // ... и все остальные переводы
    },
    uz: {
        home: 'Bosh sahifa',
        catalog: 'Katalog',
        services: 'Xizmatlar',
        about: 'Biz haqimizda',
        contacts: 'Kontaktlar',
        badge: 'PROFESSIONAL ASFALTLASH',
        banner_desc: 'O‘zbekistonda sifatli asfalt, yo‘l qurilishi va gidroizolyatsiya. 2010-yildan beri ishlaymiz.',
        order_now: 'Hozir buyurtma berish',
        our_works: 'Bizning ishlar',
        years: 'yillik tajriba',
        projects: 'loyiha',
        clients: 'mamnun mijoz'
    },
    en: {
        home: 'Home',
        catalog: 'Catalog',
        services: 'Services',
        about: 'About',
        contacts: 'Contacts',
        badge: 'PROFESSIONAL PAVING',
        banner_desc: 'High-quality asphalt, road construction and waterproofing in Uzbekistan. Working since 2010.',
        order_now: 'Order now',
        our_works: 'Our works',
        years: 'years of experience',
        projects: 'projects',
        clients: 'happy clients'
    }
};

// ========================================
// ФУНКЦИЯ ОБНОВЛЕНИЯ ЯЗЫКА
// ========================================

let currentLang = 'ru';

function updateLanguage(lang) {
    if (!translations[lang]) return;
    
    document.querySelectorAll('[data-lang-key]').forEach(el => {
        const key = el.dataset.langKey;
        if (translations[lang][key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[lang][key];
            } else {
                el.textContent = translations[lang][key];
            }
        }
    });

    // Обновляем select options
    document.querySelectorAll('select option').forEach(opt => {
        const key = opt.dataset.langKey;
        if (key && translations[lang][key]) {
            opt.textContent = translations[lang][key];
        }
    });
}

// ========================================
// ИНИЦИАЛИЗАЦИЯ
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentLang = this.dataset.lang;
            updateLanguage(currentLang);
        });
    });
});