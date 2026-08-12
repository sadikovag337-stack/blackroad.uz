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
        // ... узбекские переводы
    },
    en: {
        // ... английские переводы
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