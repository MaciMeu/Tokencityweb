// academy.js — modo oscuro/claro e idioma (ES/EN) de academy.token-city.com
// Misma lógica y mismas claves de localStorage que token-city.com
// (theme-init.js y global-scripts.js), sin depender de archivos externos.
// Se carga de forma síncrona en <head> para evitar un parpadeo del tema equivocado.
(function () {
    // Activa las animaciones de entrada (sin JS el contenido se ve igual, sin animar)
    document.documentElement.classList.add('js');

    // Tema: la preferencia guardada manda; si no hay, preferencia del sistema + hora (noche = oscuro)
    var savedTheme = localStorage.getItem('themePreference');
    var isLight;
    if (savedTheme) {
        isLight = savedTheme === 'light';
    } else {
        var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        var hour = new Date().getHours();
        var nightTime = hour >= 19 || hour < 7;
        isLight = !systemDark && !nightTime;
    }
    window.__isThemeLight = isLight;
    window.__isLangEn = localStorage.getItem('tcav-lang') === 'en';

    var TITLES = {
        es: 'Formación in-company en tokenización · Token City Academy',
        en: 'In-company tokenization training · Token City Academy'
    };

    // Email prerrellenado de «Solicitar propuesta» en cada idioma
    var MAILTO = {
        es: 'mailto:sales@token-city.com?subject=Propuesta%20formaci%C3%B3n%20in-company&body=Hola%2C%20nos%20interesa%20la%20formaci%C3%B3n%20in-company%20en%20tokenizaci%C3%B3n.%0D%0A%0D%0AEmpresa%3A%20%0D%0AN%C3%BAmero%20de%20personas%3A%20%0D%0AFechas%20preferidas%3A%20%0D%0ATel%C3%A9fono%3A%20',
        en: 'mailto:sales@token-city.com?subject=In-company%20training%20proposal&body=Hello%2C%20we%20are%20interested%20in%20the%20in-company%20tokenization%20training.%0D%0A%0D%0ACompany%3A%20%0D%0ANumber%20of%20people%3A%20%0D%0APreferred%20dates%3A%20%0D%0APhone%3A%20'
    };

    function applyLanguage() {
        var lang = document.body.classList.contains('lang-en') ? 'en' : 'es';
        document.documentElement.lang = lang;
        document.title = TITLES[lang];
        var links = document.querySelectorAll('.js-proposal');
        for (var i = 0; i < links.length; i++) links[i].href = MAILTO[lang];
        var langBtn = document.querySelector('.lang-toggle');
        if (langBtn) langBtn.setAttribute('aria-pressed', lang === 'en' ? 'true' : 'false');
    }

    function applyThemeState() {
        var light = document.body.classList.contains('light-mode');
        document.documentElement.classList.toggle('dark', !light);
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.content = light ? '#f8fafc' : '#05070a';
        var themeBtn = document.querySelector('.theme-toggle');
        if (themeBtn) themeBtn.setAttribute('aria-pressed', light ? 'true' : 'false');
    }

    // Se llama justo después de abrir <body>, antes de pintar el contenido
    window.tcAcademyInit = function () {
        if (window.__isThemeLight) document.body.classList.add('light-mode');
        if (window.__isLangEn) document.body.classList.add('lang-en');
    };

    window.toggleTheme = function () {
        var light = document.body.classList.toggle('light-mode');
        localStorage.setItem('themePreference', light ? 'light' : 'dark');
        applyThemeState();
    };

    window.toggleLanguage = function () {
        var en = document.body.classList.toggle('lang-en');
        localStorage.setItem('tcav-lang', en ? 'en' : 'es');
        applyLanguage();
    };

    // Animación de entrada: cada .reveal aparece al entrar en pantalla.
    // Los hermanos de una misma rejilla entran escalonados.
    function initReveal() {
        var items = document.querySelectorAll('.reveal');
        var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce || !('IntersectionObserver' in window)) {
            for (var k = 0; k < items.length; k++) items[k].classList.add('is-visible');
            return;
        }
        for (var i = 0; i < items.length; i++) {
            var el = items[i];
            var siblings = el.parentElement.querySelectorAll(':scope > .reveal');
            var index = Array.prototype.indexOf.call(siblings, el);
            if (index > 0) el.style.setProperty('--reveal-delay', (index * 120) + 'ms');
        }
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var target = entry.target;
                target.classList.add('is-visible');
                observer.unobserve(target);
                // Al terminar, se quita la clase para que vuelvan las transiciones propias (hover de tarjetas)
                var delay = parseInt(target.style.getPropertyValue('--reveal-delay'), 10) || 0;
                setTimeout(function () {
                    target.classList.remove('reveal', 'reveal--scale', 'is-visible');
                    target.style.removeProperty('--reveal-delay');
                }, delay + 1100);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        for (var j = 0; j < items.length; j++) observer.observe(items[j]);
    }

    document.addEventListener('DOMContentLoaded', function () {
        applyThemeState();
        applyLanguage();
        initReveal();
    });
})();
