/* =====================================================
   menu.js – Menu page: search + category filter.
   ===================================================== */

// Current filter settings
const filters = { search: "", category: "All" };

const productList = document.getElementById("product-list");
const searchInput = document.getElementById("menu-search");
const filterBar = document.getElementById("category-filters");
const resultCount = document.getElementById("result-count");

// Draw the "All Products" + category buttons
function renderFilterButtons() {
  const names = ["All", ...CATEGORIES.map((cat) => cat.name)];
  filterBar.innerHTML = names
    .map((name) => {
      const label = name === "All" ? "All Products" : name;
      const active = name === filters.category ? "active" : "";
      return `<button type="button" class="filter-btn ${active}" data-category="${name}">${label}</button>`;
    })
    .join("");
}

// Show only the products that match the search text AND the category
function renderProducts() {
  const term = filters.search.toLowerCase();

  const matches = PRODUCTS.filter((product) => {
    const matchesCategory = filters.category === "All" || product.category === filters.category;
    const matchesSearch = product.name.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  resultCount.textContent = matches.length + (matches.length === 1 ? " item found" : " items found");

  if (matches.length === 0) {
    productList.innerHTML = `
      <div class="empty-state wide">
        <i class="fa-solid fa-magnifying-glass"></i>
        <h2>No food found</h2>
        <p>Try a different name or choose another category.</p>
        <button type="button" class="btn btn-primary" id="clear-filters">Show all products</button>
      </div>`;
    return;
  }

  productList.innerHTML = matches.map(createProductCard).join("");
}

// Typing in the search box updates the list instantly
searchInput.addEventListener("input", () => {
  filters.search = searchInput.value.trim();
  renderProducts();
});

// Clicking a category button, or the "Show all" button
document.addEventListener("click", (event) => {
  const filterButton = event.target.closest(".filter-btn");
  if (filterButton) {
    filters.category = filterButton.dataset.category;
    renderFilterButtons();
    renderProducts();
  }

  if (event.target.closest("#clear-filters")) {
    filters.search = "";
    filters.category = "All";
    searchInput.value = "";
    renderFilterButtons();
    renderProducts();
  }
});

// Read ?search=... and ?category=... from the address (set by the homepage)
const params = new URLSearchParams(window.location.search);
const urlCategory = params.get("category");
if (urlCategory && CATEGORIES.some((cat) => cat.name === urlCategory)) {
  filters.category = urlCategory;
}
filters.search = (params.get("search") || "").trim();
searchInput.value = filters.search;

renderFilterButtons();
renderProducts();
