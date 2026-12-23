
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

