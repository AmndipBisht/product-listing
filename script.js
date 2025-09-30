let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartBadge = document.getElementById("cart-count");

// Update cart badge
function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartBadge.textContent = `Cart (${totalItems})`;
}

// Add product to cart
function addToCart(product) {
  const existing = cart.find(p => p.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Load products
async function loadProducts() {
  const res = await fetch("https://fakestoreapi.com/products");
  const products = await res.json();
  const productGrid = document.getElementById("product-grid");

  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "border rounded-lg p-4 bg-white shadow hover:shadow-lg transition";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.title}" 
           class="h-40 w-full object-contain mb-3">
      <h2 class="text-sm font-semibold line-clamp-2">${p.title}</h2>
      <p class="text-gray-600 font-medium mb-2">€${p.price}</p>
      <button class="mt-2 w-full bg-green-500 text-white py-2 rounded">
        Add to Cart
      </button>
    `;

    const button = card.querySelector("button");
    button.addEventListener("click", () => addToCart(p));

    productGrid.appendChild(card);
  });

  updateCartCount();
}

loadProducts();
