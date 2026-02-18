export const products = [];

const categories = [
    "Sillas",
    "Mesas",
    "Iluminación",
    "Sofás",
    "Almacenamiento",
    "Decoración",
    "Textiles",
    "Exterior",
];

// Clean Studio Images (Isolated / Minimalist)
const categoryImages = {
    "Sillas": [
        "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=600", // Grey chair, grey bg
        "https://images.unsplash.com/photo-1519947486511-46399ad0e188?auto=format&fit=crop&q=80&w=600", // White chair, white bg
        "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&q=80&w=600", // Design chair, grey
        "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&q=80&w=600"  // Stool, plain
    ],
    "Mesas": [
        "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80&w=600", // Table, white bg
        "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?auto=format&fit=crop&q=80&w=600", // Side table
        "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&q=80&w=600"  // Wooden table detail
    ],
    "Iluminación": [
        "https://images.unsplash.com/photo-1513506003013-d306b9409849?auto=format&fit=crop&q=80&w=600", // Lamp, solid bg
        "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&q=80&w=600", // Pendant
        "https://images.unsplash.com/photo-1507473888900-52e1ad14592d?auto=format&fit=crop&q=80&w=600"  // Hanging lights
    ],
    "Sofás": [
        "https://images.unsplash.com/photo-1550226891-ef816aed4a98?auto=format&fit=crop&q=80&w=600", // Plain couch
        "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=600", // White couch, clean
        "https://images.unsplash.com/photo-1618219740975-d40978bb7378?auto=format&fit=crop&q=80&w=600"  // Velvet couch
    ],
    "Almacenamiento": [
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1595515106967-14389201a03e?auto=format&fit=crop&q=80&w=600"
    ],
    "Decoración": [
        "https://images.unsplash.com/photo-1512371913936-42fc69a531f8?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1574494464912-8b2121303866?auto=format&fit=crop&q=80&w=600"
    ],
    "Textiles": [
        "https://images.unsplash.com/photo-1611090407767-96a935574513?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1522758971460-1d21eed7dc1d?auto=format&fit=crop&q=80&w=600"
    ],
    "Exterior": [
        "https://images.unsplash.com/photo-1592323608753-488b030df14c?auto=format&fit=crop&q=80&w=600",
        "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&q=80&w=600"
    ]
};

const adjectives = [
    "Moderno",
    "Minimalista",
    "Clásico",
    "Vintage",
    "Industrial",
    "Rústico",
    "Elegante",
    "Confortable",
    "Nórdico",
    "Bohemio"
];

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Generate 100 fake products
for (let i = 1; i <= 100; i++) {
    const category = categories[getRandomInt(0, categories.length - 1)];
    const adj = adjectives[getRandomInt(0, adjectives.length - 1)];
    const name = `${category.slice(0, -1)} ${adj}`; // "Silla Moderna"

    const currentPrice = getRandomInt(50, 800);

    // 30% chance of being on offer
    const isOffer = Math.random() < 0.3;
    const originalPrice = isOffer ? Math.round(currentPrice * 1.2) : null;

    const catImages = categoryImages[category] || categoryImages["Decoración"];
    const image = catImages[getRandomInt(0, catImages.length - 1)];

    products.push({
        id: i,
        name: `${name} ${String.fromCharCode(65 + (i % 26))}`,
        price: currentPrice,
        originalPrice: originalPrice,
        category: category,
        image: image,
        description: `Este exclusivo diseño de ${name.toLowerCase()} combina funcionalidad y estilo. Perfecto para añadir un toque ${adj.toLowerCase()} a cualquier espacio. Fabricado con materiales de alta calidad para garantizar durabilidad y confort.`,
        details: [
            "Material: Madera Sostenible y Metal",
            "Garantía: 2 años",
            "Envío: Gratuito y Asegurado"
        ]
    });
}

export function getProducts() {
    return products;
}

export function getProductById(id) {
    return products.find((p) => p.id === parseInt(id));
}

export function searchProducts(query) {
    const lowerQuery = query.toLowerCase();
    return products.filter(p =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.category.toLowerCase().includes(lowerQuery)
    );
}

export function getSimilarProducts(category, currentId) {
    return products
        .filter(p => p.category === category && p.id !== parseInt(currentId))
        .slice(0, 4);
}

export function filterProducts(category, maxPrice) {
    return products.filter(p => {
        const matchesCategory = category === 'Todos' || !category || p.category === category;
        const matchesPrice = !maxPrice || p.price <= maxPrice;
        return matchesCategory && matchesPrice;
    });
}
