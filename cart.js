
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = `
      <div class="empty-cart">
        <h2>Your cart is empty!</h2>
        <a href="index.html">Continue Shopping</a>
      </div>
    `;
        cartTotal.innerText = "Total: ₹0";
        return;
    }

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return;

        total += product.price * item.quantity;

        cartItems.innerHTML += `
      <div class="cart-item">

        <img src="${product.image}" alt="${product.name}">

        <div class="cart-product-info">
          <h3>${product.name}</h3>
          <p>₹${product.price}</p>
          <p>Quantity: ${item.quantity}</p>
        </div>

        <div class="cart-actions">
          <button onclick="changeQuantity(${item.id}, 1)">+</button>
          <button onclick="changeQuantity(${item.id}, -1)">−</button>
          <button onclick="removeProduct(${item.id})">Remove</button>
        </div>

      </div>
    `;
    });

    cartTotal.innerText = "Total: ₹" + total;
}

function changeQuantity(id, change) {
    const item = cart.find(p => p.id === id);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeProduct(id);
        return;
    }

    saveCart();
}

function removeProduct(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

displayCart();
