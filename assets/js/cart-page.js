 
import {
    getCart,
    updateQuantity,
    removeFromCart,
    getCartSubtotal,
    getCartCount,
    updateCartCount
} from "./cart.js";

// ==========================================
// ELEMENTOS DO HTML
// ==========================================

const cartItemsContainer = document.getElementById("cart-items");
const cartEmpty = document.getElementById("cart-empty");
const cartItemsCount = document.getElementById("cart-items-count");

const cartSubtotal = document.getElementById("cart-subtotal");
const cartTotal = document.getElementById("cart-total");

const cartSummary = document.getElementById("cart-summary");
const checkoutButton = document.getElementById("cart-checkout");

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
// CRIAÇÃO DO ITEM DA SACOLA
// ==========================================

function createCartItem(product) {
    const article = document.createElement("article");

    article.classList.add("cart-item");

    article.dataset.productId = product.id;

    article.innerHTML = `
        <a
            href="produto.html?id=${encodeURIComponent(product.id)}"
            class="cart-item-image"
            aria-label="Ver ${product.name}"
        >
            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
            >
        </a>

        <div class="cart-item-details">

            <div class="cart-item-info">

                <h3>
                    <a href="produto.html?id=${encodeURIComponent(product.id)}">
                        ${product.name}
                    </a>
                </h3>

                <p class="cart-item-category">
                    ${product.category}
                </p>

                <p class="cart-item-price">
                    ${formatPrice(product.price)}
                </p>

            </div>

            <div class="cart-item-actions">

                <div class="cart-quantity">

                    <button
                        type="button"
                        class="cart-quantity-decrease"
                        aria-label="Diminuir quantidade de ${product.name}"
                        ${product.quantity <= 1 ? "disabled" : ""}
                    >
                        −
                    </button>

                    <span
                        class="cart-quantity-value"
                        aria-label="Quantidade"
                        aria-live="polite"
                    >
                        ${product.quantity}
                    </span>

                    <button
                        type="button"
                        class="cart-quantity-increase"
                        aria-label="Aumentar quantidade de ${product.name}"
                        ${product.quantity >= product.stock ? "disabled" : ""}
                    >
                        +
                    </button>

                </div>

                <button
                    type="button"
                    class="cart-item-remove"
                    aria-label="Remover ${product.name} da sacola"
                >
                    Remover
                </button>

            </div>

        </div>

        <div class="cart-item-subtotal">

            <span>Subtotal</span>

            <strong>
                ${formatPrice(product.price * product.quantity)}
            </strong>

        </div>
    `;

    // Diminuir quantidade
    const decreaseButton = article.querySelector(
        ".cart-quantity-decrease"
    );

    decreaseButton.addEventListener("click", () => {
        const newQuantity = product.quantity - 1;

        if (newQuantity >= 1) {
            const updated = updateQuantity(product.id, newQuantity);

            if (updated) {
                renderCart();
            }
        }
    });

    // Aumentar quantidade
    const increaseButton = article.querySelector(
        ".cart-quantity-increase"
    );

    increaseButton.addEventListener("click", () => {
        const newQuantity = product.quantity + 1;

        if (newQuantity <= product.stock) {
            const updated = updateQuantity(product.id, newQuantity);

            if (updated) {
                renderCart();
            } else {
                alert("Não foi possível atualizar a quantidade.");
            }
        } else {
            alert("Quantidade indisponível em estoque.");
        }
    });

    // Remover produto
    const removeButton = article.querySelector(
        ".cart-item-remove"
    );

    removeButton.addEventListener("click", () => {
        const removed = removeFromCart(product.id);

        if (removed) {
            renderCart();
        }
    });

    return article;
}

// ==========================================
// RENDERIZAR PRODUTOS
// ==========================================

function renderCartItems(cart) {
    cartItemsContainer.innerHTML = "";

    cart.forEach(product => {
        const cartItem = createCartItem(product);

        cartItemsContainer.appendChild(cartItem);
    });
}

// ==========================================
// ATUALIZAR QUANTIDADE DE ITENS
// ==========================================

function renderCartCount() {
    const totalItems = getCartCount();

    if (cartItemsCount) {
        cartItemsCount.textContent =
            totalItems === 1
                ? "1 item"
                : `${totalItems} itens`;
    }

    updateCartCount();
}

// ==========================================
// ATUALIZAR RESUMO DO PEDIDO
// ==========================================

function renderCartSummary(cart) {
    const subtotal = getCartSubtotal();

    cartSubtotal.textContent = formatPrice(subtotal);

    cartTotal.textContent = formatPrice(subtotal);

    const hasProducts = cart.length > 0;

    cartSummary.hidden = !hasProducts;

    checkoutButton.disabled = !hasProducts;
}

// ==========================================
// EXIBIR SACOLA VAZIA
// ==========================================

function renderEmptyCart(isEmpty) {
    cartEmpty.hidden = !isEmpty;

    cartItemsContainer.hidden = isEmpty;

    if (isEmpty) {
        cartSummary.hidden = true;
    }
}

// ==========================================
// RENDERIZAR SACOLA COMPLETA
// ==========================================

function renderCart() {
    const cart = getCart();

    const isEmpty = cart.length === 0;

    renderEmptyCart(isEmpty);

    if (!isEmpty) {
        renderCartItems(cart);

        renderCartSummary(cart);
    }

    renderCartCount();
}

// ==========================================
// ATUALIZAÇÃO ENTRE PÁGINAS
// ==========================================

window.addEventListener("storage", event => {
    if (event.key === "cart") {
        renderCart();
    }
});

window.addEventListener("cart:updated", () => {
    renderCart();
});

// ==========================================
// INICIALIZAÇÃO
// ==========================================

renderCart();
