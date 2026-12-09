window.siteConfig = {
    businessName: 'PANADERÍA EL TRIGO DE ORO',
    tagline: 'El sabor del pan recién horneado.',

    phone: '51945625991',
    phoneDisplay: '+51 945 625 991',
    whatsapp: '51945625991',

    email: 'pedidos@eltrigodeoro.pe',
    address: 'Calle San Francisco 142, Arequipa',
    city: 'Arequipa, Perú',

    mapEmbedUrl: 'https://www.google.com/maps?q=Calle%20San%20Francisco%20142%2C%20Arequipa%2C%20Per%C3%BA&output=embed',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Calle%20San%20Francisco%20142%2C%20Arequipa%2C%20Per%C3%BA',

    schedule: [
        ['Lunes - Sábado', '6:00 a.m. - 9:00 p.m.'],
        ['Domingos', '6:30 a.m. - 1:00 p.m.']
    ],

    // Horario estructurado para calcular "Abierto / Cerrado" (0 = domingo).
    openingHours: [
        { days: [1, 2, 3, 4, 5, 6], open: '06:00', close: '21:00' },
        { days: [0], open: '06:30', close: '13:00' }
    ],

    scheduleSummary: 'Lun - Sáb: 6 AM - 9 PM | Dom: Mañanas',

    social: {
        facebook: 'https://facebook.com/eltrigodeoro',
        instagram: 'https://instagram.com/eltrigodeoro',
        tiktok: 'https://tiktok.com/@eltrigodeoro'
    },

    aboutText: 'En El Trigo de Oro horneamos con amor y tradición desde hace más de 15 años. Usamos masa madre, harinas seleccionadas y fermentaciones lentas para ofrecerte un pan crujiente por fuera, esponjoso por dentro y pasteles artesanales para celebrar cada momento.',
    footerText: 'Panes artesanales, pastelería fina y bocaditos frescos todos los días.',

    categories: [
        { id: 'panes', name: 'Panes Tradicionales', image: 'assets/images/categories/panes.jpg' },
        { id: 'masamadre', name: 'Masa Madre & Especiales', image: 'assets/images/categories/masamadre.jpg' },
        { id: 'pasteleria', name: 'Pastelería & Tortas', image: 'assets/images/categories/pasteleria.jpg' },
        { id: 'bocaditos', name: 'Bocaditos & Empanadas', image: 'assets/images/categories/bocaditos.jpg' }
    ],

    products: [
        {
            name: 'Pan Ciabatta Artesanal (Docena)',
            category: 'panes',
            description: 'Corteza crujiente y miga aireada, ideal para sándwiches.',
            price: '6.00',
            image: 'assets/images/products/ciabatta.jpg',
            featured: true
        },
        {
            name: 'Hogaza de Masa Madre Campesina',
            category: 'masamadre',
            description: 'Fermentación en frío de 24 horas con harina integral y centeno.',
            price: '14.00',
            image: 'assets/images/products/hogaza.jpg',
            featured: true
        },
        {
            name: 'Torta Tres Leches Clásica',
            category: 'pasteleria',
            description: 'Bizcocho húmedo bañado en tres leches con canela y merengue.',
            price: '45.00',
            image: 'assets/images/products/tresleches.jpg',
            featured: true
        },
        {
            name: 'Croissant Francés de Mantequilla',
            category: 'pasteleria',
            description: '100% mantequilla pura, laminado a mano y horneado a primera hora.',
            price: '5.50',
            image: 'assets/images/products/croissant.jpg',
            featured: true
        },
        {
            name: 'Empanada de Carne Tradicional',
            category: 'bocaditos',
            description: 'Relleno jugoso de carne picada, aceituna, huevo y toque de limón.',
            price: '6.50',
            image: 'assets/images/products/empanada.jpg',
            featured: false
        },
        {
            name: 'Pan de Yema Tradicional (Docena)',
            category: 'panes',
            description: 'Suave y aromático con un toque de anís, recién horneado.',
            price: '7.00',
            image: 'assets/images/products/panyema.jpg',
            featured: false
        }
    ],

    promotions: [
        {
            title: 'Desayuno Tradicional',
            description: '1 docena de panes mixtos + 2 empanadas de carne por solo S/ 16.00.',
            image: 'assets/images/gallery/promo-desayuno.jpg',
            validUntil: 'De 6:00 a.m. a 10:00 a.m.'
        }
    ],

    testimonials: [
        {
            name: 'Lucía M.',
            role: 'Vecina del barrio',
            rating: 5,
            text: 'El pan de masa madre es otro nivel: corteza crujiente y miga súper suave. Ya soy clienta fija de los sábados.'
        },
        {
            name: 'Carlos R.',
            role: 'Pedido para cumpleaños',
            rating: 5,
            text: 'Encargué la torta tres leches para el cumpleaños de mi mamá y quedó espectacular. La atención fue de diez.'
        },
        {
            name: 'Andrea P.',
            role: 'Amante de la pastelería',
            rating: 5,
            text: 'Los croissants desaparecen en casa. Se nota que son de mantequilla de verdad y se hornean a primera hora.'
        }
    ],

    messages: {
        general: 'Hola, deseo consultar por los productos del día.',
        order: 'Hola, deseo hacer un pedido de panadería/pastelería.',
        product: 'Hola, deseo consultar disponibilidad de: ',
        promo: 'Hola, deseo aprovechar la promoción: '
    }
};
