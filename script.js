
let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    updateCart();
}

function updateCart() {
    document.getElementById("cart-count").innerText = cart.length;
    document.getElementById("total-price").innerText = "₱" + total.toFixed(2);

    const cartItems = document.getElementById("cart-items");
    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        cartItems.innerHTML += `
            <li>
                <span>${item.name}<br>₱${item.price.toFixed(2)}</span>
                <button type="button" onclick="removeItem(${index})">Remove</button>
            </li>
        `;
    });
}

function removeItem(index) {
    total -= cart[index].price;
    cart.splice(index, 1);
    updateCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping at Aeris!\nTotal: ₱" + total.toFixed(2));
    cart = [];
    total = 0;
    updateCart();
}

document.querySelectorAll(".add-button").forEach(button => {
    button.addEventListener("click", () => {
        addToCart(button.dataset.name, Number(button.dataset.price));
        openCart();
    });
});

document.querySelectorAll(".wishlist").forEach(button => {
    button.addEventListener("click", () => {
        button.textContent = button.textContent === "♡" ? "♥" : "♡";
    });
});

const drawer = document.getElementById("cart-drawer");
const overlay = document.querySelector(".cart-overlay");

function openCart() {
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    overlay.classList.add("open");
}

function closeCart() {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    overlay.classList.remove("open");
}

document.querySelectorAll(".cart-link").forEach(button => {
    button.addEventListener("click", openCart);
});

document.querySelector(".cart-close").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

const searchToggle = document.getElementById("search-toggle");
const searchBar = document.getElementById("search-form");

searchToggle.addEventListener("click", () => {
    searchBar.classList.toggle("open");
    document.getElementById("search").focus();
});

document.getElementById("search").addEventListener("input", event => {
    const query = event.target.value.toLowerCase();

    document.querySelectorAll(".product-card").forEach(card => {
        const name = card.querySelector("h3").textContent.toLowerCase();
        card.style.display = name.includes(query) ? "" : "none";
    });
});

document.querySelector(".menu-button").addEventListener("click", () => {
    document.querySelector(".main-nav").classList.toggle("open");
});

document.querySelector(".newsletter form").addEventListener("submit", event => {
    event.preventDefault();
    event.target.reset();
    alert("Thank you for subscribing!");
});
