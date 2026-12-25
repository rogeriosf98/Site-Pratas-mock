import { products } from "./data/products.js";

// Elementos da página inicial
const productGrid = document.querySelector(".product-grid");

// Formata os preços para o padrão brasileiro
function formatPrice(value) {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(value);
}

// Retorna o status de disponibilidade do produto
function getAvailability(stock) {
    if (stock <= 0) {
        return "Indisponível";
    }

    if (stock <= 2) {
        return "Últimas unidades";
    }

    return "Em estoque";
}

// Cria o cartão de um produto
function createProductCard(product) {
    const article = document.createElement("article");

    article.classList.add("product-card");

    const availability = getAvailability(product.stock);

    article.innerHTML = `
        <a
            href="pages/produto.html?id=${encodeURIComponent(product.id)}"
            class="product-card-link"
        >
            <div class="product-card-image">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                    decoding="async"
                >
            </div>

            <div class="product-card-info">
                <h3>${product.name}</h3>

                <p class="product-card-price">
                    ${formatPrice(product.price)}
                </p>

                <p class="product-card-availability">
                    ${availability}
                </p>
            </div>
        </a>
    `;

    return article;
}

// Renderiza os produtos em destaque
function renderFeaturedProducts() {
    if (!productGrid) {
        return;
    }

    productGrid.innerHTML = "";

    const available = products.filter(product => product.stock > 0);
    const categories = [...new Set(available.map(product => product.category))];
    const featuredProducts = categories.slice(0, 4).map(category =>
        available.find(product => product.category === category)
    );
    for (const product of available) {
        if (featuredProducts.length === 4) break;
        if (!featuredProducts.includes(product)) featuredProducts.push(product);
    }

    if (featuredProducts.length === 0) {
        productGrid.textContent = "Nenhum produto disponível no momento.";
        return;
    }

    featuredProducts.forEach(product => {
        const productCard = createProductCard(product);

        productGrid.appendChild(productCard);
    });
}

renderFeaturedProducts();
