'use strict';

// ========================================
// ЛОГИКА СТРАНИЦЫ
// ========================================
(function () {
    const t = (key) => (window.I18N ? window.I18N.t(key) : key);
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.documentElement.classList.add('js');

    // ---------- 1. Бургер-меню ----------
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');

    function setMenu(open) {
        burger.classList.toggle('active', open);
        nav.classList.toggle('active', open);
        burger.setAttribute('aria-expanded', String(open));
    }

    if (burger && nav) {
        burger.addEventListener('click', () => setMenu(!nav.classList.contains('active')));
        nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && nav.classList.contains('active')) { setMenu(false); burger.focus(); }
        });
        document.addEventListener('click', (e) => {
            if (nav.classList.contains('active') && !nav.contains(e.target) && !burger.contains(e.target)) setMenu(false);
        });
    }

    // ---------- 2. Кнопка «Наверх» ----------
    const scrollBtn = document.getElementById('scrollTopBtn');
    if (scrollBtn) {
        const onScroll = () => scrollBtn.classList.toggle('visible', window.scrollY > 500);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
    }

    // ---------- 3. Слайдер ----------
    const slider = document.getElementById('slider');
    const wrapper = document.getElementById('sliderWrapper');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsBox = document.getElementById('dots');

    if (slider && wrapper && prevBtn && nextBtn && dotsBox) {
        const slides = Array.from(slider.querySelectorAll('.slide'));
        const total = slides.length;
        const dots = [];
        let current = 0;
        let timer = null;

        slides.forEach((slide, i) => {
            slide.setAttribute('role', 'group');
            slide.setAttribute('aria-roledescription', 'slide');
            slide.setAttribute('aria-label', `${i + 1} / ${total}`);
        });

        slides.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'dot';
            dot.addEventListener('click', () => { goTo(i); restart(); });
            dotsBox.appendChild(dot);
            dots.push(dot);
        });

        function labelDots() {
            dots.forEach((d, i) => d.setAttribute('aria-label', `${t('aria_slide')} ${i + 1}`));
        }

        function goTo(index) {
            current = (index + total) % total;
            slider.style.transform = `translateX(${-current * 100}%)`;
            dots.forEach((d, i) => {
                d.classList.toggle('active', i === current);
                d.setAttribute('aria-current', i === current ? 'true' : 'false');
            });
            slides.forEach((s, i) => s.setAttribute('aria-hidden', String(i !== current)));
        }

        const stop = () => { clearInterval(timer); timer = null; };
        const start = () => { if (!reduceMotion && !timer && total > 1) timer = setInterval(() => goTo(current + 1), 5000); };
        const restart = () => { stop(); start(); };

        nextBtn.addEventListener('click', () => { goTo(current + 1); restart(); });
        prevBtn.addEventListener('click', () => { goTo(current - 1); restart(); });

        wrapper.addEventListener('mouseenter', stop);
        wrapper.addEventListener('mouseleave', start);
        wrapper.addEventListener('focusin', stop);
        wrapper.addEventListener('focusout', start);
        document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

        // Свайп на телефонах
        let touchX = null;
        wrapper.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; stop(); }, { passive: true });
        wrapper.addEventListener('touchend', (e) => {
            if (touchX !== null) {
                const dx = e.changedTouches[0].clientX - touchX;
                if (Math.abs(dx) > 40) goTo(current + (dx < 0 ? 1 : -1));
            }
            touchX = null;
            start();
        }, { passive: true });

        document.addEventListener('languagechange', labelDots);
        labelDots();
        goTo(0);
        start();
    }

    // ---------- 4. Появление блоков при скролле ----------
    const revealEls = document.querySelectorAll('.category-item, .about-grid, .calculator-box, .contact-grid');
    if ('IntersectionObserver' in window && !reduceMotion) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) { entry.target.classList.add('animated'); io.unobserve(entry.target); }
            });
        }, { threshold: 0.1 });
        revealEls.forEach(el => { el.classList.add('reveal'); io.observe(el); });
    }

    // ---------- 5. Счётчики ----------
    const counters = document.querySelectorAll('.counter');
    const stats = document.querySelector('.banner-stats');
    if (counters.length && stats && 'IntersectionObserver' in window && !reduceMotion) {
        const io = new IntersectionObserver((entries) => {
            if (!entries.some(e => e.isIntersecting)) return;
            io.disconnect();
            counters.forEach(counter => {
                const target = parseInt(counter.dataset.target, 10);
                const steps = 40;
                let step = 0;
                counter.textContent = '0';
                const timer = setInterval(() => {
                    step += 1;
                    counter.textContent = Math.round(target * step / steps);
                    if (step >= steps) clearInterval(timer);
                }, 40);
            });
        }, { threshold: 0.5 });
        io.observe(stats);
    }

    // ---------- helpers ----------
    async function postJSON(url, payload, timeoutMs = 10000) {
        const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            signal: AbortSignal.timeout ? AbortSignal.timeout(timeoutMs) : undefined
        });
        let data = {};
        try { data = await res.json(); } catch (e) { /* пустой/не-JSON ответ */ }
        return { res, data };
    }

    // Текст ошибки на текущем языке: сервер отдаёт стабильный code (bad_phone, rate_limited, ...)
    function errorText(data) {
        const key = data && data.code ? `err_${data.code}` : '';
        return key && window.I18N && window.I18N.has(key) ? t(key) : t('err_generic');
    }

    function networkErrorText(err) {
        return err && (err.name === 'TimeoutError' || err.name === 'AbortError') ? t('err_timeout') : t('err_network');
    }

    function markInvalid(input, invalid) {
        if (!input) return;
        if (invalid) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    }

    // ---------- 6. Калькулятор ----------
    const calcBtn = document.getElementById('calcBtn');
    const calcPrice = document.getElementById('calcPrice');
    const calcError = document.getElementById('calcError');
    const areaInput = document.getElementById('area');
    let lastTotal = null;

    function renderPrice() {
        const formatNum = window.I18N ? window.I18N.formatNumber : String;
        calcPrice.textContent = lastTotal === null
            ? '—'
            : `${formatNum(lastTotal)} ${t('calc_currency')}`;
    }

    function showCalcError(message) {
        calcError.textContent = message || '';
        calcError.hidden = !message;
    }

    if (calcBtn && calcPrice && areaInput) {
        async function calculate() {
            showCalcError('');
            const workType = document.getElementById('workType').value;
            const material = document.getElementById('material').value;
            const raw = areaInput.value.trim();
            const area = Number(raw);

            if (!raw || !Number.isInteger(area) || area < 1 || area > 100000) {
                lastTotal = null; renderPrice();
                markInvalid(areaInput, true);
                showCalcError(t('err_area'));
                areaInput.focus();
                return;
            }
            markInvalid(areaInput, false);

            calcBtn.disabled = true;
            try {
                const { data } = await postJSON('/api/calculator', { workType, area, material });
                if (data.success) {
                    lastTotal = data.data.total;
                    renderPrice();
                } else {
                    lastTotal = null; renderPrice();
                    showCalcError(errorText(data));
                }
            } catch (e) {
                showCalcError(networkErrorText(e));
            } finally {
                calcBtn.disabled = false;
            }
        }

        calcBtn.addEventListener('click', calculate);
        areaInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') calculate(); });

        // Параметры изменились — прежняя сумма уже неверна, не показываем её
        ['workType', 'material', 'area'].forEach((id) => {
            document.getElementById(id).addEventListener('input', () => {
                if (lastTotal !== null) { lastTotal = null; renderPrice(); }
                markInvalid(areaInput, false);
                showCalcError('');
            });
        });
        document.addEventListener('languagechange', () => { renderPrice(); if (!calcError.hidden) showCalcError(''); });
    }

    // ---------- 7. Форма заявки ----------
    const form = document.getElementById('tgForm');
    const submitBtn = document.getElementById('submitBtn');
    const statusEl = document.getElementById('formStatus');

    function setStatus(message, type) {
        statusEl.textContent = message || '';
        statusEl.hidden = !message;
        statusEl.className = 'form-status' + (type ? ' ' + type : '');
    }

    if (form && submitBtn && statusEl) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            setStatus('');

            const name = form.elements.name.value.trim();
            const phone = form.elements.phone.value.trim();
            const message = form.elements.message.value.trim();
            const website = form.elements.website.value;

            const nameBad = name.length < 2;
            const phoneBad = phone.replace(/\D/g, '').length < 9;
            markInvalid(form.elements.name, nameBad);
            markInvalid(form.elements.phone, phoneBad);
            if (nameBad || phoneBad) {
                setStatus(t('form_fill'), 'error');
                (nameBad ? form.elements.name : form.elements.phone).focus();
                return;
            }

            submitBtn.disabled = true;
            submitBtn.textContent = t('form_sending');
            try {
                const { data } = await postJSON('/api/contact', { name, phone, message, website });
                if (data.success) {
                    setStatus(t('form_ok'), 'success');
                    form.reset();
                } else {
                    setStatus('❌ ' + errorText(data), 'error');
                }
            } catch (err) {
                setStatus('❌ ' + networkErrorText(err), 'error');
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = t('form_submit');
            }
        });

        form.addEventListener('input', (e) => markInvalid(e.target, false));

        document.addEventListener('languagechange', () => { if (!submitBtn.disabled) submitBtn.textContent = t('form_submit'); });
    }
})();
