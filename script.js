
"use strict";

// MODULE 1: VARIABLES AND SCOPE

var collegeName = "Campus Canteen";
let studentCount = 100;
const gstRate = 0.05;

document.getElementById("scopeBtn").addEventListener("click", function () {
    let localMessage = "This is a block scope variable.";

    document.getElementById("scopeResult").textContent =
        "College: " + collegeName +
        " | Students: " + studentCount +
        " | GST: " + (gstRate * 100) + "% | " + localMessage;
});


// MODULE 2: FUNCTIONS

function greetStudent(name = "Student") {
    return "Welcome " + name + "!";
}

const addNumbers = (a, b) => {
    return a + b;
};

function calculateTotal(...prices) {
    let total = 0;

    for (let price of prices) {
        total += price;
    }

    return total;
}

function executeCallback(callback) {
    return callback("JavaScript");
}

function factorial(number) {
    if (number <= 1) {
        return 1;
    }

    return number * factorial(number - 1);
}

document.getElementById("welcomeBtn").addEventListener("click", function () {
    document.getElementById("welcomeMessage").textContent =
        greetStudent("Student");
});

document.getElementById("normalFunctionBtn").addEventListener("click", function () {
    document.getElementById("functionResult").textContent =
        greetStudent("Student");
});

document.getElementById("arrowFunctionBtn").addEventListener("click", function () {
    document.getElementById("functionResult").textContent =
        "Addition of 20 and 30 = " + addNumbers(20, 30);
});

document.getElementById("callbackBtn").addEventListener("click", function () {
    let result = executeCallback(function (name) {
        return "Welcome to " + name;
    });

    document.getElementById("functionResult").textContent = result;
});

document.getElementById("recursionBtn").addEventListener("click", function () {
    document.getElementById("functionResult").textContent =
        "Factorial of 5 = " + factorial(5);
});


// MODULE 3: EVENTS AND EVENT HANDLING

let clickCount = 0;

document.getElementById("clickBtn").addEventListener("click", function () {
    clickCount++;

    document.getElementById("mouseResult").textContent =
        "Button clicked " + clickCount + " times.";
});

document.getElementById("doubleClickBtn").addEventListener("dblclick", function () {
    document.getElementById("mouseResult").textContent =
        "Double click event successfully triggered.";
});

document.getElementById("keyboardInput").addEventListener("keyup", function (event) {
    document.getElementById("keyboardResult").textContent =
        "You typed: " + event.target.value;
});

document.getElementById("studentForm").addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("studentName").value.trim();

    if (name === "") {
        document.getElementById("formResult").textContent =
            "Please enter your name.";
    } else {
        document.getElementById("formResult").textContent =
            "Hello " + name + "! Form submitted successfully.";
    }
});

let focusInput = document.getElementById("focusInput");

focusInput.addEventListener("focus", function () {
    document.getElementById("focusResult").textContent =
        "Input field is focused.";
});

focusInput.addEventListener("blur", function () {
    document.getElementById("focusResult").textContent =
        "Input field lost focus.";
});


// MODULE 4: EVENT TRIGGERS

let hoverButton = document.getElementById("hoverBtn");

hoverButton.addEventListener("mouseenter", function () {
    document.getElementById("hoverResult").textContent =
        "Mouse entered the button.";
});

hoverButton.addEventListener("mouseleave", function () {
    document.getElementById("hoverResult").textContent =
        "Mouse left the button.";
});

document.getElementById("changeBtn").addEventListener("click", function () {
    document.body.classList.toggle("changed-background");
});

window.addEventListener("resize", function () {
    document.getElementById("resizeResult").textContent =
        "Window width: " + window.innerWidth + " pixels.";
});

window.addEventListener("scroll", function () {
    document.getElementById("scrollResult").textContent =
        "You have scrolled " + Math.round(window.scrollY) + " pixels.";
});


// MODULE 5: POPUP BOXES

document.getElementById("alertBtn").addEventListener("click", function () {
    alert("Welcome to Campus Canteen!");
});

document.getElementById("confirmBtn").addEventListener("click", function () {
    let answer = confirm("Do you want to continue?");

    if (answer) {
        document.getElementById("popupResult").textContent =
            "You selected OK.";
    } else {
        document.getElementById("popupResult").textContent =
            "You selected Cancel.";
    }
});

document.getElementById("promptBtn").addEventListener("click", function () {
    let name = prompt("Enter your name:");

    if (name !== null && name.trim() !== "") {
        document.getElementById("popupResult").textContent =
            "Hello " + name.trim() + "!";
    } else {
        document.getElementById("popupResult").textContent =
            "Please enter a valid name.";
    }
});


// FOOD MENU AND SHOPPING CART

let cartItems = [];
let discountApplied = false;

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

function removeFromCart(name) {
    cartItems = cartItems.filter(function (item) {
        return item.name !== name;
    });

    displayCart();
}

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


// ADD FOOD USING EVENT DELEGATION

document.getElementById("foodMenu").addEventListener("click", function (event) {
    if (event.target.classList.contains("addBtn")) {
        let name = event.target.dataset.name;
        let price = Number(event.target.dataset.price);

        addToCart(name, price);
    }
});


// APPLY DISCOUNT

document.getElementById("discountBtn").addEventListener("click", function () {
    if (cartItems.length === 0) {
        alert("Please add food items before applying discount.");
        return;
    }

    discountApplied = true;
    updateBill();

    document.getElementById("orderResult").textContent =
        "10% discount applied successfully.";
});


// CLEAR CART

document.getElementById("clearCartBtn").addEventListener("click", function () {
    cartItems = [];
    discountApplied = false;

    displayCart();

    document.getElementById("orderResult").textContent =
        "Cart cleared successfully.";
});


// PLACE ORDER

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


// INITIAL CART DISPLAY

displayCart();
