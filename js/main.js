/* =========================================================
   main.js — Funciones comunes de la plantilla
   SumaqCodeStudio · HTML, CSS y JavaScript puro
   Lee todo desde config/site-config.js (window.siteConfig)
   ========================================================= */
(function () {
    'use strict';

    document.documentElement.classList.add('js');

    var cfg = window.siteConfig || {};

    /* ---------- Utilidades públicas (las usa catalog.js) ---------- */
    var SC = window.SC = {
        cfg: cfg,
        get: function (path) {
            return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, cfg);
        },
        waUrl: function (text) {
            return 'https://wa.me/' + (cfg.whatsapp || '') + (text ? '?text=' + encodeURIComponent(text) : '');
        },
        money: function (v) {
            var n = Number(v);
            if (isNaN(n)) return v;
            var parts = n.toFixed(2).split('.');
            parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            return (cfg.currency || 'S/') + ' ' + parts.join('.');
        },
        esc: function (s) {
            return String(s == null ? '' : s)
                .replace(/&/g, '&amp;').replace(/</g, '&lt;')
                .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
        },
        reduceMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
    };

    /* ---------- Textos desde la configuración ---------- */
    document.querySelectorAll('[data-config]').forEach(function (el) {
        var v = SC.get(el.getAttribute('data-config'));
        if (v != null && v !== '') el.textContent = v;
    });
    document.querySelectorAll('[data-config-html]').forEach(function (el) {
        var v = SC.get(el.getAttribute('data-config-html'));
        if (v != null && v !== '') el.innerHTML = v;
    });

    /* ---------- Enlaces de contacto ---------- */
    document.querySelectorAll('[data-wa]').forEach(function (a) {
        var key = a.getAttribute('data-wa');
        var msg = (cfg.messages && cfg.messages[key]) || key || '';
        a.href = SC.waUrl(msg);
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
    });
    document.querySelectorAll('[data-tel]').forEach(function (a) {
        a.href = 'tel:+' + cfg.phone;
    });
    document.querySelectorAll('[data-mail]').forEach(function (a) {
        if (!cfg.email) { a.closest('[data-hide-empty]') ? a.closest('[data-hide-empty]').remove() : a.remove(); return; }
        a.href = 'mailto:' + cfg.email;
    });
    document.querySelectorAll('[data-map-link]').forEach(function (a) {
        a.href = cfg.mapLink || ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(cfg.address + ', ' + cfg.city));
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
    });
    document.querySelectorAll('iframe[data-map-embed]').forEach(function (f) {
        f.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(cfg.address + ', ' + cfg.city) + '&z=16&output=embed';
    });

    /* ---------- Horarios ---------- */
    document.querySelectorAll('[data-schedule]').forEach(function (list) {
        list.innerHTML = (cfg.schedule || []).map(function (r) {
            return '<li><span>' + SC.esc(r[0]) + '</span><strong>' + SC.esc(r[1]) + '</strong></li>';
        }).join('');
    });

    /* ---------- Abierto / Cerrado ---------- */
    function openState() {
        var oh = cfg.openingHours;
        if (!oh || !oh.days) return null;
        var now;
        try {
            var parts = new Intl.DateTimeFormat('en-US', {
                timeZone: oh.timezone || 'America/Lima', weekday: 'short',
                hour: '2-digit', minute: '2-digit', hour12: false
            }).formatToParts(new Date());
            var map = {};
            parts.forEach(function (p) { map[p.type] = p.value; });
            var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
            now = { day: days[map.weekday], min: (parseInt(map.hour, 10) % 24) * 60 + parseInt(map.minute, 10) };
        } catch (e) {
            var d = new Date();
            now = { day: d.getDay(), min: d.getHours() * 60 + d.getMinutes() };
        }
        var today = oh.days[now.day];
        if (!today) return { open: false };
        var toMin = function (t) { var x = t.split(':'); return +x[0] * 60 + +x[1]; };
        var o = toMin(today[0]), c = toMin(today[1]);
        return { open: now.min >= o && now.min < c, closes: today[1], opens: today[0] };
    }
    var st = openState();
    document.querySelectorAll('[data-open-status]').forEach(function (el) {
        if (!st) { el.remove(); return; }
        el.classList.add(st.open ? 'is-open' : 'is-closed');
        el.textContent = st.open ? 'Abierto ahora · cierra ' + st.closes : 'Cerrado ahora';
    });

    /* ---------- Redes sociales ---------- */
    var ICONS = {
        facebook: '<path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v7h4v-7H16l.5-4h-3V8.9c0-.6.3-.9 1-.9z"/>',
        instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3"/>',
        tiktok: '<path d="M16.5 3c.4 2.3 1.9 3.8 4.2 4v3.4c-1.6 0-3-.5-4.2-1.3v6.4a5.7 5.7 0 1 1-5.7-5.7c.3 0 .6 0 .9.1v3.5a2.3 2.3 0 1 0 1.4 2.1V3h3.4z"/>'
    };
    document.querySelectorAll('[data-social]').forEach(function (box) {
        var s = cfg.social || {};
        box.innerHTML = Object.keys(ICONS).filter(function (k) { return s[k]; }).map(function (k) {
            return '<a href="' + SC.esc(s[k]) + '" target="_blank" rel="noopener noreferrer" aria-label="' + k + '">' +
                '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">' + ICONS[k] + '</svg></a>';
        }).join('');
    });

    /* ---------- Menú móvil ---------- */
    var toggle = document.querySelector('.menu-toggle');
    var nav = document.getElementById('site-nav');
    var overlay = document.querySelector('.nav-overlay');
    function setMenu(open) {
        if (!toggle || !nav) return;
        document.body.classList.toggle('nav-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    }
    if (toggle && nav) {
        toggle.addEventListener('click', function () { setMenu(!document.body.classList.contains('nav-open')); });
        nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
        if (overlay) overlay.addEventListener('click', function () { setMenu(false); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
        window.addEventListener('resize', function () { if (window.innerWidth > 900) setMenu(false); });
    }

    /* ---------- Header al hacer scroll ---------- */
    var header = document.querySelector('.site-header');
    var ticking = false;
    function onScroll() {
        if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
        ticking = false;
    }
    window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();

    /* ---------- Animación al aparecer ---------- */
    SC.observeReveal = function (root) {
        var els = (root || document).querySelectorAll('.reveal:not(.is-visible)');
        if (SC.reduceMotion || !('IntersectionObserver' in window)) {
            els.forEach(function (el) { el.classList.add('is-visible'); });
            return;
        }
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        els.forEach(function (el) { io.observe(el); });
    };

    /* ---------- Formularios que envían a WhatsApp ---------- */
    document.querySelectorAll('form[data-wa-form]').forEach(function (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (!form.checkValidity()) { form.reportValidity(); return; }
            var lines = [form.getAttribute('data-intro') || 'Hola, les escribo desde la web.'];
            form.querySelectorAll('[data-label]').forEach(function (f) {
                if ((f.type === 'radio' || f.type === 'checkbox') && !f.checked) return;
                var v = (f.value || '').trim();
                if (v && f.type === 'date') {
                    var dp = v.split('-');
                    var dd = new Date(+dp[0], +dp[1] - 1, +dp[2]);
                    var wd = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'][dd.getDay()];
                    v = wd + ' ' + dp[2] + '/' + dp[1] + '/' + dp[0];
                }
                if (v) lines.push('• ' + f.getAttribute('data-label') + ': ' + v);
            });
            window.open(SC.waUrl(lines.join('\n')), '_blank', 'noopener');
            var ok = form.querySelector('.form-status');
            if (ok) ok.textContent = 'Abrimos WhatsApp con tu mensaje listo. Solo presiona enviar.';
        });
    });

    /* ---------- Año del footer ---------- */
    document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

    /* Después de que catalog.js dibuje su contenido */
    document.addEventListener('DOMContentLoaded', function () { SC.observeReveal(); });
})();
