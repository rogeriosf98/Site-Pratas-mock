import {
    getCart,
    getCartSubtotal
} from "./cart.js";

// Elemento do botão de finalizar pedido
const checkoutButton = document.querySelector("#cart-checkout");

// Formata valores para o padrão brasileiro
function formatPrice(value) {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(value);
}

// Traduz as categorias para uma apresentação mais amigável
function formatCategory(category) {
    const categories = {
        aneis: "Anéis",
        colares: "Colares",
        brincos: "Brincos",
        pulseiras: "Pulseiras"
    };

    return categories[category] || category;
}

// Monta a mensagem com os produtos da sacola
function generateOrderSummary() {
    const cart = getCart();

    if (cart.length === 0) {
        return null;
    }

    const subtotal = getCartSubtotal();

    let message = "Alva Pratas — Resumo do pedido\n\n";

    cart.forEach((product, index) => {
        const itemSubtotal = product.price * product.quantity;

        message += `*${index + 1}. ${product.name}*\n`;
        message += `Categoria: ${formatCategory(product.category)}\n`;
        message += `Quantidade: ${product.quantity}\n`;
        message += `Valor unitário: ${formatPrice(product.price)}\n`;
        message += `Subtotal: ${formatPrice(itemSubtotal)}\n\n`;
    });

    message += "--------------------------\n";
    message += "Subtotal do pedido: " + formatPrice(subtotal);
    return message;
}

checkoutButton?.addEventListener("click", () => {
    const summary = generateOrderSummary();
    alert(summary
        ? "Demonstração. Nenhum pedido foi enviado.\n\n" + summary
        : "Sua sacola está vazia.");
});
