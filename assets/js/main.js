
import { products } from "./data/products.js";

import {
    getCartCount,
    updateCartCount
} from "./cart.js";

// Elementos da página inicial
const productGrid = document.querySelector(".product-grid");
const currentYear = document.querySelector("#current-year");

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

    // Seleciona até 4 produtos disponíveis
    const featuredProducts = products
        .filter(product => product.stock > 0)
        .slice(0, 4);

    if (featuredProducts.length === 0) {
        productGrid.textContent = "Nenhum produto disponível no momento.";
        return;
    }

    featuredProducts.forEach(product => {
        const productCard = createProductCard(product);

        productGrid.appendChild(productCard);
    });
}

// Atualiza o ano do rodapé
function updateFooterYear() {
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }
}

// Inicialização da página inicial
function initializeHomePage() {
    renderFeaturedProducts();

    updateCartCount();

    updateFooterYear();
}

// Inicializa as funcionalidades
initializeHomePage();

// Atualiza o contador quando a sacola muda na mesma aba
window.addEventListener("cart:updated", () => {
    updateCartCount();
});

// Atualiza o contador quando a sacola muda em outra aba
window.addEventListener("storage", event => {
    if (event.key === "cart") {
        updateCartCount();
    }
});
