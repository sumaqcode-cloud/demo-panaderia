/* =========================================================
   Panadería El Trigo de Oro — Configuración central
   Edita este archivo para personalizar la panadería sin tocar el HTML.
   ========================================================= */
window.siteConfig = {
    businessName: 'Panadería El Trigo de Oro',
    tagline: 'El sabor del pan recién horneado.',
    since: '2009',

    /* ---------- Contacto ---------- */
    phone: '51945625991',
    phoneDisplay: '+51 945 625 991',
    whatsapp: '51945625991',
    email: 'pedidos@eltrigodeoro.pe',
    address: 'Calle San Francisco 142',
    city: 'Arequipa, Perú',
    currency: 'S/',

    schedule: [
        ['Lunes a sábado', '6:00 a.m. – 9:00 p.m.'],
        ['Domingos', '6:30 a.m. – 1:00 p.m.']
    ],
    openingHours: {
        timezone: 'America/Lima',
        days: {
            0: ['06:30', '13:00'],
            1: ['06:00', '21:00'], 2: ['06:00', '21:00'], 3: ['06:00', '21:00'],
            4: ['06:00', '21:00'], 5: ['06:00', '21:00'], 6: ['06:00', '21:00']
        }
    },

    social: {
        facebook: 'https://facebook.com/',
        instagram: 'https://instagram.com/',
        tiktok: 'https://tiktok.com/'
    },

    /* ---------- Reloj del horno: horneadas del día (hora de Lima) ---------- */
    bakes: [
        { time: '06:00', name: 'Pan francés y pan de yema' },
        { time: '10:00', name: 'Hogazas de masa madre' },
        { time: '12:00', name: 'Empanadas calientes' },
        { time: '16:00', name: 'Pan de la tarde y croissants' }
    ],

    /* ---------- La vitrina ---------- */
    categories: [
        { id: 'panes', name: 'Panes' },
        { id: 'masamadre', name: 'Masa madre' },
        { id: 'pasteleria', name: 'Pastelería' },
        { id: 'bocaditos', name: 'Bocaditos' }
    ],
    products: [
        { name: 'Pan francés', category: 'panes', price: 4.5, per: 'la docena', description: 'Crujiente, del de toda la vida. Sale a las 6 a.m.', image: 'assets/images/categories/panes.jpg' },
        { name: 'Pan de yema', category: 'panes', price: 7, per: 'la docena', description: 'Suave, con un toque de anís.', image: 'assets/images/products/panyema.jpg' },
        { name: 'Ciabatta artesanal', category: 'panes', price: 6, per: 'la docena', description: 'Corteza crujiente y miga aireada, ideal para sánguches.', image: 'assets/images/products/ciabatta.jpg' },
        { name: 'Hogaza campesina', category: 'masamadre', price: 14, per: 'la unidad', description: '24 h de fermentación en frío, harina integral y centeno.', image: 'assets/images/products/hogaza.jpg', tag: 'Estrella' },
        { name: 'Pan de masa madre', category: 'masamadre', price: 12, per: 'la unidad', description: 'Corteza dorada, miga húmeda y sabor ligeramente ácido.', image: 'assets/images/categories/masamadre.jpg' },
        { name: 'Croissant de mantequilla', category: 'pasteleria', price: 5.5, per: 'la unidad', description: '100 % mantequilla, laminado a mano.', image: 'assets/images/products/croissant.jpg' },
        { name: 'Tres leches', category: 'pasteleria', price: 9, per: 'la porción', description: 'Bizcocho húmedo con canela y merengue.', image: 'assets/images/products/tresleches.jpg' },
        { name: 'Pastelitos surtidos', category: 'pasteleria', price: 18, per: 'la caja de 6', description: 'Para el lonche o para regalar.', image: 'assets/images/categories/pasteleria.jpg' },
        { name: 'Empanada de carne', category: 'bocaditos', price: 6.5, per: 'la unidad', description: 'Carne jugosa, aceituna, huevo y un toque de limón.', image: 'assets/images/products/empanada.jpg', tag: 'Calientitas' },
        { name: 'Empanadas de queso', category: 'bocaditos', price: 5.5, per: 'la unidad', description: 'Queso andino derretido en masa hojaldrada.', image: 'assets/images/categories/bocaditos.jpg' }
    ],

    /* ---------- Encargo de tortas ---------- */
    cakes: ['Tres leches', 'Chocolate húmedo', 'Selva negra', 'Torta de fresa', 'Otra (te contamos)'],
    cakeSizes: ['10 porciones', '15 porciones', '20 porciones', '30 porciones'],
    cakeNoticeDays: 2,

    /* ---------- Promoción ---------- */
    promo: {
        title: 'Desayuno tradicional',
        description: '1 docena de pan mixto + 2 empanadas de carne.',
        price: 16,
        hours: 'Todos los días de 6:00 a 10:00 a.m.',
        image: 'assets/images/gallery/promo-desayuno.jpg'
    },

    /* ---------- Opiniones (de ejemplo) ---------- */
    testimonials: [
        { name: 'Lucía M.', note: 'Vecina del barrio', text: 'El pan de masa madre es otro nivel: corteza crujiente y miga súper suave. Clienta fija de los sábados.' },
        { name: 'Carlos R.', note: 'Encargó una torta', text: 'La tres leches para el cumpleaños de mi mamá quedó espectacular. Atención de diez.' },
        { name: 'Andrea P.', note: 'Fan de los croissants', text: 'Los croissants desaparecen en casa. Se nota la mantequilla de verdad.' }
    ],

    /* ---------- Mensajes de WhatsApp ---------- */
    messages: {
        general: 'Hola, quisiera saber qué panes hay hoy.',
        product: 'Hola, quiero separar: ',
        promo: 'Hola, quiero el Desayuno tradicional de S/ 16.'
    }
};
