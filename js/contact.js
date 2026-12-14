/* =========================================================
   contact.js — Ayudas del formulario
   (El envío a WhatsApp lo hace main.js con data-wa-form)
   ========================================================= */
(function () {
    'use strict';
    var cfg = (window.SC && window.SC.cfg) || window.siteConfig || {};

    // Fecha mínima = hoy (no se puede reservar en el pasado)
    document.querySelectorAll('input[type="date"][data-date-min]').forEach(function (input) {
        var d = new Date();
        var pad = function (n) { return String(n).padStart(2, '0'); };
        input.min = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    });

    // Horas disponibles desde la configuración
    document.querySelectorAll('select[data-slot-select]').forEach(function (sel) {
        (cfg.timeSlots || []).forEach(function (t) {
            var o = document.createElement('option');
            o.value = o.textContent = t;
            sel.appendChild(o);
        });
    });
})();
