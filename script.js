
const productList = document.getElementById("product-list");
const categoryButtons = document.querySelectorAll(".category-btn");

function displayProducts(productsToDisplay) {
  productList.innerHTML = "";

  if (productsToDisplay.length === 0) {
    productList.innerHTML = `
            <p class="no-products">No products found!</p>
        `;
    return;
  }

  productsToDisplay.forEach(product => {
    productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
  });
}

// ADD TO CART

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingProduct = cart.find(item => item.id === id);

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push({ id: id, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Product added to cart!");
}

// CATEGORY FILTER

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {

    categoryButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const selectedCategory = button.dataset.category;

    if (selectedCategory === "All") {
      displayProducts(products);
    } else {
      const filteredProducts = products.filter(product =>
        product.category === selectedCategory
      );

      displayProducts(filteredProducts);
    }
  });
});

// INITIAL PRODUCTS

displayProducts(products);
