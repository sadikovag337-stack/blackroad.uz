// ========================================
// ГЛАВНЫЙ JAVASCRIPT ФАЙЛ
// ВСЯ ЛОГИКА В ОДНОМ МЕСТЕ
// ========================================

(function() {
    'use strict';

    // ========================================
    // 1. БУРГЕР-МЕНЮ
    // ========================================
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');

    if (burger && nav) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('active');
            nav.classList.toggle('active');
        });

        document.querySelectorAll('.nav a').forEach(link => {
            link.addEventListener('click', () => {
                burger.classList.remove('active');
                nav.classList.remove('active');
            });
        });
    }

    // ========================================
    // 2. КНОПКА "НАВЕРХ"
    // ========================================
    const scrollBtn = document.getElementById('scrollTopBtn');

    if (scrollBtn) {
        window.addEventListener('scroll', () => {
            scrollBtn.classList.toggle('visible', window.scrollY > 500);
        });

        scrollBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ========================================
    // 3. СЛАЙДЕР
    // ========================================
    const slider = document.getElementById('slider');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('dots');

    if (slider && prevBtn && nextBtn && dotsContainer) {
        let currentSlide = 0;
        const totalSlides = document.querySelectorAll('.slide').length;

        // Создаём точки
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.dataset.index = i;
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }

        function goToSlide(index) {
            currentSlide = index;
            const offset = -index * 100;
            slider.style.transform = `translateX(${offset}%)`;
            document.querySelectorAll('.dot').forEach((d, i) => {
                d.classList.toggle('active', i === index);
            });
        }

        function nextSlide() {
            goToSlide((currentSlide + 1) % totalSlides);
        }

        function prevSlide() {
            goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
        }

        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);

        // Автопрокрутка
        let autoSlide = setInterval(nextSlide, 4000);
        const sliderWrapper = document.querySelector('.slider-wrapper');

        if (sliderWrapper) {
            sliderWrapper.addEventListener('mouseenter', () => clearInterval(autoSlide));
            sliderWrapper.addEventListener('mouseleave', () => {
                autoSlide = setInterval(nextSlide, 4000);
            });
        }
    }

    // ========================================
    // 4. АНИМАЦИЯ ПРИ СКРОЛЛЕ
    // ========================================
    const animateElements = document.querySelectorAll(
        '.category-item, .product-card, .review-card, .adv-item, .about-grid, .calculator-box'
    );

    if (animateElements.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                }
            });
        }, { threshold: 0.1 });

        animateElements.forEach(el => observer.observe(el));
    }

    // ========================================
    // 5. СЧЁТЧИКИ
    // ========================================
    const counters = document.querySelectorAll('.counter');
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;
        counters.forEach(counter => {
            const target = parseInt(counter.dataset.target);
            let current = 0;
            const increment = Math.ceil(target / 40);
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = current;
                }
            }, 50);
        });
        countersAnimated = true;
    }

    const statsElement = document.querySelector('.banner-stats');
    if (statsElement) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) animateCounters();
            });
        }, { threshold: 0.5 });
        observer.observe(statsElement);
    }

    // ========================================
    // 6. КАЛЬКУЛЯТОР (клиентская часть)
    // ========================================
    const calcBtn = document.getElementById('calcBtn');
    const calcPrice = document.getElementById('calcPrice');

    if (calcBtn && calcPrice) {
        calcBtn.addEventListener('click', async function() {
            const workType = document.getElementById('workType').value;
            const area = parseInt(document.getElementById('area').value) || 0;
            const material = document.getElementById('material').value;

            if (area < 1) {
                alert('Введите корректную площадь');
                return;
            }

            try {
                const response = await fetch('/api/calculator', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ workType, area, material })
                });

                const data = await response.json();

                if (data.success) {
                    calcPrice.textContent = data.data.total.toLocaleString() + ' сум';
                } else {
                    alert('Ошибка: ' + (data.error || 'Неизвестная ошибка'));
                }
            } catch (error) {
                alert('Ошибка сети. Проверьте подключение.');
                console.error(error);
            }
        });
    }

    // ========================================
    // 7. ОТПРАВКА ФОРМЫ (через сервер)
    // ========================================
    const tgForm = document.getElementById('tgForm');

    if (tgForm) {
        tgForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const name = document.getElementById('userName').value.trim();
            const phone = document.getElementById('userPhone').value.trim();

            if (!name || !phone) {
                alert('Пожалуйста, заполните все поля');
                return;
            }

            const btn = this.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'Отправка...';
            btn.disabled = true;

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, phone })
                });

                const data = await response.json();

                if (data.success) {
                    alert('✅ Заявка отправлена! Мы свяжемся с вами.');
                    tgForm.reset();
                } else {
                    alert('❌ ' + (data.error || 'Ошибка отправки'));
                }
            } catch (error) {
                alert('❌ Ошибка сети. Проверьте подключение.');
                console.error(error);
            } finally {
                btn.textContent = originalText;
                btn.disabled = false;
            }
        });
    }

})();