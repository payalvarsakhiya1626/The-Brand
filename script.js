document.addEventListener("DOMContentLoaded", function () {

    // Search
    const searchInput = document.getElementById("search");

    if (searchInput) {
        searchInput.addEventListener("keydown", function (event) {

            if (event.key === "Enter") {

                let searchValue = searchInput.value.toLowerCase().trim();

                if (
                    searchValue.includes("men") ||
                    searchValue.includes("man") ||
                    searchValue.includes("shirt") ||
                    searchValue.includes("hoodie") ||
                    searchValue.includes("jacket") ||
                    searchValue.includes("jeans") ||
                    searchValue.includes("blazer")
                ) {
                    window.location.href = "man.html";
                    return;
                }

                if (
                    searchValue.includes("women") ||
                    searchValue.includes("woman") ||
                    searchValue.includes("dress") ||
                    searchValue.includes("kurti") ||
                    searchValue.includes("top") ||
                    searchValue.includes("fashion")
                ) {
                    window.location.href = "woman.html";
                    return;
                }

                if (
                    searchValue.includes("shop") ||
                    searchValue.includes("all")
                ) {
                    window.location.href = "shop.html";
                    return;
                }

                alert("Product not found!");
            }
        });
    }

    // Cart Data
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Cart Count
    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.innerText = cart.length;
    }

    // Add To Cart
    const buttons = document.querySelectorAll(".add-cart");

    buttons.forEach((button) => {

        button.addEventListener("click", () => {

            const card = button.closest(".card");

            if (!card) return;

            const name = card.querySelector("h3").innerText;
            const price = card.querySelector(".price").innerText;
            const image = card.querySelector("img").src;

            cart.push({
                name,
                price,
                image
            });

            localStorage.setItem("cart", JSON.stringify(cart));

            if (cartCount) {
                cartCount.innerText = cart.length;
            }
            const toast = document.getElementById("toast");

toast.classList.add("show");

setTimeout(() => {
    toast.classList.remove("show");
}, 2000);
        });

    });
    const container = document.getElementById("cart-items");

if (container) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    displayCart();

    function displayCart() {

        container.innerHTML = "";

        if (cart.length === 0) {
            container.innerHTML =
                "<h2 class='empty-cart'>Cart is Empty 🛒</h2>";
            return;
        }

        cart.forEach((item, index) => {

            container.innerHTML += `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div>
                        <h3>${item.name}</h3>
                        <p>${item.price}</p>

                        <button class="remove-btn"
                            onclick="removeItem(${index})">
                            Remove ❌
                        </button>
                    </div>
                </div>
            `;
        });
    }

    window.removeItem = function(index) {

        cart.splice(index, 1);

        localStorage.setItem("cart", JSON.stringify(cart));

        displayCart();
    };
}});

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if(menuToggle && navMenu){

    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });

}


// Checkout Page
const checkoutForm = document.getElementById("checkout-form");

if(checkoutForm)
checkoutForm.addEventListener("submit", function(e){

    e.preventDefault();

    let orders =
        JSON.parse(localStorage.getItem("orders")) || [];

    let product =
        JSON.parse(localStorage.getItem("buyNowProduct"));

    if(product){
        orders.push(product);
        localStorage.setItem(
            "orders",
            JSON.stringify(orders)
        );
    }

    window.location.href = "success.html";

});


const buyButtons = document.querySelectorAll(".buy-now");

buyButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const card = button.closest(".card");

        const product = {
            name: card.querySelector("h3").innerText,
            price: card.querySelector(".price").innerText,
            image: card.querySelector("img").src
        };

        localStorage.setItem(
            "buyNowProduct",
            JSON.stringify(product)
        );

        window.location.href = "checkout.html";
    });

});

// Hero Slider

const slides = document.querySelectorAll(".slide");

if(slides.length > 0){

    let currentSlide = 0;

    setInterval(() => {

        slides[currentSlide].classList.remove("active");

        currentSlide++;

        if(currentSlide >= slides.length){
            currentSlide = 0;
        }

        slides[currentSlide].classList.add("active");

    }, 4000);

}

// Contact Form

const contactForm = document.getElementById("contact-form");

if(contactForm){

    contactForm.addEventListener("submit", function(e){

        e.preventDefault();

        alert("✅ Message Sent Successfully!");

        contactForm.reset();

    });

}


const searchInput = document.getElementById("search");
const suggestionsBox = document.getElementById("suggestions");

if(searchInput && suggestionsBox){

    const products = [
        "Luxury Collection",
        "Premium Hoodie",
        "Leather Jacket",
        "Streetwear Shirt",
        "Denim Jeans",
        "Summer Dress",
        "Women Jacket",
        "Men Hoodie"
    ];

    searchInput.addEventListener("input", () => {

        const value = searchInput.value.toLowerCase();

        suggestionsBox.innerHTML = "";

        if(value === "") return;

        const filtered = products.filter(product =>
            product.toLowerCase().includes(value)
        );

        filtered.forEach(product => {

            const div = document.createElement("div");

            div.classList.add("suggestion-item");

            div.innerText = product;

            div.addEventListener("click", () => {
                searchInput.value = product;
                suggestionsBox.innerHTML = "";
            });

            suggestionsBox.appendChild(div);

        });

    });

}


const ordersContainer =
    document.getElementById("orders-container");

if(ordersContainer){

    let orders =
        JSON.parse(localStorage.getItem("orders")) || [];

    if(orders.length === 0){

        ordersContainer.innerHTML =
        "<h2 class='empty-cart'>No Orders Yet 📦</h2>";

    }else{

        orders.forEach(order => {

            ordersContainer.innerHTML += `
                <div class="cart-item">
                    <img src="${order.image}">
                    <div>
                        <h3>${order.name}</h3>
                        <p>${order.price}</p>
                    </div>
                </div>
            `;

        });

    }

}