
let cartCount = 0;

    
// Realistic skincare product images
function getProductImage(id) {

    const images = {
        1: "/images/vitamin-c-serum.jpg",
        2: "/images/face-wash.jpg",
        3: "/images/moisturizer.jpg",
        4: "/images/sunscreen.jpg"
    };

    return images[id] || "";
}


// Load products from Spring Boot REST API
async function loadProducts() {

    const productList = document.getElementById("product-list");

    try {

        const response = await fetch("/api/products");

        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        const products = await response.json();

        productList.innerHTML = "";

        products.forEach(product => {

            const card = document.createElement("div");
            card.className = "product-card";

            const image = document.createElement("img");
            image.className = "product-image";
            image.src = getProductImage(product.id);
            image.alt = product.name;

            const name = document.createElement("h3");
            name.textContent = product.name;

            const description = document.createElement("p");
            description.textContent = product.description;

            const price = document.createElement("div");
            price.className = "price";
            price.textContent = "Rs. " + product.price;

            const button = document.createElement("button");
            button.className = "add-button";
            button.textContent = "Add to Cart";

            button.addEventListener("click", function () {

                cartCount++;

                document.getElementById("cart-count").textContent = cartCount;

                button.textContent = "Added!";

                setTimeout(() => {
                    button.textContent = "Add to Cart";
                }, 800);
            });

            card.appendChild(image);
            card.appendChild(name);
            card.appendChild(description);
            card.appendChild(price);
            card.appendChild(button);

            productList.appendChild(card);
        });

    } catch (error) {

        productList.textContent = "Unable to load products. Please try again.";
        console.error(error);
    }
}

loadProducts();
