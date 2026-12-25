import { products } from "./data/products.js";

// ==========================================
// CONFIGURAÇÕES
// ==========================================

const CART_STORAGE_KEY = "alva-pratas-cart";

// ==========================================
// RECUPERAR DADOS SALVOS
// ==========================================

function getStoredCart() {
    try {
        const cart = JSON.parse(
            localStorage.getItem(CART_STORAGE_KEY) || "[]"
        );

        if (!Array.isArray(cart)) {
            return [];
        }

        // Aceita apenas itens do catálogo atual e limita a soma ao estoque.
        const quantities = new Map();
        for (const item of cart) {
            const product = products.find(product => product.id === item?.id);
            if (!product?.stock || !Number.isInteger(item.quantity) || item.quantity < 1) continue;
            const total = (quantities.get(item.id) || 0) + item.quantity;
            quantities.set(item.id, Math.min(total, product.stock));
        }
        return Array.from(quantities, ([id, quantity]) => ({ id, quantity }));

    } catch (error) {
        console.error("Erro ao recuperar a sacola:", error);
        return [];
    }
}

// ==========================================
// RECUPERAR PRODUTOS DA SACOLA
// ==========================================

export function getCart() {
    const storedCart = getStoredCart();

    return storedCart
        .map(item => {
            const product = products.find(
                product => product.id === item.id
            );

            if (!product) {
                return null;
            }

            return {
                ...product,
                quantity: item.quantity
            };
        })
        .filter(item => item !== null);
}

// ==========================================
// SALVAR SACOLA
// ==========================================

export function saveCart(cartItems) {
    const validItems = cartItems
        .filter(item =>
            item &&
            typeof item.id === "string" &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        )
        .map(item => ({
            id: item.id,
            quantity: item.quantity
        }));

    try {
        localStorage.setItem(
            CART_STORAGE_KEY,
            JSON.stringify(validItems)
        );

        updateCartCount();

        window.dispatchEvent(new Event("cart:updated"));

        return true;

    } catch (error) {
        console.error("Erro ao salvar a sacola:", error);
        return false;
    }
}

// ==========================================
// ADICIONAR PRODUTO
// ==========================================

export function addToCart(productId, quantity = 1) {
    const product = products.find(
        item => item.id === productId
    );

    if (!product) {
        return {
            success: false,
            message: "Produto não encontrado."
        };
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
        return {
            success: false,
            message: "Quantidade inválida."
        };
    }

    if (!Number.isInteger(product.stock) || product.stock <= 0) {
        return {
            success: false,
            message: "Produto indisponível."
        };
    }

    const cart = getStoredCart();

    const existingProduct = cart.find(
        item => item.id === productId
    );

    const currentQuantity = existingProduct
        ? existingProduct.quantity
        : 0;

    const newQuantity = currentQuantity + quantity;

    if (newQuantity > product.stock) {
        return {
            success: false,
            message: "Quantidade indisponível em estoque."
        };
    }

    if (existingProduct) {
        existingProduct.quantity = newQuantity;
    } else {
        cart.push({
            id: productId,
            quantity: quantity
        });
    }

    const saved = saveCart(cart);

    if (!saved) {
        return {
            success: false,
            message: "Não foi possível salvar a sacola."
        };
    }

    return {
        success: true,
        message: "Produto adicionado à sacola!"
    };
}

// ==========================================
// ALTERAR QUANTIDADE
// ==========================================

export function updateQuantity(productId, quantity) {
    if (!Number.isInteger(quantity) || quantity < 1) {
        return false;
    }

    const product = products.find(
        item => item.id === productId
    );

    if (!product || quantity > product.stock) {
        return false;
    }

    const cart = getStoredCart();

    const existingProduct = cart.find(
        item => item.id === productId
    );

    if (!existingProduct) {
        return false;
    }

    existingProduct.quantity = quantity;

    return saveCart(cart);
}

// ==========================================
// REMOVER PRODUTO
// ==========================================

export function removeFromCart(productId) {
    const cart = getStoredCart();

    const updatedCart = cart.filter(
        item => item.id !== productId
    );

    if (updatedCart.length === cart.length) {
        return false;
    }

    return saveCart(updatedCart);
}

// ==========================================
// CALCULAR SUBTOTAL
// ==========================================

export function getCartSubtotal() {
    return getCart().reduce(
        (subtotal, item) => {
            return subtotal + item.price * item.quantity;
        },
        0
    );
}

// ==========================================
// CONTAR UNIDADES NA SACOLA
// ==========================================

export function getCartCount() {
    return getStoredCart().reduce(
        (total, item) => total + item.quantity,
        0
    );
}

// ==========================================
// ATUALIZAR CONTADOR DO CABEÇALHO
// ==========================================

export function updateCartCount() {
    const cartCount = document.querySelector(".cart-count");

    if (!cartCount) {
        return;
    }

    const totalItems = getCartCount();

    cartCount.textContent = totalItems;
    cartCount.setAttribute("aria-label", totalItems === 1 ? "1 item" : totalItems + " itens");
}

window.addEventListener("storage", event => {
    if (event.key === CART_STORAGE_KEY || event.key === null) {
        updateCartCount();
        window.dispatchEvent(new Event("cart:updated"));
    }
});
window.addEventListener("pageshow", updateCartCount);
document.getElementById("current-year").textContent = new Date().getFullYear();
updateCartCount();
