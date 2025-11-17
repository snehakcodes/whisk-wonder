function addToCart(button) {
  const name = button.dataset.name;
  const price = parseFloat(button.dataset.price);
  const image = button.dataset.image;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingItem = cart.find(item => item.name === name);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name, image, price, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartPanel();
  showCart();
}

function updateCartPanel() {
  const container = document.querySelector(".cart-items");
  const subtotalElement = document.querySelector(".cart-subtotal");

  if (!container || !subtotalElement) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  container.innerHTML = "";
  let total = 0;

  cart.forEach((item, i) => {
    const itemTotal = parseFloat(item.price) * parseInt(item.quantity);
    total += itemTotal;

    const itemHTML = `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <p>${item.name}</p>
          <p>₹${parseFloat(item.price)} × ${parseInt(item.quantity)} = ₹${itemTotal.toFixed(2)}</p>
        </div>
        <div>
          <button onclick="changeQuantity(${i}, -1)">-</button>
          <button onclick="changeQuantity(${i}, 1)">+</button>
          <button onclick="removeItem(${i})">🗑</button>
        </div>
      </div>
    `;

    container.innerHTML += itemHTML;
  });

  subtotalElement.innerText = `Subtotal: ₹${total.toFixed(2)}`;
}

function changeQuantity(index, delta) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart[index]) {
    cart[index].quantity = Math.max(1, parseInt(cart[index].quantity) + delta);
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartPanel();
  }
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartPanel();
}

function showCart() {
  const cartDrawer = document.querySelector(".cart-drawer");
  if (cartDrawer) {
    cartDrawer.classList.add("show");
  }
}

function hideCart() {
  const cartDrawer = document.querySelector(".cart-drawer");
  if (cartDrawer) {
    cartDrawer.classList.remove("show");
  }
}

// Initialize the cart panel when the DOM is ready
document.addEventListener("DOMContentLoaded", updateCartPanel);