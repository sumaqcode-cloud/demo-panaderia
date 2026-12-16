/* =========================================================
   catalog.js — Reloj del horno, vitrina, tortas, cupón y notas
   ========================================================= */
(function () {
    'use strict';
    var SC = window.SC, cfg = SC.cfg, esc = SC.esc;

    /* ---------- Reloj del horno ---------- */
    var bakesBox = document.querySelector('[data-bakes]');
    var nextTitle = document.querySelector('[data-next-title]');
    var nextCount = document.querySelector('[data-next-count]');
    var bakes = cfg.bakes || [];
    var toMin = function (t) { var x = t.split(':'); return +x[0] * 60 + +x[1]; };
    var label = function (t) {
        var m = toMin(t), h = Math.floor(m / 60), mm = m % 60;
        var suf = h < 12 ? 'a.m.' : 'p.m.';
        var h12 = h % 12 === 0 ? 12 : h % 12;
        return h12 + ':' + String(mm).padStart(2, '0') + ' ' + suf;
    };
    function limaMinutes() {
        try {
            var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Lima', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()).split(':');
            return (+p[0] % 24) * 60 + (+p[1]);
        } catch (e) { var d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
    }
    function updateOven() {
        if (!bakesBox || !bakes.length) return;
        var now = limaMinutes();
        var nextIdx = -1;
        for (var i = 0; i < bakes.length; i++) { if (toMin(bakes[i].time) > now) { nextIdx = i; break; } }
        bakesBox.innerHTML = bakes.map(function (b, i) {
            var t = toMin(b.time);
            var state = (now >= t && now < t + 45) ? 'now' : (now >= t ? 'done' : (i === nextIdx ? 'next' : 'later'));
            var badge = { now: 'Saliendo ahora', done: 'Ya salió', next: 'Siguiente', later: 'Más tarde' }[state];
            return '<li class="bake is-' + state + '"><span class="bake-time">' + label(b.time) + '</span>' +
                '<span class="bake-dot" aria-hidden="true"></span>' +
                '<strong>' + esc(b.name) + '</strong><small>' + badge + '</small></li>';
        }).join('');

        var target, when;
        if (nextIdx === -1) { target = bakes[0]; when = (24 * 60 - now) + toMin(target.time); }
        else { target = bakes[nextIdx]; when = toMin(target.time) - now; }
        var hNow = bakes.filter(function (b) { var t = toMin(b.time); return now >= t && now < t + 45; })[0];
        if (nextTitle) nextTitle.innerHTML = hNow ? 'Saliendo ahora: <em>' + esc(hNow.name.toLowerCase()) + '</em>' : 'Próxima horneada: <em>' + esc(target.name.toLowerCase()) + '</em>';
        var heroNext = document.querySelector('[data-hero-next]');
        if (heroNext) {
            heroNext.innerHTML = hNow ? 'Saliendo ahora: <b>' + esc(hNow.name.toLowerCase()) + '</b>'
                : 'Próxima horneada ' + (nextIdx === -1 ? 'mañana ' : '') + 'a las <b>' + label(target.time) + '</b>: ' + esc(target.name.toLowerCase());
        }
        if (nextCount) {
            var h = Math.floor(when / 60), m = when % 60;
            nextCount.innerHTML = '<span class="type-label type-label-light">' + (nextIdx === -1 ? 'mañana a las ' : 'a las ') + label(target.time) + '</span>' +
                '<strong>' + (h ? h + ' h ' : '') + m + ' min</strong>';
        }
    }
    updateOven();
    setInterval(updateOven, 30000);

    /* ---------- La vitrina ---------- */
    var filters = document.querySelector('[data-filters]');
    var grid = document.querySelector('[data-products]');
    function render(cat) {
        grid.innerHTML = (cfg.products || []).filter(function (p) { return cat === 'all' || p.category === cat; }).map(function (p, i) {
            var msg = (cfg.messages.product || '') + p.name + ' (' + SC.money(p.price) + ' ' + p.per + ')';
            return '<article class="product reveal" style="--tilt:' + ((i % 3) - 1) * 0.8 + 'deg">' +
                '<div class="product-photo"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" width="800" height="600" loading="lazy">' +
                    (p.tag ? '<span class="product-stamp">' + esc(p.tag) + '</span>' : '') + '</div>' +
                '<div class="price-tag"><span class="hole" aria-hidden="true"></span><strong>' + SC.money(p.price) + '</strong><small>' + esc(p.per) + '</small></div>' +
                '<div class="product-body">' +
                    '<h3>' + esc(p.name) + '</h3>' +
                    '<p>' + esc(p.description) + '</p>' +
                    '<a class="separar" href="' + SC.waUrl(msg) + '" target="_blank" rel="noopener noreferrer">Separar →</a>' +
                '</div>' +
            '</article>';
        }).join('');
        SC.observeReveal(grid);
    }
    if (filters && grid) {
        var cats = [{ id: 'all', name: 'Todo' }].concat(cfg.categories || []);
        filters.innerHTML = cats.map(function (c) {
            return '<button type="button" aria-pressed="' + (c.id === 'all') + '" data-cat="' + esc(c.id) + '">' + esc(c.name) + '</button>';
        }).join('');
        filters.addEventListener('click', function (e) {
            var b = e.target.closest('[data-cat]');
            if (!b) return;
            filters.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
            render(b.getAttribute('data-cat'));
        });
        render('all');
    }

    /* ---------- Tortas ---------- */
    var fill = function (sel, list) {
        var el = document.querySelector(sel);
        if (!el) return;
        (list || []).forEach(function (v) { var o = document.createElement('option'); o.value = o.textContent = v; el.appendChild(o); });
    };
    fill('[data-cake-select]', cfg.cakes);
    fill('[data-size-select]', cfg.cakeSizes);
    var days = cfg.cakeNoticeDays || 2;
    var cd = document.querySelector('[data-cake-days]');
    if (cd) cd.textContent = (days * 24) + ' h';
    var cdate = document.querySelector('[data-cake-date]');
    if (cdate) {
        var d = new Date(); d.setDate(d.getDate() + days);
        var pad = function (n) { return String(n).padStart(2, '0'); };
        cdate.min = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    }

    /* ---------- Cupón ---------- */
    var pr = cfg.promo;
    if (pr) {
        var set = function (sel, v) { var el = document.querySelector(sel); if (el && v != null) el.textContent = v; };
        set('[data-promo-title]', pr.title);
        set('[data-promo-desc]', pr.description);
        set('[data-promo-hours]', pr.hours);
        set('[data-promo-price]', SC.money(pr.price).replace('.00', ''));
        var img = document.querySelector('[data-promo-img]');
        if (img && pr.image) img.src = pr.image;
    }

    /* ---------- Notas de clientes ---------- */
    var notes = document.querySelector('[data-testimonials]');
    if (notes) {
        notes.innerHTML = (cfg.testimonials || []).map(function (t) {
            return '<figure class="note reveal"><span class="pin" aria-hidden="true"></span>' +
                '<blockquote>“' + esc(t.text) + '”</blockquote>' +
                '<figcaption><strong>' + esc(t.name) + '</strong><span>' + esc(t.note) + '</span></figcaption></figure>';
        }).join('');
    }
})();
