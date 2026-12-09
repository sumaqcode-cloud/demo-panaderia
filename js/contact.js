/**
 * Contact JS - 15 Panadería Template
 */

document.addEventListener('DOMContentLoaded', () => {
    initContactForm();
});

function initContactForm() {
    const form = document.getElementById('contact-form');
    const config = window.siteConfig;

    if (!form || !config) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const name = (formData.get('name') || '').toString().trim();
        const userMessage = (formData.get('message') || '').toString().trim();

        if (!name || !userMessage) return;

        const intro = (config.messages && config.messages.order) || 'Hola, deseo realizar un pedido.';
        const message = `${intro}\n\n*Solicitud de pedido:*\n- Cliente: ${name}\n- Detalle: ${userMessage}`;
        const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;

        window.open(url, '_blank', 'noopener');
        form.reset();
    });
}
