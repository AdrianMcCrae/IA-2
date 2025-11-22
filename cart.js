// -------------------------
// CART FUNCTIONS
// -------------------------

// Make functions global so HTML onclick can access them
window.addToCart = function(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let item = cart.find(i => i.name === name);
    if (item) {
        item.quantity++;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart!");
}

// Remove an item
window.removeFromCart = function(name) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(item => item.name !== name);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCartPage();
}

// Change quantity
window.changeQuantity = function(name, delta) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let item = cart.find(i => i.name === name);
    if (item) {
        item.quantity += delta;
        if (item.quantity < 1) item.quantity = 1;
        localStorage.setItem("cart", JSON.stringify(cart));
        loadCartPage();
    }
}

// Load cart page
window.loadCartPage = function() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const tbody = document.querySelector("#cartTable tbody");
    tbody.innerHTML = "";

    let subtotal = 0;

    cart.forEach(item => {
        let sub = item.price * item.quantity;
        subtotal += sub;

        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.name}</td>
            <td>$${item.price.toFixed(2)}</td>
            <td>
                <button onclick="changeQuantity('${item.name}', -1)">-</button>
                ${item.quantity}
                <button onclick="changeQuantity('${item.name}', 1)">+</button>
            </td>
            <td>$${sub.toFixed(2)}</td>
            <td><button onclick="removeFromCart('${item.name}')">Remove</button></td>
        `;
        tbody.appendChild(row);
    });

    let discount = subtotal * 0.05;
    let tax = (subtotal - discount) * 0.15;
    let total = subtotal - discount + tax;

    document.getElementById("subtotal").textContent = "$" + subtotal.toFixed(2);
    document.getElementById("discount").textContent = "$" + discount.toFixed(2);
    document.getElementById("tax").textContent = "$" + tax.toFixed(2);
    document.getElementById("total").textContent = "$" + total.toFixed(2);
}

// Auto-load Cart page
if (window.location.pathname.includes("Cart.html")) {
    document.addEventListener("DOMContentLoaded", loadCartPage);
}

