export const products = [
    {
        id: "colar-prata-001",
        name: "Colar de Cruz em Prata 925",
        category: "colares",
        price: 129.90,
        description: "O pingente em forma de cruz acompanha uma corrente delicada em prata 925.",
        image: new URL("../../images/products/colar-cruz.webp", import.meta.url).href,
        stock: 8
    },

    {
        id: "colar-prata-002",
        name: "Colar com Pingente Brilhante",
        category: "colares",
        price: 144.90,
        description: "Um ponto de luz no centro do colar realça o desenho delicado da corrente.",
        image: new URL("../../images/products/colar-pingente.webp", import.meta.url).href,
        stock: 8
    },

    {
        id: "brinco-prata-001",
        name: "Argolas Huggie em Prata 925",
        category: "brincos",
        price: 69.90,
        description: "Argolas pequenas com superfície lisa e contorno arredondado em prata 925.",
        image: new URL("../../images/products/argolas-huggie.webp", import.meta.url).href,
        stock: 8
    },

    {
        id: "brinco-prata-002",
        name: "Brincos Cravejados em Prata 925",
        category: "brincos",
        price: 79.90,
        description: "Um par de brincos com pedras redondas em destaque sobre a prata 925.",
        image: new URL("../../images/categories/brincos.webp", import.meta.url).href,
        stock: 8
    },

    {
        id: "pulseira-prata-001",
        name: "Pulseira Cubana em Prata 925",
        category: "pulseiras",
        price: 89.90,
        description: "Os elos da corrente cubana formam uma pulseira de presença marcante.",
        image: new URL("../../images/products/pulseira-cubana.webp", import.meta.url).href,
        stock: 8
    },

    {
        id: "pulseira-prata-002",
        name: "Pulseira Minimalista em Prata 925",
        category: "pulseiras",
        price: 99.90,
        description: "Uma pulseira de linhas delicadas para usar sozinha ou combinar com outras peças.",
        image: new URL("../../images/products/pulseira-minimalista.webp", import.meta.url).href,
        stock: 8
    },

    {
        id: "anel-prata-001",
        name: "Anel de Elos em Prata 925",
        category: "aneis",
        price: 129.90,
        description: "Elos entrelaçados formam o aro deste anel em prata 925.",
        image: new URL("../../images/products/anel-elos.webp", import.meta.url).href,
        stock: 8
    },

    {
        id: "anel-prata-002",
        name: "Anel Solitário em Prata 925",
        category: "aneis",
        price: 159.90,
        description: "Uma pedra central se destaca sobre o aro fino de prata 925.",
        image: new URL("../../images/products/anel-solitario.webp", import.meta.url).href,
        stock: 7
    },
].map(product => ({ ...product, images: [product.image] }));
