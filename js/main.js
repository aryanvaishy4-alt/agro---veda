/* =========================================================
   AGRO VEDA — Product Data, DOM Filters, Cart & Forms
   ========================================================= */

const PRODUCTS = [
  {
    id: "prod-rice",
    name: "Swarna Parboiled Rice (Grade A)",
    category: "grains",
    categoryLabel: "Grains",
    city: "Bargarh",
    state: "Odisha",
    price: 3450,
    unit: "quintal",
    moq: 20,
    stock: 480,
    grade: "Sortex 5% Broken",
    organic: false,
    featured: true,
    supplier: "Hirakud Agro Mills & FPO",
    image:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80",
    description:
      "Sortex-cleaned Swarna parboiled rice milled in Bargarh. Packed in 50 kg PP bags for wholesale traders, institutional buyers, and inter-state supply.",
  },
  {
    id: "prod-brinjal",
    name: "Attabira Green Thorn Brinjal",
    category: "vegetables",
    categoryLabel: "Vegetables",
    city: "Bargarh",
    state: "Odisha",
    price: 24,
    unit: "kg",
    moq: 300,
    stock: 5400,
    grade: "Fresh Tender Harvest",
    organic: false,
    featured: true,
    supplier: "Bargarh Farmers Cooperative Union",
    image:
      "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&w=900&q=80",
    description:
      "Renowned Bargarh canal-belt green spiny brinjals. Harvested early morning, sorted by tender grade, and crated for fresh wholesale markets.",
  },
  {
    id: "prod-turmeric",
    name: "Kandhamal Organic Turmeric Fingers",
    category: "organic",
    categoryLabel: "Organic",
    city: "Phulbani",
    state: "Odisha",
    price: 168,
    unit: "kg",
    moq: 250,
    stock: 6200,
    grade: "Curcumin 4.5%+",
    organic: true,
    featured: true,
    supplier: "Kandhamal Tribal Spice Collective",
    image:
      "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    description:
      "GI-tagged, sun-dried Kandhamal turmeric grown without synthetic pesticides. Ideal for spice processors, wholesalers, and export houses.",
  },
  {
    id: "prod-mango",
    name: "Amrapali Orchard Mangoes",
    category: "fruits",
    categoryLabel: "Fruits",
    city: "Dhenkanal",
    state: "Odisha",
    price: 72,
    unit: "kg",
    moq: 500,
    stock: 8500,
    grade: "Export A-Grade",
    organic: false,
    featured: true,
    supplier: "Utkal Orchard Growers Union",
    image:
      "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=80",
    description:
      "Carbide-free harvested Amrapali mangoes graded by weight and packed in ventilated 10 kg corrugated crates for retail chains.",
  },
  {
    id: "prod-onion",
    name: "Cured Red Onions (Medium-Bold)",
    category: "vegetables",
    categoryLabel: "Vegetables",
    city: "Bolangir",
    state: "Odisha",
    price: 2650,
    unit: "quintal",
    moq: 15,
    stock: 310,
    grade: "45-60 mm Cured",
    organic: false,
    featured: true,
    supplier: "Western Odisha Mandi Aggregators",
    image:
      "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=900&q=80",
    description:
      "Dry-skin cured red onions sorted at 45-60 mm diameter, packed in breathable 50 kg mesh sacks for long shelf life.",
  },
  {
    id: "prod-banana",
    name: "Grand Naine (G9) Bananas",
    category: "fruits",
    categoryLabel: "Fruits",
    city: "Puri",
    state: "Odisha",
    price: 28,
    unit: "kg",
    moq: 1000,
    stock: 14000,
    grade: "Commercial G9",
    organic: false,
    featured: true,
    supplier: "Coastal Agro Fresh Ventures",
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=80",
    description:
      "Uniform green hands harvested at 80% maturity for controlled ripening chambers in Bhubaneswar, Cuttack, and Kolkata.",
  },
  {
    id: "prod-chilli",
    name: "G4 Fresh Green Chillies",
    category: "vegetables",
    categoryLabel: "Vegetables",
    city: "Sambalpur",
    state: "Odisha",
    price: 54,
    unit: "kg",
    moq: 300,
    stock: 4200,
    grade: "Fresh Sortex",
    organic: false,
    featured: true,
    supplier: "Mahanadi Fresh Produce Co.",
    image:
      "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=900&q=80",
    description:
      "High-pungency dark-green chillies harvested and sorted daily at farm collection centers for wholesale mandis.",
  },
  {
    id: "prod-drumstick",
    name: "Organic Desi Drumsticks (Moringa)",
    category: "vegetables",
    categoryLabel: "Vegetables",
    city: "Sambalpur",
    state: "Odisha",
    price: 48,
    unit: "kg",
    moq: 200,
    stock: 2800,
    grade: "Straight Tender 18-22 inch",
    organic: true,
    featured: true,
    supplier: "Sambalpur Horticulture Cluster",
    image:
      "https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=900&q=80",
    description:
      "Tender, straight moringa pods bundled in 10 kg ventilated crates. Preferred by restaurants and city mandi distributors.",
  },
  {
    id: "prod-pomegranate",
    name: "Bhagwa Pomegranates (Ruby Grade)",
    category: "fruits",
    categoryLabel: "Fruits",
    city: "Koraput",
    state: "Odisha",
    price: 118,
    unit: "kg",
    moq: 400,
    stock: 3600,
    grade: "250-350g / Fruit",
    organic: false,
    featured: false,
    supplier: "Eastern Ghats Fruit Growers FPO",
    image:
      "https://images.unsplash.com/photo-1541344999736-83eca872f242?auto=format&fit=crop&w=900&q=80",
    description:
      "High-Brix Bhagwa pomegranates packed in cushioned 4 kg export cartons suitable for supermarkets and domestic air cargo.",
  },
  {
    id: "prod-watermelon",
    name: "Mahanadi Riverbed Watermelon",
    category: "fruits",
    categoryLabel: "Fruits",
    city: "Cuttack",
    state: "Odisha",
    price: 18,
    unit: "kg",
    moq: 1500,
    stock: 22000,
    grade: "Grade-1 (4-7 kg / fruit)",
    organic: false,
    featured: false,
    supplier: "Cuttack Riverbed Agro Union",
    image:
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=900&q=80",
    description:
      "Sweet, crisp riverbed watermelons. Direct farm-gate truckloading for fruit wholesalers across Eastern India.",
  },
  {
    id: "prod-guava",
    name: "L-49 Sardar Fresh Guava",
    category: "fruits",
    categoryLabel: "Fruits",
    city: "Nuapada",
    state: "Odisha",
    price: 42,
    unit: "kg",
    moq: 400,
    stock: 6500,
    grade: "Semi-Ripe Table Grade",
    organic: false,
    featured: false,
    supplier: "Nuapada Orchard Producers",
    image:
      "https://images.unsplash.com/photo-1536511135899-79a61e3895e7?auto=format&fit=crop&w=900&q=80",
    description:
      "Semi-ripe Lucknow-49 guavas with thick white pulp, packed in 20 kg foam-lined crates to resist transit damage.",
  },
  {
    id: "prod-potato",
    name: "Cold-Storage Jyoti Potatoes",
    category: "vegetables",
    categoryLabel: "Vegetables",
    city: "Cuttack",
    state: "Odisha",
    price: 1950,
    unit: "quintal",
    moq: 25,
    stock: 600,
    grade: "Medium Table Grade",
    organic: false,
    featured: false,
    supplier: "Cuttack Agro Cold Chain",
    image:
      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80",
    description:
      "Uniform skin-set Jyoti potatoes stored in temperature-regulated facilities and dispatched in 50 kg jute bags.",
  },
  {
    id: "prod-tomato",
    name: "Hybrid Desi Tomatoes (Firm Red)",
    category: "vegetables",
    categoryLabel: "Vegetables",
    city: "Keonjhar",
    state: "Odisha",
    price: 32,
    unit: "kg",
    moq: 600,
    stock: 9200,
    grade: "Crate Packed",
    organic: false,
    featured: false,
    supplier: "Keonjhar Valley Farmers Coop",
    image:
      "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=900&q=80",
    description:
      "Firm, breaker-stage tomatoes packed in 25 kg plastic crates to minimize bruising during inter-city transport.",
  },
  {
    id: "prod-cauliflower",
    name: "Snowball Fresh Cauliflower",
    category: "vegetables",
    categoryLabel: "Vegetables",
    city: "Khordha",
    state: "Odisha",
    price: 36,
    unit: "kg",
    moq: 400,
    stock: 5100,
    grade: "Compact White Curd",
    organic: false,
    featured: false,
    supplier: "Khordha Green Belt Aggregators",
    image:
      "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&w=900&q=80",
    description:
      "Trimmed, compact white curds harvested at dawn for Bhubaneswar, Cuttack, and Puri institutional kitchens.",
  },
  {
    id: "prod-ginger",
    name: "Koraput Fresh Hill Ginger",
    category: "vegetables",
    categoryLabel: "Vegetables",
    city: "Koraput",
    state: "Odisha",
    price: 95,
    unit: "kg",
    moq: 300,
    stock: 4500,
    grade: "Washed Bold Rhizomes",
    organic: true,
    featured: false,
    supplier: "Koraput Organic Hill Producers",
    image:
      "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=900&q=80",
    description:
      "Aromatic highland fresh ginger washed and dried, packed in 30 kg gunny sacks for wholesale spice traders.",
  },
  {
    id: "prod-moong",
    name: "Unpolished Odisha Green Moong Dal",
    category: "pulses",
    categoryLabel: "Pulses",
    city: "Nayagarh",
    state: "Odisha",
    price: 9600,
    unit: "quintal",
    moq: 10,
    stock: 190,
    grade: "Machine Cleaned",
    organic: true,
    featured: false,
    supplier: "Nayagarh Pulse Millers FPO",
    image:
      "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=900&q=80",
    description:
      "Unpolished whole and split green moong lots cleaned with gravity separators for retail packers and wholesale buyers.",
  },
];

const CART_KEY = "agroveda_enquiry_cart";
const HISTORY_KEY = "agroveda_enquiry_history";
const CONTACT_KEY = "agroveda_contact_messages";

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

function createProductCardHTML(p) {
  return `
    <article class="product-card">
      <div class="product-media" onclick="openProductModal('${p.id}')">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <div class="product-badges">
          <span class="badge badge-forest">${p.categoryLabel}</span>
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
            <span class="metric-label">Min. Order (MOQ)</span>
            <span class="metric-value">${p.moq} <span class="metric-unit">${p.unit}</span></span>
          </div>
        </div>
        <div class="product-footer">
          <span class="supplier-name" title="${p.supplier}">&#10003; ${p.supplier}</span>
          <span class="metric-label">Stock: ${p.stock} ${p.unit}</span>
        </div>
        <div class="product-card-actions">
          <button type="button" class="btn btn-outline btn-sm" style="flex:1" onclick="openProductModal('${p.id}')">
            Details
          </button>
          <button type="button" class="btn btn-primary btn-sm" style="flex:1.2" onclick="addToCart('${p.id}')">
            + Add to Enquiry
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderHomeProducts() {
  const container = document.getElementById("home-featured-products");
  if (!container) return;
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 8);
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

  if (citySelect && citySelect.options.length <= 1) {
    const cities = [...new Set(PRODUCTS.map((p) => p.city))].sort();
    cities.forEach((city) => {
      const opt = document.createElement("option");
      opt.value = city;
      opt.textContent = city;
      citySelect.appendChild(opt);
    });
  }

  const params = new URLSearchParams(window.location.search);
  const initialCat = params.get("category");
  if (initialCat && categorySelect && [...categorySelect.options].some((o) => o.value === initialCat)) {
    categorySelect.value = initialCat;
  }

  function applyFilters() {
    const q = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const cat = categorySelect ? categorySelect.value : "all";
    const city = citySelect ? citySelect.value : "all";
    const priceBand = priceSelect ? priceSelect.value : "all";
    const sortBy = sortSelect ? sortSelect.value : "default";

    let filtered = PRODUCTS.filter((p) => {
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.supplier.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q);
      const matchesCat = cat === "all" || p.category === cat;
      const matchesCity = city === "all" || p.city === city;

      let matchesPrice = true;
      if (priceBand === "under-100") matchesPrice = p.unit === "kg" && p.price <= 100;
      else if (priceBand === "100-500") matchesPrice = p.unit === "kg" && p.price > 100;
      else if (priceBand === "quintal") matchesPrice = p.unit === "quintal";

      return matchesQuery && matchesCat && matchesCity && matchesPrice;
    });

    if (sortBy === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "moq-asc") {
      filtered.sort((a, b) => a.moq - b.moq);
    }

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} wholesale lots`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>No matching wholesale lots found</h3>
          <p>Try clearing one of your filters or searching a different Odisha city or produce item.</p>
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
        <div style="display:flex; gap:8px; margin-bottom:10px;">
          <span class="badge badge-forest">${p.categoryLabel}</span>
          ${p.organic ? '<span class="badge badge-earth">Organic</span>' : ""}
        </div>
        <h2 id="modal-product-title" style="font-size:1.45rem;">${p.name}</h2>
        <p style="font-size:0.9rem; color:var(--text-muted); margin-top:8px;">${p.description}</p>
        <div class="spec-list">
          <div class="spec-row"><span>Origin Hub</span><strong>${p.city}, ${p.state}</strong></div>
          <div class="spec-row"><span>Wholesale Price</span><strong>${formatINR(p.price)} / ${p.unit}</strong></div>
          <div class="spec-row"><span>Minimum Order (MOQ)</span><strong>${p.moq} ${p.unit}</strong></div>
          <div class="spec-row"><span>Available Stock</span><strong>${p.stock} ${p.unit}</strong></div>
          <div class="spec-row"><span>Quality Grade</span><strong>${p.grade}</strong></div>
          <div class="spec-row"><span>Verified Supplier</span><strong>${p.supplier}</strong></div>
        </div>
        <div class="field" style="margin-bottom:14px;">
          <label for="modal-qty">Required Bulk Quantity (${p.unit}, min ${p.moq})</label>
          <input id="modal-qty" type="number" class="input" min="${p.moq}" max="${p.stock}" value="${p.moq}" />
        </div>
        <button type="button" class="btn btn-primary btn-block" onclick="addModalProductToCart('${p.id}')">
          Add to Bulk Enquiry Cart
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
        <h3 style="font-size:1.1rem;">Bulk Enquiry Desk</h3>
        <small style="color:var(--text-muted);">Saved locally in browser (Demo)</small>
      </div>
      <button type="button" class="btn btn-outline btn-sm" onclick="closeCartDrawer()">Close</button>
    </div>
    <div class="drawer-tabs">
      <button type="button" class="drawer-tab active" id="tab-cart" onclick="switchDrawerTab('cart')">Active Cart</button>
      <button type="button" class="drawer-tab" id="tab-history" onclick="switchDrawerTab('history')">Submitted History</button>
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
  showToast(`Added ${product.name} to enquiry cart`);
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
    footer.innerHTML = `<p style="font-size:0.8rem; color:var(--text-muted);">Enquiries are stored locally for college demo verification.</p>`;
    if (history.length === 0) {
      body.innerHTML = `
        <div class="empty-state">
          <h3>No enquiries submitted yet</h3>
          <p>Add wholesale products to your cart and submit a bulk enquiry to track it here.</p>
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
          <p style="color:var(--text-muted); margin-bottom:6px;">${h.businessName} (${h.city}) &middot; ${h.date}</p>
          <ul style="padding-left:16px; margin-bottom:8px;">
            ${h.items.map((i) => `<li>${i.name} — ${i.qty} ${i.unit}</li>`).join("")}
          </ul>
          <strong>Est. Lot Value: ${formatINR(h.estimatedTotal)}</strong>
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
        <h3>Your enquiry cart is empty</h3>
        <p>Browse Odisha wholesale lots and add items to build a structured B2B enquiry.</p>
        <a href="marketplace.html" class="btn btn-primary btn-sm">Explore Marketplace</a>
      </div>
    `;
    footer.innerHTML = "";
    return;
  }

  let estimatedTotal = 0;
  body.innerHTML = cart
    .map((entry) => {
      const p = PRODUCTS.find((item) => item.id === entry.id);
      if (!p) return "";
      const subtotal = p.price * entry.qty;
      estimatedTotal += subtotal;
      return `
        <div class="cart-item">
          <div class="cart-item-top">
            <div>
              <div class="cart-item-title">${p.name}</div>
              <small style="color:var(--text-muted);">${p.city} &middot; ${formatINR(p.price)}/${p.unit} (MOQ: ${p.moq})</small>
            </div>
            <button type="button" class="cart-remove" onclick="removeFromCart('${p.id}')">Remove</button>
          </div>
          <div class="cart-controls">
            <label style="font-size:0.8rem; color:var(--text-muted);">
              Qty (${p.unit}):
              <input type="number" class="qty-input" min="${p.moq}" value="${entry.qty}" onchange="updateCartQty('${p.id}', this.value)" />
            </label>
            <strong style="font-size:0.9rem;">${formatINR(subtotal)}</strong>
          </div>
        </div>
      `;
    })
    .join("");

  footer.innerHTML = `
    <div style="display:flex; justify-content:space-between; margin-bottom:12px; font-weight:700;">
      <span>Estimated Wholesale Value</span>
      <span>${formatINR(estimatedTotal)}</span>
    </div>
    <form id="enquiry-checkout-form" style="display:grid; gap:8px;">
      <input type="text" id="enq-business" class="input" placeholder="Your Business / Shop Name *" required />
      <input type="text" id="enq-city" class="input" placeholder="Delivery City (e.g., Bargarh) *" required />
      <input type="tel" id="enq-phone" class="input" placeholder="Phone / WhatsApp Number *" required />
      <button type="submit" class="btn btn-primary btn-block">Submit Bulk Enquiry</button>
    </form>
  `;

  document.getElementById("enquiry-checkout-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const businessName = document.getElementById("enq-business").value.trim();
    const city = document.getElementById("enq-city").value.trim();
    const phone = document.getElementById("enq-phone").value.trim();
    if (!businessName || !city || !phone) return;

    const detailedItems = cart
      .map((entry) => {
        const p = PRODUCTS.find((item) => item.id === entry.id);
        return p ? { name: p.name, qty: entry.qty, unit: p.unit, price: p.price } : null;
      })
      .filter(Boolean);

    const record = {
      refId: "AV-" + Math.floor(100000 + Math.random() * 900000),
      businessName,
      city,
      phone,
      date: new Date().toLocaleDateString("en-IN"),
      status: "Pending Review",
      estimatedTotal,
      items: detailedItems,
    };

    const history = getHistory();
    history.unshift(record);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    saveCart([]);
    switchDrawerTab("history");
    showToast(`Enquiry ${record.refId} submitted!`);
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const feedback = document.getElementById("contact-feedback");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("c-name").value.trim();
    const email = document.getElementById("c-email").value.trim();
    const role = document.getElementById("c-role").value;
    const city = document.getElementById("c-city").value.trim();
    const message = document.getElementById("c-message").value.trim();

    if (name.length < 2 || !email.includes("@") || message.length < 10) {
      feedback.className = "form-feedback error";
      feedback.textContent =
        "Please enter a valid name, email address, and a message of at least 10 characters.";
      return;
    }

    const existing = JSON.parse(localStorage.getItem(CONTACT_KEY) || "[]");
    const refId = "MSG-" + Math.floor(1000 + Math.random() * 9000);
    existing.unshift({ refId, name, email, role, city, message, date: new Date().toLocaleString("en-IN") });
    localStorage.setItem(CONTACT_KEY, JSON.stringify(existing));

    feedback.className = "form-feedback success";
    feedback.textContent = `Thank you, ${name}. Your ${role} enquiry (${refId}) has been recorded for our Odisha Trade Desk (demo confirmation).`;
    form.reset();
    showToast(`Message ${refId} sent`);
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