
// GET CART DATA
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");
const checkoutForm = document.getElementById("checkout-form");

// DISPLAY ORDER SUMMARY
function displayCheckout() {

    let total = 0;

    if (cart.length === 0) {
        checkoutItems.innerHTML = "<p>Your cart is empty!</p>";
        checkoutTotal.innerText = "₹0";
        checkoutForm.querySelector("button").disabled = true;
        return;
    }

    checkoutItems.innerHTML = "";

    cart.forEach(item => {

        const product = products.find(p => p.id === item.id);

        if (!product) return;

        total += product.price * item.quantity;

        checkoutItems.innerHTML += `
            <div class="summary-line">
                <span>${product.name} × ${item.quantity}</span>
                <span>₹${product.price * item.quantity}</span>
            </div>
        `;
    });

    checkoutTotal.innerText = "₹" + total;
}

// PLACE ORDER
checkoutForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const customerName = document.getElementById("full-name").value;

    localStorage.setItem("customerName", customerName);

    localStorage.removeItem("cart");

    window.location.href = "thankyou.html";
});

// INITIAL DISPLAY
displayCheckout();
