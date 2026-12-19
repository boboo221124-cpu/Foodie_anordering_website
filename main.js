/* =====================================================
   main.js – shared helpers used by every page:
   settings, LocalStorage, formatting, layout, toast,
   and the homepage code.
   ===================================================== */

// ---------- Settings ----------
const STORAGE_KEYS = { cart: "foodie_cart", orders: "foodie_orders" };
const DELIVERY_FEE = 2.5;        // USD, standard delivery only
const MAX_QUANTITY = 20;         // most of one item in the cart
const DISCOUNT_MIN_SUBTOTAL = 30; // spend this much...
const DISCOUNT_RATE = 0.1;       // ...to get 10% off

// ---------- Small helpers ----------

// "../" on pages inside /pages, "" on the homepage.
function getRoot() {
  return document.body.dataset.root || "";
}

// 6.5 -> "$6.50"
function formatPrice(amount) {
  return "$" + Number(amount).toFixed(2);
}

// Round to 2 decimals to avoid floating-point surprises.
function roundMoney(amount) {
  return Math.round(amount * 100) / 100;
}

// Stops user text from being treated as HTML (safe to put inside innerHTML).
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function findProduct(id) {
  return PRODUCTS.find((product) => product.id === id);
}

// ---------- LocalStorage ----------

// Reads a list from LocalStorage. Returns [] if empty or damaged.
function loadList(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}

function saveList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch (error) {
    showToast("Could not save your data. Check browser storage settings.");
  }
}

// Cart is a list like: [{ id: 1, quantity: 2 }, ...]
function getCart() {
  // Keep only items whose product still exists and has a valid quantity.
  return loadList(STORAGE_KEYS.cart).filter(
    (item) => findProduct(item.id) && Number.isInteger(item.quantity) && item.quantity > 0
  );
}

function saveCart(cart) {
  saveList(STORAGE_KEYS.cart, cart);
  updateCartCount();
}

function getOrders() {
  return loadList(STORAGE_KEYS.orders);
}

function saveOrders(orders) {
  saveList(STORAGE_KEYS.orders, orders);
}

// ---------- Price calculation (used by cart AND checkout) ----------
function calculateTotals(cart, deliveryType) {
  let subtotal = 0;
  cart.forEach((item) => {
    subtotal += findProduct(item.id).price * item.quantity;
  });
  subtotal = roundMoney(subtotal);

  const discount = subtotal >= DISCOUNT_MIN_SUBTOTAL ? roundMoney(subtotal * DISCOUNT_RATE) : 0;
  const deliveryFee = cart.length > 0 && deliveryType === "standard" ? DELIVERY_FEE : 0;
  const total = roundMoney(subtotal - discount + deliveryFee);

  return { subtotal, discount, deliveryFee, total };
}

// ---------- Toast notification ----------
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// ---------- Cart counter in the navigation bar ----------
function updateCartCount() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = count;
  badge.hidden = count === 0;
}

// ---------- Product card (used on homepage and menu page) ----------
function createProductCard(product) {
  const fallback = getRoot() + "images/placeholder.svg";
  return `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy"
             onerror="this.onerror=null;this.src='${fallback}'">
        <span class="product-category">${product.category}</span>
      </div>
      <div class="product-body">
        <div class="product-title-row">
          <h3>${product.name}</h3>
          <span class="rating"><i class="fa-solid fa-star"></i> ${product.rating.toFixed(1)}</span>
        </div>
        <p class="product-description">${product.description}</p>
        <div class="product-footer">
          <span class="price">${formatPrice(product.price)}</span>
          <button type="button" class="btn btn-primary btn-small" data-add-id="${product.id}">
            <i class="fa-solid fa-plus"></i> Add to Cart
          </button>
        </div>
      </div>
    </article>`;
}

// ---------- Header and footer (written once, shown on every page) ----------
function renderLayout() {
  const root = getRoot();
  const page = document.body.dataset.page;
  const links = [
    { key: "home",   label: "Home",      href: root + "index.html" },
    { key: "menu",   label: "Menu",      href: root + "pages/menu.html" },
    { key: "orders", label: "My Orders", href: root + "pages/orders.html" }
  ];

  const linkHtml = links
    .map((link) => `<a href="${link.href}" class="${page === link.key ? "active" : ""}">${link.label}</a>`)
    .join("");

  document.getElementById("site-header").innerHTML = `
    <div class="container nav">
      <a href="${root}index.html" class="logo"><i class="fa-solid fa-utensils"></i> Foodie</a>
      <nav id="nav-links" class="nav-links" aria-label="Main navigation">
        ${linkHtml}
        <a href="${root}pages/cart.html" class="cart-link ${page === "cart" ? "active" : ""}">
          <i class="fa-solid fa-cart-shopping"></i> Cart
          <span id="cart-count" class="cart-count" hidden>0</span>
        </a>
      </nav>
      <button type="button" id="menu-toggle" class="menu-toggle" aria-label="Open menu" aria-expanded="false">
        <i class="fa-solid fa-bars"></i>
      </button>
    </div>`;

  document.getElementById("site-footer").innerHTML = `
    <div class="container footer-grid">
      <div>
        <h3 class="footer-logo"><i class="fa-solid fa-utensils"></i> Foodie</h3>
        <p>Foodie is a demo online food ordering website built for learning frontend development.</p>
      </div>
      <div>
        <h4>Contact</h4>
        <p><i class="fa-solid fa-location-dot"></i> 123 Market Street, Phnom Penh</p>
        <p><i class="fa-solid fa-phone"></i> +855 12 345 678</p>
        <p><i class="fa-solid fa-envelope"></i> hello@foodie.example</p>
      </div>
      <div>
        <h4>Follow us</h4>
        <div class="social">
          <a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
          <a href="#" aria-label="X"><i class="fa-brands fa-x-twitter"></i></a>
          <a href="#" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a>
        </div>
      </div>
    </div>
    <p class="copyright">&copy; ${new Date().getFullYear()} Foodie. All rights reserved. Student project.</p>`;

  // Mobile menu button
  const toggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  toggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen);
  });

  updateCartCount();
}

// ---------- Homepage only ----------
function initHomePage() {
  const categoryList = document.getElementById("category-list");
  if (!categoryList) return; // not the homepage

  // Category cards link to the menu with the category in the URL.
  categoryList.innerHTML = CATEGORIES.map(
    (cat) => `
      <a class="category-card" href="pages/menu.html?category=${encodeURIComponent(cat.name)}">
        <i class="fa-solid ${cat.icon}"></i>
        <span>${cat.name}</span>
      </a>`
  ).join("");

  // Popular products
  const popular = PRODUCTS.filter((product) => product.popular).slice(0, 6);
  document.getElementById("popular-list").innerHTML = popular.map(createProductCard).join("");

  // Search sends the visitor to the menu page with the search text.
  document.getElementById("home-search").addEventListener("submit", (event) => {
    event.preventDefault();
    const term = document.getElementById("home-search-input").value.trim();
    window.location.href = "pages/menu.html" + (term ? "?search=" + encodeURIComponent(term) : "");
  });
}

// ---------- Start ----------
renderLayout();
initHomePage();
