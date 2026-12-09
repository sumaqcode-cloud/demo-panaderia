/**
 * Catalog JS - 15 Panadería Template
 */

document.addEventListener('DOMContentLoaded', () => {
    if (!config) return;

    renderCategories();
    renderProducts('all');
    initFilters();
    renderPromotions();
    renderTestimonials();
});

const config = window.siteConfig;

const FALLBACK_IMAGE = 'assets/images/placeholder.svg';
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function imageTag(src, alt, extraClass = '') {
    return `<img src="${src}" alt="${alt}" loading="lazy" decoding="async"
        class="${extraClass}"
        onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}'">`;
}

function renderCategories() {
    const container = document.getElementById('categories-list');
    if (!container || !config.categories) return;

    container.innerHTML = config.categories.map(cat => `
        <button type="button" class="category-card" data-category="${cat.id}" data-reveal>
            <span class="category-img">
                ${imageTag(cat.image, '')}
            </span>
            <span class="category-name">${cat.name}</span>
        </button>
    `).join('');

    window.refreshReveal?.();
}

function renderProducts(filter) {
    const container = document.getElementById('products-list');
    if (!container || !config.products) return;

    const filtered = filter === 'all'
        ? config.products
        : config.products.filter(p => p.category === filter);

    if (filtered.length === 0) {
        container.innerHTML = '<p class="empty-note">No hay productos disponibles en esta categoría.</p>';
        return;
    }

    container.innerHTML = filtered.map(prod => `
        <article class="product-card" data-reveal>
            <div class="product-image">
                ${prod.featured ? '<span class="product-badge">Más pedido</span>' : ''}
                ${imageTag(prod.image, prod.name)}
            </div>
            <div class="product-body">
                <span class="product-cat">${getCategoryName(prod.category)}</span>
                <h3>${prod.name}</h3>
                <p class="product-desc">${prod.description}</p>
                <div class="product-footer">
                    <span class="product-price">${prod.price ? 'S/ ' + prod.price : 'Consultar'}</span>
                    <a href="#" class="btn-buy-ws" data-whatsapp="product"
                       aria-label="Consultar ${prod.name} por WhatsApp" title="Consultar por WhatsApp">
                        <svg class="wa-icon" aria-hidden="true" focusable="false"><use href="#icon-whatsapp"></use></svg>
                    </a>
                </div>
            </div>
        </article>
    `).join('');

    window.refreshReveal?.();
    initProductWhatsAppLinks();
}

function initFilters() {
    const filterContainer = document.querySelector('.filter-controls');
    if (!filterContainer || !config.products) return;

    const activeCategories = [...new Set(config.products.map(p => p.category))];

    activeCategories.forEach(catId => {
        const cat = config.categories.find(c => c.id === catId);
        if (!cat) return;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'filter-btn';
        btn.dataset.filter = catId;
        btn.textContent = cat.name;
        btn.setAttribute('aria-pressed', 'false');
        filterContainer.appendChild(btn);
    });

    const buttons = filterContainer.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
            renderProducts(btn.dataset.filter);
            announceFilter(btn);
        });
    });

    initCategoryShortcuts(filterContainer);
}

function initCategoryShortcuts(filterContainer) {
    document.querySelectorAll('.category-card[data-category]').forEach(card => {
        card.addEventListener('click', () => {
            const categoryId = card.dataset.category;
            const target = filterContainer.querySelector(`.filter-btn[data-filter="${categoryId}"]`);

            if (target) target.click();
            else renderProducts(categoryId);

            const productsSection = document.getElementById('productos');
            if (productsSection) {
                productsSection.scrollIntoView({
                    behavior: prefersReducedMotion ? 'auto' : 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function announceFilter(btn) {
    const status = document.getElementById('filter-status');
    if (!status) return;

    const count = document.querySelectorAll('#products-list .product-card').length;
    const label = btn.dataset.filter === 'all' ? 'todas las categorías' : btn.textContent.trim();
    status.textContent = `Mostrando ${count} ${count === 1 ? 'producto' : 'productos'} en ${label}.`;
}

function getCategoryName(id) {
    const cat = config.categories.find(c => c.id === id);
    return cat ? cat.name : id;
}

function initProductWhatsAppLinks() {
    const productLinks = document.querySelectorAll('.btn-buy-ws[data-whatsapp="product"]');
    productLinks.forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const productName = el.closest('.product-card').querySelector('h3').textContent;
            const message = (config.messages.product || 'Hola, deseo consultar disponibilidad de: ') + productName;
            const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank', 'noopener');
        });
    });
}

function renderPromotions() {
    const container = document.getElementById('promos-list');
    if (!container) return;

    const promos = config.promotions || [];

    if (promos.length === 0) {
        const section = document.getElementById('promos-section');
        if (section) section.hidden = true;
        return;
    }

    container.innerHTML = promos.map(promo => `
        <article class="promo-card" data-reveal>
            <div class="promo-media">
                ${imageTag(promo.image, promo.title)}
            </div>
            <div class="promo-content">
                ${promo.validUntil ? `<span class="promo-badge">${promo.validUntil}</span>` : ''}
                <h3>${promo.title}</h3>
                <p>${promo.description}</p>
                <a href="#" class="button button-primary" data-promo="${promo.title}">
                    <svg class="wa-icon" aria-hidden="true" focusable="false"><use href="#icon-whatsapp"></use></svg>
                    Pedir esta promo
                </a>
            </div>
        </article>
    `).join('');

    window.refreshReveal?.();
    initPromoWhatsAppLinks();
}

function initPromoWhatsAppLinks() {
    document.querySelectorAll('[data-promo]').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const promoName = el.dataset.promo;
            const message = (config.messages.promo || 'Hola, deseo aprovechar la promoción: ') + promoName;
            const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank', 'noopener');
        });
    });
}

/* -------------------------------------------------------------------------
   Testimonios de clientes
   ------------------------------------------------------------------------- */
function renderTestimonials() {
    const container = document.getElementById('testimonials-list');
    if (!container) return;

    const testimonials = config.testimonials || [];

    if (testimonials.length === 0) {
        const section = document.getElementById('opiniones');
        if (section) section.hidden = true;
        return;
    }

    const initials = (name) => name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map(part => part.charAt(0).toUpperCase())
        .join('');

    const stars = (rating) => '★★★★★'.slice(0, Math.max(0, Math.min(5, rating)));

    container.innerHTML = testimonials.map(item => `
        <figure class="testimonial-card" data-reveal>
            <div class="testimonial-rating" role="img" aria-label="Calificación: ${item.rating} de 5 estrellas">
                <span aria-hidden="true">${stars(item.rating)}</span>
            </div>
            <blockquote><p>${item.text}</p></blockquote>
            <figcaption>
                <span class="testimonial-avatar" aria-hidden="true">${initials(item.name)}</span>
                <span class="testimonial-author">
                    <strong>${item.name}</strong>
                    <small>${item.role}</small>
                </span>
            </figcaption>
        </figure>
    `).join('');

    window.refreshReveal?.();
}
