
function exploreScope() {

    // Global scope
    const canteen = "Campus Canteen";

    function displayCanteen() {
        console.log("Global Scope:", canteen);
    }

    // Function scope
    function calculateBill() {
        let total = 500;
        console.log("Function Scope:", total);
    }

    // Block scope
    if (true) {
        let discount = 50;
        const gst = 5;

        console.log("Block Scope - Discount:", discount);
        console.log("Block Scope - GST:", gst);
    }

    // Lexical scope
    function cart() {
        let amount = 1000;

        function displayTotal() {
            console.log("Lexical Scope:", amount);
        }

        displayTotal();
    }

    displayCanteen();
    calculateBill();
    cart();
}

// Button event
document.getElementById("scopeBtn").addEventListener("click", function() {
    exploreScope();
});


function welcome() {
    console.log("Welcome to Campus Canteen");
}
welcome();


const add = function() {
    console.log(10 + 20);
};
add();


setTimeout(function() {
    console.log("Anonymous Function Executed");
}, 2000);


const multiply = (a, b) => {
    return a * b;
};
console.log(multiply(5, 4));


(function() {
    console.log("IIFE Executed");
})();


function display(name, age) {
    console.log("Name:", name);
    console.log("Age:", age);
}
display("Althaf", 20);


function square(n) {
    return n * n;
}
let result = square(5);
console.log("Square:", result);


function greet(name = "Student") {
    console.log("Hello", name);
}
greet();
greet("Althaf");


function total(...numbers) {
    let sum = 0;

    for (let num of numbers) {
        sum += num;
    }

    return sum;
}
console.log("Total:", total(10, 20, 30, 40));


function displayMessage(name, callback) {
    console.log("Welcome", name);
    callback();
}

function message() {
    console.log("Enjoy your food!");
}
displayMessage("Althaf", message);


let college = "ABC College";

function showCollege() {
    console.log(college);
}
showCollege();


function showAge() {
    var age = 20;
    console.log(age);
}
showAge();


if (true) {
    let x = 10;
    const y = 20;

    console.log(x);
    console.log(y);
}


function count(n) {
    if (n === 0) {
        return;
    }

    console.log(n);
    count(n - 1);
}
count(5);


show();

function show() {
    console.log("Function Hoisting Example");
}


function calculatePrice(price, quantity) {
    return price * quantity;
}
console.log(calculatePrice(100, 2));


let cart = [];

function addToCart(food) {
    cart.push(food);
    console.log(food + " added to cart");
}

addToCart("Burger");
addToCart("Pizza");

console.log(cart);


function calculateBill(price, quantity) {
    let subtotal = price * quantity;
    let gst = subtotal * 0.05;
    let finalAmount = subtotal + gst;

    return finalAmount;
}
console.log(calculateBill(100, 2));


const discount = (amount, percentage) => {
    return amount - (amount * percentage / 100);
};
console.log(discount(500, 10));


function placeOrder() {
    let choice = confirm("Do you want to place your order?");

    if (choice) {
        alert("Your order has been placed!");
    } else {
        alert("Order cancelled");
    }
}

placeOrder();


