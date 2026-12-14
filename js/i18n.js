document.addEventListener('DOMContentLoaded', () => {
    const langSelect = document.getElementById('lang-select');
    const mobileLangSelect = document.getElementById('mobile-lang-select');
    
    // SVG Flag Icons dictionary (100% official vector standards)
    const FLAG_SVGS = {
        'es': `<svg viewBox="0 0 750 500" class="w-5 h-3.5 rounded-sm inline-block shadow-sm align-middle"><rect width="750" height="500" fill="#c60b1e"/><rect y="125" width="750" height="250" fill="#ffc400"/></svg>`,
        'ca': `<svg viewBox="0 0 900 600" class="w-5 h-3.5 rounded-sm inline-block shadow-sm align-middle"><rect width="900" height="600" fill="#FFC400"/><rect y="66.67" width="900" height="66.67" fill="#C8102E"/><rect y="200" width="900" height="66.67" fill="#C8102E"/><rect y="333.33" width="900" height="66.67" fill="#C8102E"/><rect y="466.67" width="900" height="66.67" fill="#C8102E"/></svg>`,
        'en': `<svg viewBox="0 0 60 30" class="w-5 h-3.5 rounded-sm inline-block shadow-sm align-middle"><clipPath id="s"><path d="M0,0 v30 h60 v-30 z"/></clipPath><clipPath id="t"><path d="M30,15 h30 v15 z M30,15 h-30 v-15 z M30,15 h-30 v15 z M30,15 h30 v-15 z"/></clipPath><g clip-path="url(#s)"><path d="M0,0 v30 h60 v-30 z" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#t)" stroke="#C8102E" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></g></svg>`,
        'it': `<svg viewBox="0 0 1500 1000" class="w-5 h-3.5 rounded-sm inline-block shadow-sm align-middle"><rect width="500" height="1000" fill="#009246"/><rect x="500" width="500" height="1000" fill="#ffffff"/><rect x="1000" width="500" height="1000" fill="#ce2b37"/></svg>`,
        'de': `<svg viewBox="0 0 5 3" class="w-5 h-3.5 rounded-sm inline-block shadow-sm align-middle"><rect width="5" height="3" fill="#000"/><rect y="1" width="5" height="2" fill="#D00"/><rect y="2" width="5" height="1" fill="#FFCE00"/></svg>`,
        'ru': `<svg viewBox="0 0 9 6" class="w-5 h-3.5 rounded-sm inline-block shadow-sm align-middle"><rect width="9" height="6" fill="#fff"/><rect y="2" width="9" height="4" fill="#0039a6"/><rect y="4" width="9" height="2" fill="#d52b1e"/></svg>`,
        'ja': `<svg viewBox="0 0 900 600" class="w-5 h-3.5 rounded-sm inline-block shadow-sm align-middle"><rect width="900" height="600" fill="#fff"/><circle cx="450" cy="300" r="180" fill="#bc002d"/></svg>`,
        'uk': `<svg viewBox="0 0 3 2" class="w-5 h-3.5 rounded-sm inline-block shadow-sm align-middle"><rect width="3" height="2" fill="#0057b7"/><rect y="1" width="3" height="1" fill="#ffd700"/></svg>`,
        'zh-CN': `<svg viewBox="0 0 900 600" class="w-5 h-3.5 rounded-sm inline-block shadow-sm align-middle"><rect width="900" height="600" fill="#ee1c25"/><circle cx="150" cy="150" r="45" fill="#ffde00"/></svg>`,
        'ar': `<svg viewBox="0 0 3 2" class="w-5 h-3.5 rounded-sm inline-block shadow-sm align-middle"><rect width="3" height="2" fill="#006c35"/></svg>`
    };

    const LANG_LABELS = {
        'es': { short: 'ES', full: 'ESPAÑOL' },
        'ca': { short: 'CA', full: 'CATALÀ' },
        'en': { short: 'EN', full: 'ENGLISH' },
        'it': { short: 'IT', full: 'ITALIANO' },
        'de': { short: 'DE', full: 'DEUTSCH' },
        'ru': { short: 'RU', full: 'РУССКИЙ' },
        'ja': { short: 'JA', full: '日本語' },
        'uk': { short: 'UK', full: 'УКРАЇНСЬКА' },
        'zh-CN': { short: 'ZH', full: '中文' },
        'ar': { short: 'AR', full: 'العربية' }
    };

    // Check if translations object exists
    if (typeof translations === 'undefined') {
        console.error("translations.js is missing or failed to load");
        return;
    }

    // Default language: respect static <html lang> on /ca/ and /en/, fallback to Spanish ('es')
    const defaultLang = 'es';
    const htmlLang = (document.documentElement.lang || '').trim();
    const pageDefaultLang = LANG_LABELS[htmlLang] ? htmlLang : defaultLang;
    let storedLang = null;
    try { storedLang = localStorage.getItem('site_lang'); } catch (e) {}
    let currentLang = (storedLang && LANG_LABELS[storedLang]) ? storedLang : pageDefaultLang;

    // Ensure default on load is stored if none explicitly chosen
    if (!storedLang) {
        currentLang = pageDefaultLang;
        try { localStorage.setItem('site_lang', pageDefaultLang); } catch (e) {}
    }

    // Initialize underlying select tags if present
    if (langSelect) langSelect.value = currentLang;
    if (mobileLangSelect) mobileLangSelect.value = currentLang;

    // Build custom styled dropdowns to render SVG flags INSIDE the dropdown list
    setupCustomDropdown(langSelect, false);
    setupCustomDropdown(mobileLangSelect, true);

    // Apply translations on load: if static HTML already matches currentLang, sync UI immediately and defer diff check to idle
    if (currentLang === pageDefaultLang) {
        document.documentElement.lang = currentLang;
        document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
        document.querySelectorAll('.lang-custom-dropdown').forEach(wrapper => {
            if (wrapper.syncState) wrapper.syncState(currentLang);
        });
        const runIdle = () => applyTranslations(currentLang);
        if ('requestIdleCallback' in window) requestIdleCallback(runIdle, { timeout: 2000 });
        else setTimeout(runIdle, 600);
    } else {
        applyTranslations(currentLang);
    }

    function setupCustomDropdown(selectEl, isMobile) {
        if (!selectEl) return;

        // Create container for custom dropdown
        const wrapper = document.createElement('div');
        wrapper.className = 'relative inline-block text-left lang-custom-dropdown';
        selectEl.parentNode.insertBefore(wrapper, selectEl);

        // Hide original select element visually while keeping it in DOM for sync
        selectEl.style.display = 'none';
        wrapper.appendChild(selectEl);

        // Trigger Button
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-haspopup', 'listbox');
        button.setAttribute('aria-expanded', 'false');
        button.className = 'bg-black/90 border border-white/20 text-white text-xs font-mono px-3 py-1.5 uppercase cursor-pointer outline-none hover:border-signal-red inline-flex items-center gap-2 transition-all rounded-sm shadow-md';
        button.innerHTML = `
            <span class="btn-flag inline-flex items-center"></span>
            <span class="btn-text font-bold"></span>
            <svg class="w-3 h-3 text-white/60 ml-0.5 transition-transform duration-200 chevron-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
        `;
        wrapper.appendChild(button);

        // Dropdown Options Menu
        const menu = document.createElement('div');
        menu.className = 'hidden absolute right-0 mt-1.5 w-60 sm:w-64 min-w-[240px] bg-black/95 border border-white/20 shadow-2xl backdrop-blur-md rounded-sm py-1.5 z-50 transition-all';
        wrapper.appendChild(menu);

        // Populate Menu items with real SVG flags
        Object.keys(LANG_LABELS).forEach(code => {
            const item = document.createElement('button');
            item.type = 'button';
            item.className = 'w-full text-left px-3.5 py-2.5 text-xs font-mono uppercase text-white/80 hover:text-white hover:bg-white/15 flex items-center justify-between whitespace-nowrap transition-colors border-b border-white/5 last:border-0 cursor-pointer';
            item.setAttribute('data-value', code);
            
            const info = LANG_LABELS[code];

            item.innerHTML = `
                <span class="flex items-center gap-2.5 whitespace-nowrap shrink-0">
                    <span class="inline-flex items-center shrink-0">${FLAG_SVGS[code]}</span>
                    <span class="font-bold text-white tracking-widest shrink-0 w-5 text-left">${info.short}</span>
                    <span class="text-white/30 font-light shrink-0">|</span>
                    <span class="font-medium text-white/90 shrink-0">${info.full}</span>
                </span>
                <span class="check-icon text-signal-red opacity-0 font-bold ml-3 shrink-0">✓</span>
            `;

            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const selectedLang = code;
                selectEl.value = selectedLang;
                ensureTranslations([selectedLang], () => applyTranslations(selectedLang));
                if (langSelect && langSelect !== selectEl) langSelect.value = selectedLang;
                if (mobileLangSelect && mobileLangSelect !== selectEl) mobileLangSelect.value = selectedLang;
                // Notificar a los componentes dinámicos de cada página (blog/post)
                [selectEl, langSelect, mobileLangSelect].forEach(sel => {
                    if (sel) sel.dispatchEvent(new Event('change', { bubbles: true }));
                });
                closeAllMenus();
            });

            menu.appendChild(item);
        });

        // Toggle menu on click
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = !menu.classList.contains('hidden');
            closeAllMenus();
            if (!isOpen) {
                menu.classList.remove('hidden');
                button.setAttribute('aria-expanded', 'true');
                button.querySelector('.chevron-icon').style.transform = 'rotate(180deg)';
            }
        });

        // Store sync function on wrapper element
        wrapper.syncState = (lang) => {
            const info = LANG_LABELS[lang] || LANG_LABELS['es'];
            button.querySelector('.btn-flag').innerHTML = FLAG_SVGS[lang] || FLAG_SVGS['es'];
            button.querySelector('.btn-text').textContent = info.short;
            const ariaLang = (translations[lang] && translations[lang].t_aria_lang) || 'Seleccionar idioma';
            button.setAttribute('aria-label', info.short + ' — ' + ariaLang + ': ' + info.full);

            menu.querySelectorAll('button[data-value]').forEach(btn => {
                const isSelected = btn.getAttribute('data-value') === lang;
                const check = btn.querySelector('.check-icon');
                if (isSelected) {
                    btn.classList.add('bg-white/15', 'text-white', 'border-l-2', 'border-l-signal-red');
                    if (check) check.classList.remove('opacity-0');
                } else {
                    btn.classList.remove('bg-white/15', 'text-white', 'border-l-2', 'border-l-signal-red');
                    if (check) check.classList.add('opacity-0');
                }
            });
        };
    }

    function closeAllMenus() {
        document.querySelectorAll('.lang-custom-dropdown').forEach(wrapper => {
            const menu = wrapper.querySelector('div:not(.btn)');
            const chevron = wrapper.querySelector('.chevron-icon');
            const btn = wrapper.querySelector('button');
            if (menu) menu.classList.add('hidden');
            if (chevron) chevron.style.transform = 'rotate(0deg)';
            if (btn) btn.setAttribute('aria-expanded', 'false');
        });
    }

    document.addEventListener('click', closeAllMenus);

    // Carga bajo demanda el diccionario de un idioma si no está en memoria.
    // 'es' siempre está cargado (respaldo), así que solo se pide el idioma nuevo.
    function ensureTranslations(langs, cb) {
        const pending = langs.filter(l => !translations[l]);
        if (!pending.length) { cb(); return; }
        let remaining = pending.length;
        pending.forEach(l => {
            const s = document.createElement('script');
            s.src = '/js/translations/' + l + '.js';
            s.onload = s.onerror = () => { if (--remaining === 0) cb(); };
            document.head.appendChild(s);
        });
    }

    function applyTranslations(lang) {
        try { localStorage.setItem('site_lang', lang); } catch (e) {}
        document.documentElement.lang = lang; // update html lang attribute
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; // RTL para árabe

        ensureScriptStyles();

        // Update all custom dropdown buttons & items
        document.querySelectorAll('.lang-custom-dropdown').forEach(wrapper => {
            if (wrapper.syncState) wrapper.syncState(lang);
        });

        const pick = (key) => {
            if (translations[lang] && translations[lang][key]) return translations[lang][key];
            if (translations[defaultLang] && translations[defaultLang][key]) return translations[defaultLang][key];
            return null;
        };

        // Lectura en bloque y escritura después: evita 289 reflows intercalados
        const nodes = document.querySelectorAll('[data-i18n]');
        const writes = [];
        for (let i = 0; i < nodes.length; i++) {
            const el = nodes[i];
            const val = pick(el.getAttribute('data-i18n'));
            if (val === null) continue;
            if (el.__i18nVal === val) continue; // ya aplicado en este idioma
            if (val.indexOf('<') === -1 && val.indexOf('&') === -1 && el.textContent.trim() === val.trim()) {
                el.__i18nVal = val;
                continue; // HTML estático ya coincide: evitar reflow innecesario
            }
            el.__i18nVal = val;
            writes.push([el, val]);
        }
        for (let i = 0; i < writes.length; i++) {
            const el = writes[i][0], val = writes[i][1];
            if (val.indexOf('<') !== -1 || val.indexOf('&') !== -1) {
                el.innerHTML = val;
            } else {
                el.textContent = val;
            }
        }

        // Placeholders de formulario
        document.querySelectorAll('[data-i18n-ph]').forEach(el => {
            const val = pick(el.getAttribute('data-i18n-ph'));
            if (val !== null) el.placeholder = val;
        });

        // Textos alternativos (alt) por idioma
        document.querySelectorAll('[data-i18n-alt]').forEach(el => {
            const val = pick(el.getAttribute('data-i18n-alt'));
            if (val !== null) el.setAttribute('alt', val);
        });

        // aria-labels accesibles
        document.querySelectorAll('[data-i18n-aria]').forEach(el => {
            const val = pick(el.getAttribute('data-i18n-aria'));
            if (val !== null) el.setAttribute('aria-label', val);
        });

        // Tooltips (title) por idioma
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const val = pick(el.getAttribute('data-i18n-title'));
            if (val !== null) el.setAttribute('title', val);
        });

        // Meta description por idioma (SEO)
        document.querySelectorAll('meta[data-i18n-desc]').forEach(el => {
            const val = pick(el.getAttribute('data-i18n-desc'));
            if (val !== null) el.setAttribute('content', val);
        });

        // Meta content genérico (og:title, og:description, twitter:*)
        document.querySelectorAll('meta[data-i18n-content]').forEach(el => {
            const val = pick(el.getAttribute('data-i18n-content'));
            if (val !== null) el.setAttribute('content', val);
        });

        // og:locale dinámico
        const OG_LOCALES = {
            'es': 'es_ES', 'ca': 'ca_ES', 'en': 'en_US', 'it': 'it_IT', 'de': 'de_DE',
            'ru': 'ru_RU', 'ja': 'ja_JP', 'uk': 'uk_UA', 'zh-CN': 'zh_CN', 'ar': 'ar_AR'
        };
        document.querySelectorAll('meta[data-i18n-og-locale]').forEach(el => {
            el.setAttribute('content', OG_LOCALES[lang] || OG_LOCALES[defaultLang]);
        });

        // Trigger custom event for dynamic components (modals, video cards)
        window.dispatchEvent(new CustomEvent('site_lang_changed', { detail: { lang } }));
    }

    // Expuesto para que las páginas con contenido inyectado (blog/post) puedan
    // re-aplicar las traducciones sobre HTML añadido después de la carga inicial.
    window.applySiteTranslations = (lang) => {
        const l = lang || localStorage.getItem('site_lang') || defaultLang;
        ensureTranslations([l], () => applyTranslations(l));
    };

    function ensureScriptStyles() {
        if (document.getElementById('i18n-dir-css')) return;
        const s = document.createElement('style');
        s.id = 'i18n-dir-css';
        s.textContent = `
            /* Árabe: mismo layout que el resto de idiomas (sin espejar). El texto árabe
               se sigue mostrando correctamente por el algoritmo bidi, pero la estructura
               (grid/flex, logo, hero) permanece alineada a la izquierda como en LTR. */
            html[dir="rtl"] { direction: ltr; text-align: left; }
            html[dir="rtl"] .lang-custom-dropdown { text-align: left; }
            html[lang|="ar"] :is(body, .font-sans, .font-headline, .font-mono, .glass-panel, input, textarea, select, button, a) {
                font-family: "Noto Naskh Arabic", "Noto Sans Arabic", "Segoe UI", system-ui, sans-serif;
            }
            html[lang|="zh-CN"] :is(body, .font-sans, .font-headline, .font-mono, input, textarea, select, button, a) {
                font-family: "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif;
            }
            html[lang|="ja"] :is(body, .font-sans, .font-headline, .font-mono, input, textarea, select, button, a) {
                font-family: "Noto Sans JP", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", system-ui, sans-serif;
            }
        `;
        document.head.appendChild(s);
    }
});

// ═══ MATRIX RAIN STREAM + FONDO GOVERNABLE (compensación visual de vacíos) ═══
(function () {
    if (window.__matrixRainInit) return;
    window.__matrixRainInit = true;

    var css = [
        '.matrix-rain{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}',
        '.matrix-rain canvas{display:block;width:100%;height:100%}',
        '.perfil-photo-bg{position:absolute;inset:0;z-index:0;pointer-events:none;background-size:cover;background-position:center top;opacity:.14}',
        '.perfil-photo-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(to right,rgba(0,0,0,.92) 0%,rgba(0,0,0,.35) 42%,rgba(0,0,0,0) 100%),linear-gradient(to bottom,rgba(0,0,0,.85) 0%,rgba(0,0,0,0) 30%,rgba(0,0,0,.9) 100%);}'
    ].join('\n');
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    var glyphs = '0 1 アイ ウエオ カキクケコ サシスセソ タチツテト ナニヌネノ ハヒフヘホ マミムメモ ラリルレロ ワ ABC XYZ @ > : /';
    var CELL = 16;

    function start(canvas) {
        var ctx = canvas.getContext('2d', { alpha: false });
        if (!ctx) return;
        var W = 0, H = 0, cols = 0, drops = [], speeds = [];

        function resize() {
            var parent = canvas.parentElement;
            if (!parent) return;
            var w = Math.max(240, parent.clientWidth);
            var h = Math.max(180, parent.clientHeight);
            if (Math.abs(w - W) <= 1 && Math.abs(h - H) <= 1 && W > 0) return;
            W = canvas.width = w;
            H = canvas.height = h;
            cols = Math.max(1, Math.floor(W / CELL));
            drops = [];
            speeds = [];
            for (var i = 0; i < cols; i++) {
                drops.push(Math.random() * -(H / CELL));
                speeds.push(0.55 + Math.random() * 0.65);
            }
            ctx.fillStyle = '#020302';
            ctx.fillRect(0, 0, W, H);
            ctx.font = '700 ' + (CELL - 2) + 'px Menlo, "JetBrains Mono", monospace';
            ctx.textBaseline = 'top';
        }

        resize();
        if (window.addEventListener) {
            window.addEventListener('resize', resize, { passive: true });
            window.addEventListener('orientationchange', resize, { passive: true });
        }
        if ('ResizeObserver' in window && canvas.parentElement) {
            new ResizeObserver(resize).observe(canvas.parentElement);
        }

        var raf = null;
        var vis = false;
        var last = 0;

        function tick(ms) {
            if (!vis || document.hidden) { raf = null; return; }
            raf = requestAnimationFrame(tick);
            if (ms - last < 40) return; // ~25 fps estable sincronizado a vsync, cero shadowBlur
            last = ms;
            ctx.fillStyle = 'rgba(2, 3, 2, 0.14)';
            ctx.fillRect(0, 0, W, H);
            for (var i = 0; i < cols; i++) {
                var ch = glyphs.charAt(Math.floor(Math.random() * glyphs.length));
                var x = i * CELL;
                var y = Math.floor(drops[i]) * CELL;
                if (y >= 0 && y < H) {
                    ctx.fillStyle = (i % 7 === 0 && Math.random() > 0.65) ? '#d8ffe2' : 'rgba(0, 255, 65, 0.85)';
                    ctx.fillText(ch, x, y);
                }
                drops[i] += speeds[i];
                if (drops[i] * CELL > H && Math.random() > 0.96) drops[i] = Math.random() * -8;
            }
        }

        function setVisible(on) {
            vis = on && !document.hidden;
            if (vis && !raf) { last = 0; raf = requestAnimationFrame(tick); }
            else if (!vis && raf) { cancelAnimationFrame(raf); raf = null; }
        }

        document.addEventListener('visibilitychange', function () { setVisible(vis); });

        if ('IntersectionObserver' in window) {
            var observer = new IntersectionObserver(function (entries) {
                setVisible(entries[0].isIntersecting);
            }, { rootMargin: '80px' });
            observer.observe(canvas);
        } else {
            setVisible(true);
        }
    }

    function boot() {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        document.querySelectorAll('.matrix-rain canvas').forEach(start);
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
