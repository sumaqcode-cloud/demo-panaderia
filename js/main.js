/**
 * Main JS - 15 Panadería Template
 */

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    loadConfig();
    initMobileMenu();
    updateFooterYear();
    initWhatsAppLinks();
    initOpenStatus();
    initScrollSpy();
    initReveal();
    initBackToTop();
    initHeaderState();
    renderSocialLinks();
    initFloatingVisibility();
}

function loadConfig() {
    const config = window.siteConfig;
    if (!config) return;

    document.querySelectorAll('[data-config]').forEach(el => {
        const key = el.getAttribute('data-config');
        if (config[key]) el.textContent = config[key];
    });

    document.querySelectorAll('[data-phone-link]').forEach(el => {
        el.href = `tel:${config.phone}`;
    });

    document.querySelectorAll('[data-email-link]').forEach(el => {
        if (config.email) el.href = `mailto:${config.email}`;
    });

    // Enlaces de WhatsApp con mensaje precargado (también funcionan sin JS si el navegador los conserva).
    document.querySelectorAll('[data-whatsapp]').forEach(el => {
        const type = el.getAttribute('data-whatsapp');
        const message = (config.messages && config.messages[type]) || (config.messages && config.messages.general);
        if (message) {
            el.href = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
        }
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
    });

    const scheduleList = document.getElementById('schedule-list');
    if (scheduleList && config.schedule) {
        scheduleList.innerHTML = config.schedule.map(item => `
            <li><span>${item[0]}</span><span>${item[1]}</span></li>
        `).join('');
    }

    document.querySelectorAll('[data-map-link]').forEach(el => {
        if (config.mapLink) el.href = config.mapLink;
    });

    // Solo se incrusta Google Maps cuando la página se sirve por HTTP/HTTPS.
    // En local (file://, visores o previews) se conserva el mapa ilustrado.
    const mapWrap = document.getElementById('map-wrap');
    const canEmbedMap = /^https?:$/.test(window.location.protocol);
    if (mapWrap && config.mapEmbedUrl && canEmbedMap) {
        mapWrap.innerHTML = `<iframe src="${config.mapEmbedUrl}"
            title="Ubicación de ${config.businessName}"
            allowfullscreen
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"></iframe>`;
    }
}

function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');
    const links = document.querySelectorAll('.main-nav a');

    if (!toggle || !nav) return;

    const setOpen = (open) => {
        nav.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
        document.body.classList.toggle('menu-open', open);
    };

    toggle.addEventListener('click', () => {
        setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    links.forEach(link => {
        link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('active')) {
            setOpen(false);
            toggle.focus();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 960) setOpen(false);
    });
}

function updateFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function initWhatsAppLinks() {
    const config = window.siteConfig;
    if (!config) return;

    document.querySelectorAll('[data-whatsapp]:not(.btn-buy-ws)').forEach(el => {
        const type = el.getAttribute('data-whatsapp');
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const message = (config.messages && config.messages[type]) || config.messages.general;
            const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank', 'noopener');
        });
    });
}

/* -------------------------------------------------------------------------
   Estado abierto / cerrado según config.openingHours
   ------------------------------------------------------------------------- */
function initOpenStatus() {
    const badge = document.getElementById('open-status');
    const config = window.siteConfig;
    if (!badge || !config || !Array.isArray(config.openingHours)) return;

    const DAY_NAMES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

    const toMinutes = (value) => {
        const [hours, minutes] = value.split(':').map(Number);
        return hours * 60 + minutes;
    };

    const formatTime = (value) => {
        const [hours, minutes] = value.split(':').map(Number);
        const suffix = hours < 12 ? 'a.m.' : 'p.m.';
        const hour12 = hours % 12 === 0 ? 12 : hours % 12;
        return `${hour12}:${String(minutes).padStart(2, '0')} ${suffix}`;
    };

    const findNextOpening = (now) => {
        const nowMinutes = now.getHours() * 60 + now.getMinutes();

        for (let offset = 0; offset < 8; offset += 1) {
            const day = (now.getDay() + offset) % 7;
            const rules = config.openingHours.filter(rule => rule.days.includes(day));

            const next = rules
                .map(rule => ({ rule, start: toMinutes(rule.open) }))
                .filter(item => offset > 0 || item.start > nowMinutes)
                .sort((a, b) => a.start - b.start)[0];

            if (next) {
                const dayLabel = offset === 0 ? 'hoy' : offset === 1 ? 'mañana' : `el ${DAY_NAMES[day]}`;
                return { dayLabel, time: formatTime(next.rule.open) };
            }
        }

        return null;
    };

    const update = () => {
        const now = new Date();
        const minutes = now.getHours() * 60 + now.getMinutes();
        const today = config.openingHours.filter(rule => rule.days.includes(now.getDay()));
        const current = today.find(rule => minutes >= toMinutes(rule.open) && minutes < toMinutes(rule.close));

        badge.hidden = false;
        badge.classList.toggle('is-open', Boolean(current));
        badge.classList.toggle('is-closed', !current);

        if (current) {
            badge.textContent = 'Abierto ahora';
            badge.title = `Cerramos a las ${formatTime(current.close)}`;
        } else {
            const next = findNextOpening(now);
            badge.textContent = next ? `Cerrado · abre ${next.time}` : 'Cerrado ahora';
            badge.title = next ? `Abrimos ${next.dayLabel} a las ${next.time}` : 'Consulta nuestros horarios';
        }
    };

    update();
    setInterval(update, 60000);
}

/* -------------------------------------------------------------------------
   Sombra del header al hacer scroll
   ------------------------------------------------------------------------- */
function initHeaderState() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const toggle = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    toggle();
    window.addEventListener('scroll', toggle, { passive: true });
}

/* -------------------------------------------------------------------------
   Redes sociales del pie de página (desde config.social)
   ------------------------------------------------------------------------- */
const SOCIAL_META = {
    facebook: { icon: 'icon-facebook', label: 'Facebook' },
    instagram: { icon: 'icon-instagram', label: 'Instagram' },
    tiktok: { icon: 'icon-tiktok', label: 'TikTok' }
};

function renderSocialLinks() {
    const container = document.getElementById('footer-social');
    const config = window.siteConfig;
    if (!container || !config || !config.social) return;

    const html = Object.entries(config.social)
        .filter(([key, url]) => url && SOCIAL_META[key])
        .map(([key, url]) => {
            const meta = SOCIAL_META[key];
            return `<a href="${url}" target="_blank" rel="noopener noreferrer"
                aria-label="${meta.label} de ${config.businessName}" title="${meta.label}">
                <svg aria-hidden="true" focusable="false"><use href="#${meta.icon}"></use></svg>
            </a>`;
        })
        .join('');

    container.innerHTML = html;
    container.hidden = html.length === 0;
}

/* -------------------------------------------------------------------------
   Resaltado del enlace activo según la sección visible
   ------------------------------------------------------------------------- */
function initScrollSpy() {
    const links = [...document.querySelectorAll('.main-nav a[href^="#"]')]
        .filter(link => link.getAttribute('href').length > 1);

    if (!links.length) return;

    const entries = links
        .map(link => ({ link, section: document.getElementById(link.getAttribute('href').slice(1)) }))
        .filter(entry => entry.section);

    if (!entries.length) return;

    const header = document.querySelector('.site-header');

    const setActive = (activeLink) => {
        links.forEach(link => {
            const isActive = link === activeLink;
            link.classList.toggle('active', isActive);
            if (isActive) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
    };

    const update = () => {
        const offset = window.scrollY + (header ? header.offsetHeight : 0) + 48;
        let current = entries[0];

        entries.forEach(entry => {
            const top = entry.section.getBoundingClientRect().top + window.scrollY;
            if (top <= offset) current = entry;
        });

        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        if (atBottom) current = entries[entries.length - 1];

        setActive(current.link);
    };

    let ticking = false;
    const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            update();
            ticking = false;
        });
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
}

/* -------------------------------------------------------------------------
   Aparición suave al hacer scroll
   ------------------------------------------------------------------------- */
function initReveal() {
    if (!('IntersectionObserver' in window)) {
        document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    window.__revealObserver = observer;

    document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach(el => observer.observe(el));
}

// Las tarjetas del catálogo se renderizan después: hay que observarlas de nuevo.
window.refreshReveal = function () {
    const pending = document.querySelectorAll('[data-reveal]:not(.is-visible)');

    if (!('IntersectionObserver' in window) || !window.__revealObserver) {
        pending.forEach(el => el.classList.add('is-visible'));
        return;
    }

    pending.forEach(el => window.__revealObserver.observe(el));
};

/* -------------------------------------------------------------------------
   Botón "volver arriba"
   ------------------------------------------------------------------------- */
function initBackToTop() {
    const button = document.getElementById('back-to-top');
    if (!button) return;

    const toggle = () => {
        button.hidden = window.scrollY < 600;
    };

    toggle();
    window.addEventListener('scroll', toggle, { passive: true });

    button.addEventListener('click', () => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
}

/* -------------------------------------------------------------------------
   Oculta las acciones flotantes al llegar al pie para no tapar el copyright
   ------------------------------------------------------------------------- */
function initFloatingVisibility() {
    const actions = document.querySelector('.floating-actions');
    const footer = document.querySelector('.site-footer');
    if (!actions || !footer || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
        const hidden = entry.isIntersecting;
        actions.classList.toggle('is-hidden', hidden);
        actions.inert = hidden;
    }, { threshold: 0.15 });

    observer.observe(footer);
}
