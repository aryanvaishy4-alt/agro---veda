/* =========================================================
   AGRO VEDA — Wholesale B2B Produce & Dates Catalog
   ========================================================= */


const PRODUCTS = [
  {
    id: "av-1",
    name: "Royal Apple",
    category: "fruits",
    categoryLabel: "Fruits",
    city: "Srinagar",
    state: "Jammu & Kashmir",
    price: 2000,
    unit: "box",
    packagingLabel: "Box",
    netWeightKg: 22,
    moq: 1,
    stock: 180,
    grade: "Grade-A Kashmir Royal",
    organic: false,
    featured: true,
    supplier: "Kashmir Valley Orchard Collective",
    image:
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=900&q=80",
    description:
      "Crisp, sweet Kashmir Royal apples sorted for wholesale dispatch. Net produce weight is 22 kg per box.",
  },
  {
    id: "av-2",
    name: "Red Gold Apple",
    category: "fruits",
    categoryLabel: "Fruits",
    city: "Shopian",
    state: "Jammu & Kashmir",
    price: 2200,
    unit: "box",
    packagingLabel: "Box",
    netWeightKg: 22,
    moq: 1,
    stock: 150,
    grade: "Premium Red Gold",
    organic: false,
    featured: true,
    supplier: "Shopian Apple Producers",
    image:
      "https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?auto=format&fit=crop&w=900&q=80",
    description:
      "Rich red color and uniform sizing. High shelf life packed in cushioned 22 kg net weight boxes.",
  },
  {
    id: "av-3",
    name: "Pomegranate",
    category: "fruits",
    categoryLabel: "Fruits",
    city: "Solapur",
    state: "Maharashtra",
    price: 2970,
    unit: "crate",
    packagingLabel: "Crate",
    netWeightKg: 22,
    moq: 1,
    stock: 220,
    grade: "Bhagwa Premium",
    organic: false,
    featured: true,
    supplier: "Maharashtra Agro Mandi Syndicate",
    image:
      "https://images.unsplash.com/photo-1597854710119-dbb43d562f78?q=80&w=1397&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description:
      "Glossy, deep-red Bhagwa pomegranates from Maharashtra fruit belts. Net weight is 22 kg per crate.",
  },
  {
    id: "av-4",
    name: "Orange",
    category: "fruits",
    categoryLabel: "Fruits",
    city: "Nagpur",
    state: "Maharashtra",
    price: 1300,
    unit: "crate",
    packagingLabel: "Crate",
    netWeightKg: 22,
    moq: 1,
    stock: 310,
    grade: "Table Nagpur Mandarin",
    organic: false,
    featured: true,
    supplier: "Vidarbha Citrus Growers FPO",
    image:
      "https://images.unsplash.com/photo-1582979512210-99b6a53386f9?auto=format&fit=crop&w=900&q=80",
    description:
      "Fresh, juicy Nagpur mandarin oranges graded and packed in ventilated 22 kg net weight crates.",
  },
  {
    id: "av-5",
    name: "Sugar Apple (Custard Apple)",
    category: "fruits",
    categoryLabel: "Fruits",
    city: "Pune",
    state: "Maharashtra",
    price: 1800,
    unit: "crate",
    packagingLabel: "Crate",
    netWeightKg: 20,
    moq: 1,
    stock: 140,
    grade: "Semi-Ripe Bold",
    organic: false,
    featured: true,
    supplier: "Western Maharashtra Horticulture FPO",
    image:
      "https://images.unsplash.com/photo-1675769239639-937402648dbb?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description:
      "Aromatic sugar apples (sitaphal) packed at breaker stage in padded 20 kg net weight crates to minimize bruising.",
  },
  {
    id: "av-6",
    name: "Strawberry (6x250g Carton)",
    category: "fruits",
    categoryLabel: "Fruits",
    city: "Mahabaleshwar",
    state: "Maharashtra",
    price: 550,
    unit: "carton",
    packagingLabel: "Carton",
    netWeightKg: 1.5,
    packBreakdown: "6 boxes of 250g each",
    moq: 1,
    stock: 260,
    grade: "Sweet Red Winter Harvest",
    organic: true,
    featured: true,
    supplier: "Mahabaleshwar Berry Producers",
    image:
      "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=900&q=80",
    description:
      "Freshly picked Mahabaleshwar strawberries. Master carton contains 6 individual retail punnets of 250g (1.5 kg total).",
  },
  {
    id: "av-7",
    name: "Grapes (Seeded)",
    category: "fruits",
    categoryLabel: "Fruits",
    city: "Nashik",
    state: "Maharashtra",
    price: 700,
    unit: "crate",
    packagingLabel: "Crate",
    netWeightKg: 9,
    moq: 1,
    stock: 350,
    grade: "Bold Seeded Cluster",
    organic: false,
    featured: false,
    supplier: "Nashik Grape Aggregators",
    image:
      "https://images.unsplash.com/photo-1632576883732-f131be0be48a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description:
      "Firm, sweet seeded table grapes harvested from Nashik vineyards. Net fruit weight without crate is 9 kg.",
  },
  {
    id: "av-8",
    name: "Grapes (Seedless)",
    category: "fruits",
    categoryLabel: "Fruits",
    city: "Nashik",
    state: "Maharashtra",
    price: 900,
    unit: "crate",
    packagingLabel: "Crate",
    netWeightKg: 9,
    moq: 1,
    stock: 420,
    grade: "Export Thompson Seedless",
    organic: false,
    featured: false,
    supplier: "Nashik Grape Aggregators",
    image:
      "https://images.unsplash.com/photo-1589789278494-cd6970333c20?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description:
      "Crisp, sweet Thompson seedless green grapes graded for uniform bunch size. Net weight without crate is 9 kg.",
  },
  {
    id: "av-9",
    name: "Muzafati Dates",
    category: "dates",
    categoryLabel: "Dates",
    city: "Kandla",
    state: "Gujarat",
    price: 1950,
    unit: "box",
    packagingLabel: "Master Box",
    netWeightKg: 10,
    packBreakdown: "20 boxes of 500g each",
    moq: 1,
    stock: 200,
    grade: "Soft Black Rotab",
    organic: false,
    featured: true,
    supplier: "Gujarat Port Import-Trade Hub",
    image:
      "https://images.pexels.com/photos/31717524/pexels-photo-31717524.jpeg",
    description:
      "Moist, dark-black soft Muzafati dates. Master wholesale pack weighs 10 kg and contains 20 retail consumer packs of 500g each.",
  },
  {
    id: "av-10",
    name: "Kimia Dates",
    category: "dates",
    categoryLabel: "Dates",
    city: "Kandla",
    state: "Gujarat",
    price: 2100,
    unit: "box",
    packagingLabel: "Master Box",
    netWeightKg: 10,
    packBreakdown: "12 boxes of 800g each",
    moq: 1,
    stock: 180,
    grade: "Premium Gold Kimia",
    organic: false,
    featured: true,
    supplier: "Gujarat Port Import-Trade Hub",
    image:
      "https://images.pexels.com/photos/41350311/pexels-photo-41350311.jpeg",
    description:
      "Glossy, tender premium Kimia dates. Master wholesale packaging weighs 10 kg and contains 12 consumer cartons of 800g each.",
  },
];

const CART_KEY = "agroveda_order_desk_cart";
const HISTORY_KEY = "agroveda_order_desk_history";
const CONTACT_KEY = "agroveda_contact_messages";
const ORDER_DESK_EMAIL = "aryan.vaishy4@gamil.com";
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${ORDER_DESK_EMAIL}`;

async function sendOrderDeskEmail(payload) {
  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
    return response.ok;
  } catch (err) {
    console.error("Order Desk email error:", err);
    return false;
  }
}

function formatINR(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
  } catch {
    return [];
  }
}

function showToast(message) {
  let toast = document.getElementById("av-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "av-toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

async function sendOrderDeskEmail(payload) {
  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
    return response.ok;
  } catch (err) {
    console.error("Order Desk email error:", err);
    return false;
  }
}

function createProductCardHTML(p) {
  const packInfo = p.packBreakdown
    ? p.packBreakdown
    : `${p.netWeightKg} kg net / ${p.packagingLabel.toLowerCase()}`;

  return `
    <article class="product-card">
      <div class="product-media" onclick="openProductModal('${p.id}')">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <div class="product-badges">
          <span class="badge badge-forest">${p.categoryLabel}</span>
          <span class="badge badge-neutral">${p.netWeightKg} kg Net</span>
          ${p.organic ? '<span class="badge badge-earth">Organic</span>' : ""}
        </div>
      </div>
      <div class="product-body">
        <div class="product-origin">${p.city}, ${p.state} &middot; ${p.grade}</div>
        <h3 class="product-title" onclick="openProductModal('${p.id}')">${p.name}</h3>
        <p class="product-desc">${p.description}</p>
        <div class="product-metrics">
          <div>
            <span class="metric-label">Wholesale Rate</span>
            <span class="metric-value">${formatINR(p.price)}</span>
            <span class="metric-unit">/${p.unit}</span>
          </div>
          <div>
            <span class="metric-label">Pack Specs</span>
            <span class="metric-value" style="font-size:0.85rem;">${packInfo}</span>
          </div>
        </div>
        <div class="product-footer">
          <span class="supplier-name" title="${p.supplier}">&#10003; ${p.supplier}</span>
          <span class="metric-label">MOQ: ${p.moq} ${p.unit}</span>
        </div>
        <div class="product-card-actions">
          <button type="button" class="btn btn-outline btn-sm" style="flex:1" onclick="openProductModal('${p.id}')">
            Details
          </button>
          <button type="button" class="btn btn-primary btn-sm" style="flex:1.2" onclick="addToCart('${p.id}')">
            + Add ${p.packagingLabel}
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderHomeProducts() {
  const container = document.getElementById("home-featured-products");
  if (!container) return;
  const featured = PRODUCTS.filter((p) => p.featured);
  container.innerHTML = featured.map(createProductCardHTML).join("");
}

function initMarketplace() {
  const grid = document.getElementById("marketplace-grid");
  if (!grid) return;

  const searchInput = document.getElementById("filter-search");
  const categorySelect = document.getElementById("filter-category");
  const citySelect = document.getElementById("filter-city");
  const priceSelect = document.getElementById("filter-price");
  const sortSelect = document.getElementById("filter-sort");
  const resetBtn = document.getElementById("filter-reset");
  const countEl = document.getElementById("results-count");

  if (categorySelect) {
    categorySelect.innerHTML = `
      <option value="all">All Categories</option>
      <option value="fruits">Fresh Fruits</option>
      <option value="dates">Dates</option>
    `;
  }

  if (citySelect) {
    const locations = [...new Set(PRODUCTS.map((p) => `${p.city} (${p.state})`))].sort();
    citySelect.innerHTML = `<option value="all">All Origin Cities</option>`;
    locations.forEach((loc) => {
      const opt = document.createElement("option");
      opt.value = loc;
      opt.textContent = loc;
      citySelect.appendChild(opt);
    });
  }

  if (priceSelect) {
    const label = priceSelect.previousElementSibling;
    if (label) label.textContent = "Packaging Type";
    priceSelect.innerHTML = `
      <option value="all">All Packaging</option>
      <option value="box">Boxes & Cartons</option>
      <option value="crate">Crates (22 kg & 9 kg)</option>
    `;
  }

  function applyFilters() {
    const q = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const cat = categorySelect ? categorySelect.value : "all";
    const selectedLoc = citySelect ? citySelect.value : "all";
    const packUnit = priceSelect ? priceSelect.value : "all";
    const sortBy = sortSelect ? sortSelect.value : "default";

    let filtered = PRODUCTS.filter((p) => {
      const fullLoc = `${p.city} (${p.state})`;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.state.toLowerCase().includes(q) ||
        p.supplier.toLowerCase().includes(q);

      const matchesCat = cat === "all" || p.category === cat;
      const matchesLoc = selectedLoc === "all" || fullLoc === selectedLoc;
      const matchesPack =
        packUnit === "all" ||
        p.unit === packUnit ||
        (packUnit === "box" && p.unit === "carton");

      return matchesQuery && matchesCat && matchesLoc && matchesPack;
    });

    if (sortBy === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "moq-asc") {
      filtered.sort((a, b) => a.netWeightKg - b.netWeightKg);
    }

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} wholesale lots`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>No matching lots found</h3>
          <p>Try clearing your search terms or filters.</p>
          <button type="button" class="btn btn-primary btn-sm" id="empty-reset-btn">Reset All Filters</button>
        </div>
      `;
      document.getElementById("empty-reset-btn")?.addEventListener("click", resetFilters);
      return;
    }

    grid.innerHTML = filtered.map(createProductCardHTML).join("");
  }

  function resetFilters() {
    if (searchInput) searchInput.value = "";
    if (categorySelect) categorySelect.value = "all";
    if (citySelect) citySelect.value = "all";
    if (priceSelect) priceSelect.value = "all";
    if (sortSelect) sortSelect.value = "default";
    applyFilters();
  }

  [searchInput, categorySelect, citySelect, priceSelect, sortSelect].forEach((el) => {
    if (el) {
      el.addEventListener("input", applyFilters);
      el.addEventListener("change", applyFilters);
    }
  });

  resetBtn?.addEventListener("click", resetFilters);
  applyFilters();
}

function ensureModalMarkup() {
  if (document.getElementById("product-modal")) return;
  const wrapper = document.createElement("div");
  wrapper.id = "product-modal";
  wrapper.className = "modal-backdrop";
  wrapper.innerHTML = `
    <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-product-title">
      <button type="button" class="modal-close" aria-label="Close modal" onclick="closeProductModal()">&times;</button>
      <div id="modal-body-slot"></div>
    </div>
  `;
  wrapper.addEventListener("click", (e) => {
    if (e.target === wrapper) closeProductModal();
  });
  document.body.appendChild(wrapper);
}

window.openProductModal = function (productId) {
  ensureModalMarkup();
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;

  const slot = document.getElementById("modal-body-slot");
  slot.innerHTML = `
    <div class="modal-grid">
      <img src="${p.image}" alt="${p.name}" class="modal-image" />
      <div class="modal-content">
        <div style="display:flex; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
          <span class="badge badge-forest">${p.categoryLabel}</span>
          <span class="badge badge-neutral">${p.packagingLabel}</span>
          ${p.organic ? '<span class="badge badge-earth">Organic</span>' : ""}
        </div>
        <h2 id="modal-product-title" style="font-size:1.45rem;">${p.name}</h2>
        <p style="font-size:0.9rem; color:var(--text-muted); margin-top:8px;">${p.description}</p>
        <div class="spec-list">
          <div class="spec-row"><span>Origin Region</span><strong>${p.city}, ${p.state}</strong></div>
          <div class="spec-row"><span>Wholesale Price</span><strong>${formatINR(p.price)} / ${p.unit}</strong></div>
          <div class="spec-row"><span>Net Weight (Without Tare)</span><strong>${p.netWeightKg} kg</strong></div>
          ${p.packBreakdown ? `<div class="spec-row"><span>Internal Pack</span><strong>${p.packBreakdown}</strong></div>` : ""}
          <div class="spec-row"><span>Minimum Order (MOQ)</span><strong>${p.moq} ${p.unit}</strong></div>
          <div class="spec-row"><span>Available Stock</span><strong>${p.stock} ${p.unit}s</strong></div>
          <div class="spec-row"><span>Grade</span><strong>${p.grade}</strong></div>
          <div class="spec-row"><span>Supplier Hub</span><strong>${p.supplier}</strong></div>
        </div>
        <div class="field" style="margin-bottom:14px;">
          <label for="modal-qty">Required Units (${p.unit}s, min ${p.moq})</label>
          <input id="modal-qty" type="number" class="input" min="${p.moq}" max="${p.stock}" value="${p.moq}" />
        </div>
        <button type="button" class="btn btn-primary btn-block" onclick="addModalProductToCart('${p.id}')">
          Add ${p.packagingLabel} to Order Desk
        </button>
      </div>
    </div>
  `;
  document.getElementById("product-modal").classList.add("open");
};

window.closeProductModal = function () {
  document.getElementById("product-modal")?.classList.remove("open");
};

window.addModalProductToCart = function (productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;
  const qtyInput = document.getElementById("modal-qty");
  const qty = Math.max(p.moq, parseInt(qtyInput.value, 10) || p.moq);
  addToCart(productId, qty);
  closeProductModal();
  openCartDrawer();
};

function ensureDrawerMarkup() {
  if (document.getElementById("cart-drawer")) return;

  const backdrop = document.createElement("div");
  backdrop.id = "drawer-backdrop";
  backdrop.className = "drawer-backdrop";
  backdrop.addEventListener("click", closeCartDrawer);

  const drawer = document.createElement("aside");
  drawer.id = "cart-drawer";
  drawer.className = "drawer";
  drawer.innerHTML = `
    <div class="drawer-header">
      <div>
        <h3 style="font-size:1.1rem;">Order Desk</h3>
        <small style="color:var(--text-muted);">Gandhi Chowk, Bargarh Trade Desk</small>
      </div>
      <button type="button" class="btn btn-outline btn-sm" onclick="closeCartDrawer()">Close</button>
    </div>
    <div class="drawer-tabs">
      <button type="button" class="drawer-tab active" id="tab-cart" onclick="switchDrawerTab('cart')">Active Order</button>
      <button type="button" class="drawer-tab" id="tab-history" onclick="switchDrawerTab('history')">Submitted Orders</button>
    </div>
    <div class="drawer-body" id="drawer-body"></div>
    <div class="drawer-footer" id="drawer-footer"></div>
  `;

  document.body.appendChild(backdrop);
  document.body.appendChild(drawer);
}

let activeDrawerTab = "cart";

window.switchDrawerTab = function (tab) {
  activeDrawerTab = tab;
  document.getElementById("tab-cart")?.classList.toggle("active", tab === "cart");
  document.getElementById("tab-history")?.classList.toggle("active", tab === "history");
  renderDrawerContent();
};

window.openCartDrawer = function () {
  ensureDrawerMarkup();
  renderDrawerContent();
  document.getElementById("drawer-backdrop").classList.add("open");
  document.getElementById("cart-drawer").classList.add("open");
};

window.closeCartDrawer = function () {
  document.getElementById("drawer-backdrop")?.classList.remove("open");
  document.getElementById("cart-drawer")?.classList.remove("open");
};

window.addToCart = function (productId, customQty) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty = customQty ? Math.max(product.moq, customQty) : existing.qty + product.moq;
  } else {
    cart.push({ id: productId, qty: customQty ? Math.max(product.moq, customQty) : product.moq });
  }
  saveCart(cart);
  showToast(`Added ${product.name} to Order Desk`);
};

window.updateCartQty = function (productId, newVal) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const cart = getCart();
  const item = cart.find((c) => c.id === productId);
  if (!item) return;
  item.qty = Math.max(product.moq, parseInt(newVal, 10) || product.moq);
  saveCart(cart);
  renderDrawerContent();
};

window.removeFromCart = function (productId) {
  const updated = getCart().filter((c) => c.id !== productId);
  saveCart(updated);
  renderDrawerContent();
};

function updateCartBadge() {
  const count = getCart().length;
  document.querySelectorAll(".cart-count").forEach((el) => {
    el.textContent = count;
  });
}

function renderDrawerContent() {
  const body = document.getElementById("drawer-body");
  const footer = document.getElementById("drawer-footer");
  if (!body || !footer) return;

  if (activeDrawerTab === "history") {
    const history = getHistory();
    footer.innerHTML = `<p style="font-size:0.8rem; color:var(--text-muted);">Orders sent to ${ORDER_DESK_EMAIL} and saved locally.</p>`;
    if (history.length === 0) {
      body.innerHTML = `
        <div class="empty-state">
          <h3>No orders submitted yet</h3>
          <p>Add wholesale boxes or crates to the Order Desk and submit your order to track it here.</p>
        </div>
      `;
      return;
    }

    body.innerHTML = history
      .map(
        (h) => `
        <div class="history-card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <strong>${h.refId}</strong>
            <span class="badge badge-earth">${h.status}</span>
          </div>
          <p style="color:var(--text-muted); margin-bottom:6px;">
            ${h.businessName} (${h.city}) &middot; ${h.phone}${h.email ? ` &middot; ${h.email}` : ""} &middot; ${h.date}
          </p>
          <ul style="padding-left:16px; margin-bottom:8px;">
            ${h.items.map((i) => `<li>${i.name} — ${i.qty} ${i.unit}s (${i.totalKg} kg net)</li>`).join("")}
          </ul>
          <strong>Total Net Weight: ${h.totalKg} kg &middot; ${formatINR(h.estimatedTotal)}</strong>
        </div>
      `
      )
      .join("");
    return;
  }

  const cart = getCart();
  if (cart.length === 0) {
    body.innerHTML = `
      <div class="empty-state">
        <h3>Your Order Desk is empty</h3>
        <p>Browse our live wholesale lots to add crates, boxes, or cartons to your order.</p>
        <a href="marketplace.html" class="btn btn-primary btn-sm">Explore Marketplace</a>
      </div>
    `;
    footer.innerHTML = "";
    return;
  }

  let estimatedTotal = 0;
  let totalKg = 0;

  body.innerHTML = cart
    .map((entry) => {
      const p = PRODUCTS.find((item) => item.id === entry.id);
      if (!p) return "";
      const subtotal = p.price * entry.qty;
      const lineKg = p.netWeightKg * entry.qty;
      estimatedTotal += subtotal;
      totalKg += lineKg;

      return `
        <div class="cart-item">
          <div class="cart-item-top">
            <div>
              <div class="cart-item-title">${p.name}</div>
              <small style="color:var(--text-muted);">${p.city}, ${p.state} &middot; ${formatINR(p.price)}/${p.unit}</small>
            </div>
            <button type="button" class="cart-remove" onclick="removeFromCart('${p.id}')">Remove</button>
          </div>
          <div class="cart-controls">
            <label style="font-size:0.8rem; color:var(--text-muted);">
              ${p.packagingLabel}s:
              <input type="number" class="qty-input" min="${p.moq}" value="${entry.qty}" onchange="updateCartQty('${p.id}', this.value)" />
            </label>
            <div style="text-align:right;">
              <strong style="font-size:0.9rem; display:block;">${formatINR(subtotal)}</strong>
              <small style="color:var(--text-muted);">${lineKg} kg net</small>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  footer.innerHTML = `
    <div style="display:flex; justify-content:space-between; font-size:0.84rem; color:var(--text-muted); margin-bottom:4px;">
      <span>Total Net Produce Weight</span>
      <span>${totalKg.toLocaleString("en-IN")} kg</span>
    </div>
    <div style="display:flex; justify-content:space-between; margin-bottom:12px; font-weight:700;">
      <span>Estimated Wholesale Value</span>
      <span>${formatINR(estimatedTotal)}</span>
    </div>
    <input type="email" id="enq-email" class="input" placeholder="Customer Email Address *" required />
      <input type="text" id="enq-business" class="input" placeholder="Your Business / Shop Name *" required />
      <input type="email" id="enq-email" class="input" placeholder="Customer Email Address *" required />
      <input type="text" id="enq-city" class="input" placeholder="Delivery City (e.g., Bargarh) *" required />
      <input type="tel" id="enq-phone" class="input" placeholder="Phone / WhatsApp Number *" required />
      <button type="submit" id="enq-submit-btn" class="btn btn-primary btn-block">Submit Order</button>
    </form>
  `;

  document.getElementById("enquiry-checkout-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const businessName = document.getElementById("enq-business").value.trim();
    const email = document.getElementById("enq-email").value.trim();
    const city = document.getElementById("enq-city").value.trim();
    const phone = document.getElementById("enq-phone").value.trim();
    const submitBtn = document.getElementById("enq-submit-btn");
    if (!businessName || !email || !city || !phone) return;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting Order...";
    }

    const detailedItems = cart
      .map((entry) => {
        const p = PRODUCTS.find((item) => item.id === entry.id);
        return p
          ? {
              name: p.name,
              qty: entry.qty,
              unit: p.unit,
              totalKg: p.netWeightKg * entry.qty,
              price: p.price,
              subtotal: p.price * entry.qty,
            }
          : null;
      })
      .filter(Boolean);

    const refId = "AV-" + Math.floor(100000 + Math.random() * 900000);
    const itemsText = detailedItems
      .map(
        (i) =>
          `• ${i.name} — ${i.qty} ${i.unit}(s) | ${i.totalKg} kg net | ${formatINR(i.subtotal)}`
      )
      .join("\n");

    await sendOrderDeskEmail({
      _subject: `AGRO VEDA Order Desk — ${refId} (${businessName})`,
      replyto: email,
      "Order Reference": refId,
      "Business / Shop Name": businessName,
      "Customer Email": email,
      "Phone / WhatsApp": phone,
      "Delivery City": city,
      "Total Net Weight": `${totalKg} kg`,
      "Estimated Wholesale Value": formatINR(estimatedTotal),
      "Ordered Items": itemsText,
      "Submitted At": new Date().toLocaleString("en-IN"),
    });

    const record = {
      refId,
      businessName,
      email,
      city,
      phone,
      date: new Date().toLocaleDateString("en-IN"),
      status: "Submitted to Desk",
      totalKg,
      estimatedTotal,
      items: detailedItems,
    };

    const history = getHistory();
    history.unshift(record);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    saveCart([]);
    switchDrawerTab("history");
    showToast(`Order ${record.refId} submitted!`);
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const feedback = document.getElementById("contact-feedback");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("c-name").value.trim();
    const email = document.getElementById("c-email").value.trim();
    const phone = document.getElementById("c-phone")?.value.trim() || "Not provided";
    const role = document.getElementById("c-role").value;
    const city = document.getElementById("c-city").value.trim();
    const message = document.getElementById("c-message").value.trim();

    if (name.length < 2 || !email.includes("@") || message.length < 10) {
      feedback.className = "form-feedback error";
      feedback.textContent =
        "Please enter a valid name, email address, and a message of at least 10 characters.";
      return;
    }

    const refId = "MSG-" + Math.floor(1000 + Math.random() * 9000);
    const existing = JSON.parse(localStorage.getItem(CONTACT_KEY) || "[]");
    existing.unshift({
      refId,
      name,
      email,
      phone,
      role,
      city,
      message,
      date: new Date().toLocaleString("en-IN"),
    });
    localStorage.setItem(CONTACT_KEY, JSON.stringify(existing));

    await sendOrderDeskEmail({
      _subject: `AGRO VEDA Trade Desk Enquiry — ${refId} (${name})`,
      replyto: email,
      "Reference ID": refId,
      "Contact Name": name,
      "Business Email": email,
      "Phone / WhatsApp": phone,
      "Entity Type": role,
      "Destination / City": city,
      "Message": message,
      "Submitted At": new Date().toLocaleString("en-IN"),
    });

    feedback.className = "form-feedback success";
    feedback.textContent = `Thank you, ${name}. Your ${role} enquiry (${refId}) has been sent to our Bargarh Trade Desk (${ORDER_DESK_EMAIL}).`;
    form.reset();
    showToast(`Enquiry ${refId} sent`);
  });
}


function initNavigation() {
  const toggleBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  document.querySelectorAll(".cart-trigger").forEach((btn) => {
    btn.addEventListener("click", openCartDrawer);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  updateCartBadge();
  renderHomeProducts();
  initMarketplace();
  initContactForm();
});