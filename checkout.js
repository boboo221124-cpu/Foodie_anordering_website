/* =====================================================
   checkout.js – Checkout page: summary, validation,
   saving the order, clearing the cart.
   ===================================================== */

const checkoutForm = document.getElementById("checkout-form");
const summaryBox = document.getElementById("checkout-summary");
const addressGroup = document.getElementById("address-group");
const onlineNote = document.getElementById("online-note");

// Shortcut: get a form field by its id (fullName, phone, email, address, notes)
function getField(id) {
  return document.getElementById(id);
}

// Which delivery option is selected? "standard" or "pickup"
function getDeliveryType() {
  return checkoutForm.querySelector('input[name="delivery"]:checked').value;
}

function getPaymentMethod() {
  return checkoutForm.querySelector('input[name="payment"]:checked').value;
}

// ---------- Order summary (right side) ----------
function renderSummary() {
  const cart = getCart();
  const totals = calculateTotals(cart, getDeliveryType());

  const itemsHtml = cart
    .map((item) => {
      const product = findProduct(item.id);
      return `<div class="summary-row"><span>${item.quantity} × ${product.name}</span><span>${formatPrice(product.price * item.quantity)}</span></div>`;
    })
    .join("");

  summaryBox.innerHTML = `
    <h2>Order summary</h2>
    <div class="summary-items">${itemsHtml}</div>
    <div class="summary-row"><span>Subtotal</span><span>${formatPrice(totals.subtotal)}</span></div>
    <div class="summary-row"><span>Delivery fee</span><span>${totals.deliveryFee ? formatPrice(totals.deliveryFee) : "Free"}</span></div>
    ${totals.discount > 0 ? `<div class="summary-row discount"><span>Discount (10%)</span><span>-${formatPrice(totals.discount)}</span></div>` : ""}
    <div class="summary-row total"><span>Total</span><span>${formatPrice(totals.total)}</span></div>`;
}

// ---------- Validation ----------
// Returns an object like { fullName: "message", phone: "message" }.
// An empty object means everything is valid.
function validateForm() {
  const errors = {};
  const name = getField("fullName").value.trim();
  const phone = getField("phone").value.trim();
  const email = getField("email").value.trim();
  const address = getField("address").value.trim();

  if (name.length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  // Phone: optional +, then digits, spaces or dashes. Must have 8 to 15 digits.
  const phoneDigits = phone.replace(/\D/g, "");
  if (!phone) {
    errors.phone = "Please enter your phone number.";
  } else if (!/^\+?[0-9\s-]+$/.test(phone) || phoneDigits.length < 8 || phoneDigits.length > 15) {
    errors.phone = "Enter a valid phone number with 8 to 15 digits.";
  }

  // Email is optional, but if typed it must look like an email.
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address, or leave it empty.";
  }

  // Address is only needed for delivery.
  if (getDeliveryType() === "standard" && address.length < 5) {
    errors.address = "Please enter your delivery address.";
  }

  return errors;
}

function showErrors(errors) {
  ["fullName", "phone", "email", "address"].forEach((field) => {
    const message = errors[field] || "";
    document.getElementById("error-" + field).textContent = message;
    getField(field).classList.toggle("invalid", Boolean(message));
  });
}

// ---------- Order creation ----------
// Example: FD-260612-7K2Q (date + 4 random characters), checked for duplicates.
function generateOrderId() {
  const existingIds = getOrders().map((order) => order.id);
  const now = new Date();
  const datePart =
    String(now.getFullYear()).slice(2) +
    String(now.getMonth() + 1).padStart(2, "0") +
    String(now.getDate()).padStart(2, "0");

  let id;
  do {
    id = "FD-" + datePart + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
  } while (existingIds.includes(id));
  return id;
}

function createOrder() {
  const cart = getCart();
  const deliveryType = getDeliveryType();
  const totals = calculateTotals(cart, deliveryType);

  return {
    id: generateOrderId(),
    date: new Date().toISOString(),
    customer: {
      name: getField("fullName").value.trim(),
      phone: getField("phone").value.trim(),
      email: getField("email").value.trim(),
      address: deliveryType === "pickup" ? "Pickup at Foodie store" : getField("address").value.trim(),
      notes: getField("notes").value.trim()
    },
    deliveryType: deliveryType,
    paymentMethod: getPaymentMethod(),
    // Save a copy of product details so old orders never change.
    items: cart.map((item) => {
      const product = findProduct(item.id);
      return { id: product.id, name: product.name, price: product.price, quantity: item.quantity };
    }),
    subtotal: totals.subtotal,
    discount: totals.discount,
    deliveryFee: totals.deliveryFee,
    total: totals.total,
    status: "Order Received"
  };
}

// ---------- Page setup ----------
function initCheckout() {
  if (getCart().length === 0) {
    document.getElementById("checkout-layout").hidden = true;
    document.getElementById("checkout-empty").hidden = false;
    return;
  }

  renderSummary();

  // Delivery option changes: update fee, and hide address for pickup.
  checkoutForm.querySelectorAll('input[name="delivery"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      addressGroup.hidden = getDeliveryType() === "pickup";
      renderSummary();
    });
  });

  // Payment option changes: show the demo note for online payment.
  checkoutForm.querySelectorAll('input[name="payment"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      onlineNote.hidden = getPaymentMethod() !== "Simulated Online Payment";
    });
  });

  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const errors = validateForm();
    showErrors(errors);

    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) {
      getField(firstInvalid).focus();
      return;
    }

    const order = createOrder();
    saveOrders([order, ...getOrders()]); // newest first
    saveCart([]);                         // clear the cart

    document.getElementById("confirm-order-id").textContent = order.id;
    document.getElementById("confirm-modal").hidden = false;
  });
}

initCheckout();
