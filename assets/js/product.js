import { products } from "./data/products.js";

import {
    addToCart,
    updateCartCount
} from "./cart.js";

// ==========================================
// ELEMENTOS DO HTML
// ==========================================

const productImage = document.getElementById("product-image");
const productThumbnails = document.querySelector(".product-thumbnails");

const productCategory = document.getElementById("product-category");
const productName = document.getElementById("product-name");
const productPrice = document.getElementById("product-price");
const productDescription = document.getElementById("product-description");
const productAvailability = document.getElementById("product-availability");
const productBreadcrumbName = document.getElementById("product-breadcrumb-name");

const quantityInput = document.getElementById("product-quantity");
const decreaseButton = document.getElementById("decrease-quantity");
const increaseButton = document.getElementById("increase-quantity");
const addToCartButton = document.getElementById("add-to-cart");

// ==========================================
// CONFIGURAÇÕES
// ==========================================

const categoryNames = {
    aneis: "Anéis",
    colares: "Colares",
    brincos: "Brincos",
    pulseiras: "Pulseiras"
};

// ==========================================
// FORMATAÇÃO DE PREÇO
// ==========================================

function formatPrice(price) {
    return price.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// ==========================================
// IDENTIFICAÇÃO DO PRODUTO PELA URL
// ==========================================

const urlParams = new URLSearchParams(window.location.search);

const productId = urlParams.get("id");

const product = products.find(
    item => item.id === productId
);

// ==========================================
// CONTROLE DA QUANTIDADE
// ==========================================

function updateProductQuantity(value) {
    if (!product || product.stock <= 0) {
        return;
    }

    const quantity = Number(value);

    const validQuantity = Math.min(
        Math.max(1, Number.isInteger(quantity) ? quantity : 1),
        product.stock
    );

    quantityInput.value = validQuantity;

    decreaseButton.disabled = validQuantity <= 1;

    increaseButton.disabled = validQuantity >= product.stock;
}

// ==========================================
// EVENTOS DOS BOTÕES DE QUANTIDADE
// ==========================================

decreaseButton.addEventListener("click", () => {
    updateProductQuantity(
        Number(quantityInput.value) - 1
    );
});

increaseButton.addEventListener("click", () => {
    updateProductQuantity(
        Number(quantityInput.value) + 1
    );
});

quantityInput.addEventListener("change", () => {
    updateProductQuantity(quantityInput.value);
});

// ==========================================
// STATUS DE DISPONIBILIDADE
// ==========================================

function renderAvailability(stock) {
    const validStock = Number.isInteger(stock) && stock > 0;

    if (!validStock) {
        productAvailability.textContent = "Indisponível";

        productAvailability.dataset.status = "unavailable";

        addToCartButton.disabled = true;

        addToCartButton.textContent = "Produto indisponível";

        quantityInput.disabled = true;

        decreaseButton.disabled = true;

        increaseButton.disabled = true;

        return;
    }

    if (stock <= 2) {
        productAvailability.textContent = "Últimas unidades";

        productAvailability.dataset.status = "low-stock";

    } else {
        productAvailability.textContent = "Em estoque";

        productAvailability.dataset.status = "available";
    }

    addToCartButton.disabled = false;

    addToCartButton.textContent = "Adicionar à sacola";

    quantityInput.disabled = false;

    updateProductQuantity(1);
}

// ==========================================
// GALERIA DE IMAGENS
// ==========================================

function renderGallery(product) {
    const images = product.images?.length
        ? product.images
        : [product.image];

    productImage.src = product.image;

    productImage.alt = product.name;

    productThumbnails.innerHTML = "";

    images.forEach((imagePath, index) => {
        const thumbnailButton = document.createElement("button");

        thumbnailButton.type = "button";

        thumbnailButton.classList.add("product-thumbnail");

        thumbnailButton.setAttribute(
            "aria-label",
            `Visualizar imagem ${index + 1} de ${product.name}`
        );

        const thumbnailImage = document.createElement("img");

        thumbnailImage.src = imagePath;

        thumbnailImage.alt = "";

        thumbnailImage.loading = "lazy";

        thumbnailButton.appendChild(thumbnailImage);

        if (index === 0) {
            thumbnailButton.classList.add("active");

            thumbnailButton.setAttribute("aria-current", "true");
        }

        thumbnailButton.addEventListener("click", () => {
            productImage.src = imagePath;

            productImage.alt = `${product.name} - imagem ${index + 1}`;

            productThumbnails
                .querySelectorAll(".product-thumbnail")
                .forEach(button => {
                    button.classList.remove("active");

                    button.removeAttribute("aria-current");
                });

            thumbnailButton.classList.add("active");

            thumbnailButton.setAttribute("aria-current", "true");
        });

        productThumbnails.appendChild(thumbnailButton);
    });
}

// ==========================================
// ADICIONAR PRODUTO À SACOLA
// ==========================================

function handleAddToCart() {
    if (!product) {
        return;
    }

    const quantity = Number(quantityInput.value);

    const result = addToCart(product.id, quantity);

    if (!result.success) {
        alert(result.message);

        return;
    }

    updateCartCount();

    alert(result.message);
}

addToCartButton.addEventListener("click", handleAddToCart);

// ==========================================
// CARREGAMENTO DO PRODUTO
// ==========================================

function renderProduct(product) {
    productCategory.textContent =
        categoryNames[product.category] || "Joia";

    productName.textContent = product.name;

    productPrice.textContent = formatPrice(product.price);

    productDescription.textContent = product.description;

    if (productBreadcrumbName) {
        productBreadcrumbName.textContent = product.name;
    }

    document.title = `${product.name} | Alva Pratas`;

    renderGallery(product);

    quantityInput.max = product.stock;
    renderAvailability(product.stock);
    updateProductQuantity(1);
}

// ==========================================
// PRODUTO NÃO ENCONTRADO
// ==========================================

function renderProductNotFound() {
    productBreadcrumbName.textContent = "Produto não encontrado";
    document.querySelector(".product-extra").hidden = true;
    document.querySelector(".product-back").hidden = true;
    document.querySelector(".product-details").innerHTML = `
        <div class="product-not-found">
            <h1 id="product-name">Produto não encontrado</h1>

            <p>Não conseguimos localizar esta joia.</p>

            <a href="produtos.html">Voltar ao catálogo</a>
        </div>
    `;

    document.title = "Produto não encontrado | Alva Pratas";
}

// ==========================================
// INICIALIZAÇÃO
// ==========================================

updateCartCount();

if (product) {
    renderProduct(product);

} else {
    renderProductNotFound();
}
