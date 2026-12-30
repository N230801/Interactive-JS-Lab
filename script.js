
"use strict";

// Food Menu and Cart

const gstRate = 0.05;

let cartItems = [];
let discountApplied = false;


// Add food to cart

function addToCart(name, price) {

    let existingItem = cartItems.find(function (item) {
        return item.name === name;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cartItems.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();
}


// Remove food from cart

function removeFromCart(name) {

    cartItems = cartItems.filter(function (item) {
        return item.name !== name;
    });

    displayCart();
}


// Calculate bill

function calculateBill() {

    let subtotal = 0;

    for (let item of cartItems) {
        subtotal += item.price * item.quantity;
    }

    let gst = subtotal * gstRate;

    let discount = discountApplied ? subtotal * 0.10 : 0;

    let finalTotal = subtotal + gst - discount;

    return {
        subtotal: subtotal,
        gst: gst,
        discount: discount,
        finalTotal: finalTotal
    };
}


// Display cart items

function displayCart() {

    let cart = document.getElementById("cart");

    cart.innerHTML = "";

    if (cartItems.length === 0) {

        cart.textContent = "Your cart is empty.";

    } else {

        for (let item of cartItems) {

            let itemDiv = document.createElement("div");

            itemDiv.className = "cart-item";

            let itemText = document.createElement("span");

            itemText.textContent =
                item.name + " - ₹" + item.price +
                " x " + item.quantity +
                " = ₹" + (item.price * item.quantity);

            let removeButton = document.createElement("button");

            removeButton.textContent = "Remove";

            removeButton.addEventListener("click", function () {
                removeFromCart(item.name);
            });

            itemDiv.appendChild(itemText);

            itemDiv.appendChild(removeButton);

            cart.appendChild(itemDiv);
        }
    }

    updateBill();
}


// Update bill

function updateBill() {

    let bill = calculateBill();

    document.getElementById("subtotal").textContent =
        bill.subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        bill.gst.toFixed(2);

    document.getElementById("discount").textContent =
        bill.discount.toFixed(2);

    document.getElementById("finalTotal").textContent =
        bill.finalTotal.toFixed(2);
}


// Add food using event delegation

document.getElementById("foodMenu").addEventListener("click", function (event) {

    if (event.target.classList.contains("addBtn")) {

        let name = event.target.dataset.name;

        let price = Number(event.target.dataset.price);

        addToCart(name, price);
    }

});


// Apply discount

document.getElementById("discountBtn").addEventListener("click", function () {

    if (cartItems.length === 0) {

        alert("Please add food items before applying discount.");

        return;
    }

    if (discountApplied) {

        alert("Discount has already been applied.");

        return;
    }

    discountApplied = true;

    updateBill();

    document.getElementById("orderResult").textContent =
        "10% discount applied successfully.";
});


// Clear cart

document.getElementById("clearCartBtn").addEventListener("click", function () {

    cartItems = [];

    discountApplied = false;

    displayCart();

    document.getElementById("orderResult").textContent =
        "Cart cleared successfully.";
});


// Place order

document.getElementById("orderBtn").addEventListener("click", function () {

    if (cartItems.length === 0) {

        alert("Your cart is empty. Please add food items.");

        return;
    }

    let bill = calculateBill();

    let confirmation = confirm(
        "Your final bill is ₹" + bill.finalTotal.toFixed(2) +
        ". Do you want to place your order?"
    );

    if (confirmation) {

        document.getElementById("orderResult").textContent =
            "Your order has been placed successfully! Total: ₹" +
            bill.finalTotal.toFixed(2);

        cartItems = [];

        discountApplied = false;

        displayCart();

    } else {

        document.getElementById("orderResult").textContent =
            "Order cancelled.";
    }
});


// Initial cart display

displayCart();
