/* =====================================================
   cart.js – cart actions (add, increase, decrease, remove)
   and the Shopping Cart page. Loaded on every page that
   has "Add to Cart" buttons or the cart itself.
   ===================================================== */

// ---------- Cart actions ----------
function addToCart(productId) {
  const product = findProduct(productId);
  if (!product) return;

  const cart = getCart();
  const item = cart.find((entry) => entry.id === productId);

  if (item) {
    if (item.quantity >= MAX_QUANTITY) {
      showToast("Maximum " + MAX_QUANTITY + " of each item per order.");
      return;
    }
    item.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart(cart);
  showToast(product.name + " added to cart");
}

// change is +1 or -1. Quantity always stays between 1 and MAX_QUANTITY.
function changeQuantity(productId, change) {
  const cart = getCart();
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;

  const newQuantity = item.quantity + change;
  if (newQuantity < 1 || newQuantity > MAX_QUANTITY) return;

  item.quantity = newQuantity;
  saveCart(cart);
}

function removeFromCart(productId) {
  saveCart(getCart().filter((entry) => entry.id !== productId));
}

// ---------- Click handling for the whole page ----------
document.addEventListener("click", (event) => {
  // "Add to Cart" buttons (homepage and menu)
  const addButton = event.target.closest("[data-add-id]");
  if (addButton) {
    addToCart(Number(addButton.dataset.addId));
    return;
  }

  // Cart page buttons: +, -, remove
  const cartButton = event.target.closest("[data-cart-action]");
  if (cartButton) {
    const id = Number(cartButton.dataset.id);
    const action = cartButton.dataset.cartAction;
    if (action === "increase") changeQuantity(id, 1);
    if (action === "decrease") changeQuantity(id, -1);
    if (action === "remove") removeFromCart(id);
    renderCartPage(); // update the page without reloading
  }
});

// ---------- Cart page ----------
function renderCartPage() {
  const itemsBox = document.getElementById("cart-items");
  const summaryBox = document.getElementById("cart-summary");
  if (!itemsBox || !summaryBox) return; // not the cart page

  const cart = getCart();

  // Empty cart message
  if (cart.length === 0) {
    itemsBox.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-cart-shopping"></i>
        <h2>Your cart is empty</h2>
        <p>Looks like you have not added any food yet.</p>
        <a href="menu.html" class="btn btn-primary">Browse the menu</a>
      </div>`;
    summaryBox.hidden = true;
    return;
  }

  summaryBox.hidden = false;
  const fallback = getRoot() + "images/placeholder.svg";

  itemsBox.innerHTML = cart
    .map((item) => {
      const product = findProduct(item.id);
      return `
        <article class="cart-item">
          <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='${fallback}'">
          <div class="cart-item-info">
            <h3>${product.name}</h3>
            <p class="unit-price">${formatPrice(product.price)} each</p>
          </div>
          <div class="quantity-control" aria-label="Quantity for ${product.name}">
            <button type="button" data-cart-action="decrease" data-id="${product.id}" aria-label="Decrease quantity" ${item.quantity <= 1 ? "disabled" : ""}>
              <i class="fa-solid fa-minus"></i>
            </button>
            <span>${item.quantity}</span>
            <button type="button" data-cart-action="increase" data-id="${product.id}" aria-label="Increase quantity" ${item.quantity >= MAX_QUANTITY ? "disabled" : ""}>
              <i class="fa-solid fa-plus"></i>
            </button>
          </div>
          <p class="line-total">${formatPrice(product.price * item.quantity)}</p>
          <button type="button" class="remove-btn" data-cart-action="remove" data-id="${product.id}" aria-label="Remove ${product.name}">
            <i class="fa-solid fa-trash"></i>
          </button>
        </article>`;
    })
    .join("");

  // Totals (delivery fee is added at checkout, so we pass "pickup" here)
  const totals = calculateTotals(cart, "pickup");
  const discountRow = totals.discount > 0
    ? `<div class="summary-row discount"><span>Discount (10%)</span><span>-${formatPrice(totals.discount)}</span></div>`
    : `<p class="notice">Spend ${formatPrice(DISCOUNT_MIN_SUBTOTAL - totals.subtotal)} more to get 10% off.</p>`;

  summaryBox.innerHTML = `
    <h2>Order total</h2>
    <div class="summary-row"><span>Subtotal</span><span>${formatPrice(totals.subtotal)}</span></div>
    ${discountRow}
    <div class="summary-row total"><span>Total</span><span>${formatPrice(totals.total)}</span></div>
    <p class="small-text">Delivery fee is calculated at checkout.</p>
    <a href="checkout.html" class="btn btn-primary btn-block">Proceed to Checkout</a>
    <a href="menu.html" class="btn btn-outline btn-block">Continue Shopping</a>`;
}

renderCartPage();
