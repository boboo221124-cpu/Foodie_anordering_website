/* =====================================================
   orders.js – My Orders page.
   Statuses are a DEMO: the "Next status" button simply
   moves an order to the next step. No real updates.
   ===================================================== */

const ordersList = document.getElementById("orders-list");

// Possible status steps for each delivery type
const STATUS_STEPS = {
  standard: ["Order Received", "Preparing", "Completed"],
  pickup: ["Order Received", "Preparing", "Ready for Pickup", "Completed"]
};

function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) +
    ", " + date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
}

// Turns "Ready for Pickup" into "ready-for-pickup" (used as a CSS class)
function statusClass(status) {
  return "status-" + status.toLowerCase().replace(/\s+/g, "-");
}

function renderOrders() {
  const orders = getOrders();

  if (orders.length === 0) {
    ordersList.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-receipt"></i>
        <h2>No orders yet</h2>
        <p>When you place an order, it will appear here.</p>
        <a href="menu.html" class="btn btn-primary">Browse the menu</a>
      </div>`;
    return;
  }

  ordersList.innerHTML = orders
    .map((order) => {
      const steps = STATUS_STEPS[order.deliveryType] || STATUS_STEPS.standard;
      const isLastStep = steps.indexOf(order.status) >= steps.length - 1;

      const itemsHtml = order.items
        .map((item) => `<li><span>${item.quantity} × ${escapeHtml(item.name)}</span><span>${formatPrice(item.price * item.quantity)}</span></li>`)
        .join("");

      return `
        <article class="order-card">
          <div class="order-head">
            <div>
              <h2>${escapeHtml(order.id)}</h2>
              <p class="small-text">${formatDate(order.date)}</p>
            </div>
            <span class="status-badge ${statusClass(order.status)}">${escapeHtml(order.status)}</span>
          </div>

          <div class="order-meta">
            <p><strong>Customer:</strong> ${escapeHtml(order.customer.name)}</p>
            <p><strong>${order.deliveryType === "pickup" ? "Pickup" : "Delivery address"}:</strong> ${escapeHtml(order.customer.address)}</p>
            <p><strong>Payment:</strong> ${escapeHtml(order.paymentMethod)}</p>
            <p><strong>Total:</strong> <span class="price">${formatPrice(order.total)}</span></p>
          </div>

          <details>
            <summary>View order details</summary>
            <ul class="order-items">${itemsHtml}</ul>
            <div class="summary-row"><span>Subtotal</span><span>${formatPrice(order.subtotal)}</span></div>
            <div class="summary-row"><span>Delivery fee</span><span>${order.deliveryFee ? formatPrice(order.deliveryFee) : "Free"}</span></div>
            ${order.discount > 0 ? `<div class="summary-row discount"><span>Discount</span><span>-${formatPrice(order.discount)}</span></div>` : ""}
            <div class="summary-row total"><span>Total</span><span>${formatPrice(order.total)}</span></div>
            <p class="small-text"><strong>Phone:</strong> ${escapeHtml(order.customer.phone)}</p>
            ${order.customer.notes ? `<p class="small-text"><strong>Instructions:</strong> ${escapeHtml(order.customer.notes)}</p>` : ""}
          </details>

          ${isLastStep ? "" : `<button type="button" class="btn btn-outline btn-small" data-next-status="${escapeHtml(order.id)}">Demo: move to next status</button>`}
        </article>`;
    })
    .join("");
}

// Demo button: move one order to its next status
ordersList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-next-status]");
  if (!button) return;

  const orders = getOrders();
  const order = orders.find((entry) => entry.id === button.dataset.nextStatus);
  if (!order) return;

  const steps = STATUS_STEPS[order.deliveryType] || STATUS_STEPS.standard;
  const nextIndex = steps.indexOf(order.status) + 1;
  if (nextIndex > 0 && nextIndex < steps.length) {
    order.status = steps[nextIndex];
    saveOrders(orders);
    renderOrders();
  }
});

renderOrders();
