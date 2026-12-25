
import { products } from "./data/products.js";

// Elementos do HTML
const productGrid = document.getElementById("catalog-product-grid");
const catalogEmpty = document.getElementById("catalog-empty");
const sortSelect = document.getElementById("sort-products");
const catalogResults = document.querySelector(".catalog-results");
const categoryLinks = document.querySelectorAll(".catalog-categories a");

// Verifica os elementos necessários
if (!productGrid || !catalogEmpty || !sortSelect || !catalogResults) {
    console.error("Não foi possível encontrar todos os elementos do catálogo.");
} else {

    // Formatação de preços
    function formatPrice(price) {
        return price.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    // Exibição dos produtos
    function renderProducts(productsList) {

        productGrid.innerHTML = "";

        // Verifica se existem produtos
        if (productsList.length === 0) {
            catalogEmpty.hidden = false;
            catalogResults.textContent = "Nenhum produto encontrado";
            return;
        }

        catalogEmpty.hidden = true;

        // Atualiza a quantidade de produtos
        catalogResults.textContent =
            `${productsList.length} ${
                productsList.length === 1
                    ? "produto encontrado"
                    : "produtos encontrados"
            }`;

        // Percorre a lista de produtos
        productsList.forEach(product => {

            const productCard = document.createElement("article");
            productCard.classList.add("product-card");

            const productLink = document.createElement("a");
            productLink.classList.add("product-card-link");
            productLink.href =
                `produto.html?id=${encodeURIComponent(product.id)}`;

            const imageContainer = document.createElement("div");
            imageContainer.classList.add("product-card-image");

            const image = document.createElement("img");
            image.src = product.image;
            image.alt = product.name;
            image.loading = "lazy";
            image.decoding = "async";

            const productInfo = document.createElement("div");
            productInfo.classList.add("product-card-info");

            const productName = document.createElement("h3");
            productName.textContent = product.name;

            const productPrice = document.createElement("p");
            productPrice.classList.add("product-card-price");
            productPrice.textContent = formatPrice(product.price);

            // Organiza os elementos do cartão
            imageContainer.appendChild(image);

            productInfo.appendChild(productName);
            productInfo.appendChild(productPrice);

            productLink.appendChild(imageContainer);
            productLink.appendChild(productInfo);

            productCard.appendChild(productLink);

            productGrid.appendChild(productCard);

        });
    }

    // Filtro por categoria
    function filterByCategory(category) {

        if (category === "todas") {
            return products;
        }

        return products.filter(product => product.category === category);
    }

    // Ordenação dos produtos
    function sortProducts(productsList, order) {

        const sortedProducts = [...productsList];

        switch (order) {

            case "nome":
                sortedProducts.sort((a, b) =>
                    a.name.localeCompare(b.name, "pt-BR")
                );
                break;

            case "menor-preco":
                sortedProducts.sort((a, b) => a.price - b.price);
                break;

            case "maior-preco":
                sortedProducts.sort((a, b) => b.price - a.price);
                break;

        }

        return sortedProducts;
    }

    // Identifica a categoria selecionada na URL
    const urlParams = new URLSearchParams(window.location.search);

    const selectedCategory = urlParams.get("categoria") || "todas";

    // Categorias existentes
    const validCategories = [
        "todas",
        "aneis",
        "colares",
        "brincos",
        "pulseiras"
    ];

    // Valida a categoria recebida
    const activeCategory = validCategories.includes(selectedCategory)
        ? selectedCategory
        : "todas";

    // Atualiza a categoria selecionada visualmente
    categoryLinks.forEach(link => {

        const linkUrl = new URL(link.href);
        const linkCategory =
            linkUrl.searchParams.get("categoria") || "todas";

        if (linkCategory === activeCategory) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }

    });

    // Lista inicial de produtos
    let filteredProducts = filterByCategory(activeCategory);

    // Evento de ordenação
    sortSelect.addEventListener("change", () => {

        const sortedProducts = sortProducts(
            filteredProducts,
            sortSelect.value
        );

        renderProducts(sortedProducts);

    });

    // Exibe os produtos ao carregar a página
    renderProducts(filteredProducts);

}
