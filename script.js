"use strict";

const gstRate = 0.05;
let cartItems = [];
let discountApplied = false;

// Subtle GSAP entrance for the Baahubali logo & food cards
window.addEventListener("DOMContentLoaded", () => {
    if (window.gsap) {
        gsap.from(".logo-wrap", { y: -20, opacity: 0, duration: 0.8, ease: "power2.out" });
        gsap.from(".food-card", { y: 20, opacity: 0, duration: 0.5, stagger: 0.08, ease: "power2.out" });
    }
});

function addToCart(name, price) {
    const existing = cartItems.find((item) => item.name === name);
    existing ? existing.quantity++ : cartItems.push({ name, price, quantity: 1 });
    displayCart();
}

function removeFromCart(name) {
    cartItems = cartItems.filter((item) => item.name !== name);
    displayCart();
}

function calculateBill() {
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const gst = subtotal * gstRate;
    const discount = discountApplied ? subtotal * 0.10 : 0;
    return { subtotal, gst, discount, finalTotal: subtotal + gst - discount };
}

function displayCart() {
    const cart = document.getElementById("cartItems");
    const count = document.getElementById("cartCount");
    cart.innerHTML = "";

    if (cartItems.length === 0) {
        cart.textContent = "Your cart is empty.";
    } else {
        cartItems.forEach((item) => {
            const row = document.createElement("div");
            row.className = "cart-item";
            row.innerHTML = `<span>${item.name} — ₹${item.price} × ${item.quantity} = ₹${item.price * item.quantity}</span>`;

            const btn = document.createElement("button");
            btn.textContent = "Remove";
            btn.onclick = () => removeFromCart(item.name);
            row.appendChild(btn);
            cart.appendChild(row);
        });
    }

    count.textContent = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    updateBill();
}

function updateBill() {
    const bill = calculateBill();
    document.getElementById("subtotal").textContent = bill.subtotal.toFixed(2);
    document.getElementById("gst").textContent = bill.gst.toFixed(2);
    document.getElementById("discount").textContent = bill.discount.toFixed(2);
    document.getElementById("finalTotal").textContent = bill.finalTotal.toFixed(2);
}

document.getElementById("foodMenu").addEventListener("click", (e) => {
    if (!e.target.classList.contains("addBtn")) return;
    addToCart(e.target.dataset.name, Number(e.target.dataset.price));
});

document.getElementById("discountBtn").addEventListener("click", () => {
    if (!cartItems.length) return Swal.fire("Empty Cart", "Add some food first!", "info");
    if (discountApplied) return Swal.fire("Already Applied", "10% Royal Discount is active.", "warning");
    discountApplied = true;
    updateBill();
    document.getElementById("orderResult").textContent = "10% Royal Discount applied!";
});

document.getElementById("clearCartBtn").addEventListener("click", () => {
    cartItems = [];
    discountApplied = false;
    displayCart();
    document.getElementById("orderResult").textContent = "Cart cleared.";
});

document.getElementById("orderBtn").addEventListener("click", async () => {
    if (!cartItems.length) return Swal.fire("Empty Cart", "Please add food items first.", "info");

    const { finalTotal } = calculateBill();
    const res = await Swal.fire({
        title: "Confirm Royal Feast?",
        text: `Final Bill: ₹${finalTotal.toFixed(2)}`,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#B93822",
        confirmButtonText: "Place Order"
    });

    if (res.isConfirmed) {
        if (window.confetti) confetti({ particleCount: 90, spread: 70, colors: ["#DFA22A", "#B93822", "#FDF5E6"] });
        document.getElementById("orderResult").textContent = `Order placed! Total: ₹${finalTotal.toFixed(2)} — Jai Mahishmati!`;
        cartItems = [];
        discountApplied = false;
        displayCart();
    }
});

displayCart();