/* ==========================================================================
   Cyhara Fashion — Menu Loading, Filtering & WhatsApp Ordering
   ========================================================================== */

// Store Configuration (Swap in your live WhatsApp number here)
const WHATSAPP_NUMBER = "2348000000000"; // Digits only, including country code
const WHATSAPP_DISPLAY = "+234 800 000 0000"; // Readable format shown in footer
const BRAND_NAME = "Cyhara Fashion";
const CURRENCY_SYMBOL = "₦";
const DELIVERY_FEE = 1000;
const SPECIAL_ITEM_ID = 1; // ID of the featured "Today's Special" item

// Application State: Remembers loaded items, active filters, cart, and delivery option
const state = {
  allItems: [],
  specialItem: null,
  activeCategory: "All",
  searchQuery: "",
  deliverySelected: false,
  selectedQuantities: {}, // Maps item.id -> chosen card quantity (default 1)
  cart: [] // Each entry: { id, name, price, quantity }
};

// Cached DOM References
const todaysSpecialEl = document.getElementById("todays-special");
const specialTitleEl = document.getElementById("special-title");
const specialDescriptionEl = document.getElementById("special-description");
const specialPriceEl = document.getElementById("special-price");
const specialAddBtnEl = document.getElementById("special-add-btn");
const specialBtnLabelEl = document.getElementById("special-btn-label");
const categoryFiltersEl = document.getElementById("category-filters");
const searchInputEl = document.getElementById("search-input");
const statusMessageEl = document.getElementById("status-message");
const menuGridEl = document.getElementById("menu-grid");
const navCartCountEl = document.getElementById("nav-cart-count");
const orderCountEl = document.getElementById("order-count");
const orderItemsEl = document.getElementById("order-items");
const deliveryCheckboxEl = document.getElementById("delivery-checkbox");
const orderSubtotalEl = document.getElementById("order-subtotal");
const orderDeliveryEl = document.getElementById("order-delivery");
const orderTotalEl = document.getElementById("order-total");
const clearOrderBtnEl = document.getElementById("clear-order-btn");
const whatsappCheckoutBtnEl = document.getElementById("whatsapp-checkout-btn");
const footerWhatsappLinkEl = document.getElementById("footer-whatsapp-link");

/**
 * Formats a number as Nigerian Naira with commas (e.g., 28000 -> "₦28,000").
 */
function formatPrice(amount) {
  const numericAmount = Number(amount) || 0;
  const formattedNumber = new Intl.NumberFormat("en-NG", {
    maximumFractionDigits: 0
  }).format(numericAmount);
  return `${CURRENCY_SYMBOL}${formattedNumber}`;
}

/**
 * Builds a pre-filled WhatsApp link for a single menu item and quantity.
 */
function buildSingleItemWhatsAppUrl(item, quantity = 1) {
  const itemSubtotal = item.price * quantity;
  const deliveryCost = state.deliverySelected ? DELIVERY_FEE : 0;
  const grandTotal = itemSubtotal + deliveryCost;

  const deliveryLine = state.deliverySelected
    ? `Delivery: ${formatPrice(deliveryCost)}\n`
    : "Delivery: Pickup (₦0)\n";

  const message =
    `Hello ${BRAND_NAME}, I would like to order:\n` +
    `- ${item.name} x${quantity} (${formatPrice(itemSubtotal)})\n` +
    deliveryLine +
    `Total: ${formatPrice(grandTotal)}`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a pre-filled WhatsApp link containing all items in the order cart.
 */
function buildCartWhatsAppUrl() {
  const lines = state.cart.map((item) => {
    const lineTotal = item.price * item.quantity;
    return `- ${item.name} x${item.quantity} (${formatPrice(lineTotal)})`;
  });

  const subtotal = state.cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryCost = state.deliverySelected ? DELIVERY_FEE : 0;
  const grandTotal = subtotal + deliveryCost;

  const deliveryLine = state.deliverySelected
    ? `Delivery: ${formatPrice(deliveryCost)}`
    : "Delivery: Pickup (₦0)";

  const message =
    `Hello ${BRAND_NAME}, I would like to place an order:\n` +
    `${lines.join("\n")}\n\n` +
    `Subtotal: ${formatPrice(subtotal)}\n` +
    `${deliveryLine}\n` +
    `Total: ${formatPrice(grandTotal)}`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Creates a crisp inline SVG icon ("whatsapp" or "bag") without external icon libraries.
 */
function createIconSvg(type) {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("btn-icon");

  const path = document.createElementNS(svgNS, "path");

  if (type === "whatsapp") {
    svg.setAttribute("fill", "currentColor");
    path.setAttribute(
      "d",
      "M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.08c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.12 0-1.48.78-2.21 1.05-2.51.28-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.76-.89.96-1.19.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.07.13.07.73-.17 1.41z"
    );
  } else {
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    path.setAttribute(
      "d",
      "M6 7h12l1 13H5L6 7zm3 0V5a3 3 0 0 1 6 0v2"
    );
  }

  svg.appendChild(path);
  return svg;
}

/**
 * Displays a status, empty-search, or error message inside #status-message.
 */
function showStatusMessage(text, showResetButton = false) {
  statusMessageEl.textContent = "";

  const messageParagraph = document.createElement("p");
  messageParagraph.textContent = text;
  statusMessageEl.appendChild(messageParagraph);

  if (showResetButton) {
    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "btn-add";
    resetBtn.textContent = "Show All Items";
    resetBtn.addEventListener("click", () => {
      state.activeCategory = "All";
      state.searchQuery = "";
      searchInputEl.value = "";
      renderCategoryFilters();
      renderMenu();
    });
    statusMessageEl.appendChild(resetBtn);
  }

  statusMessageEl.hidden = false;
}

/**
 * Hides the status message box when items are visible.
 */
function hideStatusMessage() {
  statusMessageEl.hidden = true;
  statusMessageEl.textContent = "";
}

/**
 * Creates category filter buttons dynamically from the categories in menu.json.
 */
function renderCategoryFilters() {
  categoryFiltersEl.textContent = "";

  const uniqueCategories = Array.from(
    new Set(state.allItems.map((item) => item.category).filter(Boolean))
  );
  const categories = ["All", ...uniqueCategories];

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-btn";
    button.textContent = category;

    const isActive =
      category.toLowerCase() === state.activeCategory.toLowerCase();
    if (isActive) {
      button.classList.add("is-active");
    }
    button.setAttribute("aria-pressed", String(isActive));

    button.addEventListener("click", () => {
      state.activeCategory = category;
      renderCategoryFilters();
      renderMenu();
    });

    categoryFiltersEl.appendChild(button);
  });
}

/**
 * Filters state.allItems and builds one safe DOM card for each matching item.
 */
function renderMenu() {
  menuGridEl.textContent = "";

  const normalizedSearch = state.searchQuery.trim().toLowerCase();
  const normalizedCategory = state.activeCategory.trim().toLowerCase();

  const filteredItems = state.allItems.filter((item) => {
    const matchesCategory =
      normalizedCategory === "all" ||
      item.category.toLowerCase() === normalizedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(normalizedSearch) ||
      item.description.toLowerCase().includes(normalizedSearch);
    return matchesCategory && matchesSearch;
  });

  if (filteredItems.length === 0) {
    showStatusMessage("No dresses matched your current filter or search.", true);
    return;
  }

  hideStatusMessage();

  filteredItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "menu-card";

    // Category badge
    const badge = document.createElement("span");
    badge.className = "card-badge";
    badge.textContent = item.category;
    card.appendChild(badge);

    // Item name
    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = item.name;
    card.appendChild(title);

    // Item description
    const description = document.createElement("p");
    description.className = "card-description";
    description.textContent = item.description;
    card.appendChild(description);

    // Footer with formatted price, +/− quantity controls & action buttons
    const footer = document.createElement("div");
    footer.className = "card-footer";

    let selectedQty = state.selectedQuantities[item.id] || 1;

    const priceRow = document.createElement("div");
    priceRow.className = "card-price-row";

    const price = document.createElement("p");
    price.className = "card-price";
    price.textContent = formatPrice(item.price * selectedQty);
    priceRow.appendChild(price);

    const qtyControls = document.createElement("div");
    qtyControls.className = "card-qty-controls";

    const cardMinusBtn = document.createElement("button");
    cardMinusBtn.type = "button";
    cardMinusBtn.className = "qty-btn";
    cardMinusBtn.setAttribute("aria-label", `Decrease quantity of ${item.name}`);
    cardMinusBtn.textContent = "−";

    const cardQtyValue = document.createElement("span");
    cardQtyValue.className = "card-qty-value";
    cardQtyValue.textContent = String(selectedQty);

    const cardPlusBtn = document.createElement("button");
    cardPlusBtn.type = "button";
    cardPlusBtn.className = "qty-btn";
    cardPlusBtn.setAttribute("aria-label", `Increase quantity of ${item.name}`);
    cardPlusBtn.textContent = "+";

    qtyControls.appendChild(cardMinusBtn);
    qtyControls.appendChild(cardQtyValue);
    qtyControls.appendChild(cardPlusBtn);
    priceRow.appendChild(qtyControls);
    footer.appendChild(priceRow);

    const actions = document.createElement("div");
    actions.className = "card-actions";

    // Direct WhatsApp Order Link (pre-filled with item name, quantity, and total)
    const whatsappLink = document.createElement("a");
    whatsappLink.className = "btn-whatsapp";
    whatsappLink.href = buildSingleItemWhatsAppUrl(item, selectedQty);
    whatsappLink.target = "_blank";
    whatsappLink.rel = "noopener noreferrer";
    whatsappLink.appendChild(createIconSvg("whatsapp"));

    const whatsappLabel = document.createElement("span");
    whatsappLabel.textContent = "Order on WhatsApp";
    whatsappLink.appendChild(whatsappLabel);
    actions.appendChild(whatsappLink);

    function syncCardSelection() {
      state.selectedQuantities[item.id] = selectedQty;
      cardQtyValue.textContent = String(selectedQty);
      price.textContent = formatPrice(item.price * selectedQty);
      whatsappLink.href = buildSingleItemWhatsAppUrl(item, selectedQty);
    }

    cardMinusBtn.addEventListener("click", () => {
      if (selectedQty > 1) {
        selectedQty -= 1;
        syncCardSelection();
      }
    });

    cardPlusBtn.addEventListener("click", () => {
      selectedQty += 1;
      syncCardSelection();
    });

    // Secondary Add-to-Order button (combines multiple items in cart)
    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn-add";
    addBtn.appendChild(createIconSvg("bag"));

    const addLabel = document.createElement("span");
    addLabel.textContent = "Add to Order";
    addBtn.appendChild(addLabel);

    addBtn.addEventListener("click", () => {
      addToCart(item, selectedQty);
      // Brief visual feedback so the user knows the item was added
      addLabel.textContent = "Added!";
      setTimeout(() => {
        addLabel.textContent = "Add to Order";
      }, 900);
    });
    actions.appendChild(addBtn);

    footer.appendChild(actions);
    card.appendChild(footer);
    menuGridEl.appendChild(card);
  });
}

/**
 * Adds a dress (with chosen quantity) to state.cart or increases its quantity.
 */
function addToCart(item, quantity = 1) {
  const existing = state.cart.find((entry) => entry.id === item.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    state.cart.push({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity
    });
  }
  renderCart();
}

/**
 * Updates item quantity in state.cart; removes the item if quantity hits 0.
 */
function changeCartQuantity(itemId, delta) {
  const index = state.cart.findIndex((entry) => entry.id === itemId);
  if (index === -1) return;

  state.cart[index].quantity += delta;
  if (state.cart[index].quantity <= 0) {
    state.cart.splice(index, 1);
  }
  renderCart();
}

/**
 * Updates the Order Summary box, delivery fee, live totals, and WhatsApp checkout link.
 */
function renderCart() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryCost =
    totalItems > 0 && state.deliverySelected ? DELIVERY_FEE : 0;
  const grandTotal = subtotal + deliveryCost;

  navCartCountEl.textContent = String(totalItems);
  orderCountEl.textContent = String(totalItems);
  orderSubtotalEl.textContent = formatPrice(subtotal);
  orderDeliveryEl.textContent = formatPrice(deliveryCost);
  orderTotalEl.textContent = formatPrice(grandTotal);

  orderItemsEl.textContent = "";

  if (state.cart.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "order-empty";
    emptyMsg.textContent =
      "No items added yet. Tap Add to Order on any piece above, or click Order on WhatsApp for an instant single-item inquiry.";
    orderItemsEl.appendChild(emptyMsg);

    clearOrderBtnEl.hidden = true;
    whatsappCheckoutBtnEl.classList.add("is-disabled");
    whatsappCheckoutBtnEl.setAttribute("aria-disabled", "true");
    whatsappCheckoutBtnEl.href = "#order-summary";
    return;
  }

  clearOrderBtnEl.hidden = false;
  whatsappCheckoutBtnEl.classList.remove("is-disabled");
  whatsappCheckoutBtnEl.setAttribute("aria-disabled", "false");
  whatsappCheckoutBtnEl.href = buildCartWhatsAppUrl();

  state.cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "order-item-row";

    const info = document.createElement("div");
    info.className = "order-item-info";

    const nameEl = document.createElement("span");
    nameEl.className = "order-item-name";
    nameEl.textContent = item.name;

    const linePriceEl = document.createElement("span");
    linePriceEl.textContent = formatPrice(item.price * item.quantity);

    info.appendChild(nameEl);
    info.appendChild(linePriceEl);
    row.appendChild(info);

    const controls = document.createElement("div");
    controls.className = "order-item-controls";

    const minusBtn = document.createElement("button");
    minusBtn.type = "button";
    minusBtn.className = "qty-btn";
    minusBtn.setAttribute("aria-label", `Decrease quantity of ${item.name}`);
    minusBtn.textContent = "−";
    minusBtn.addEventListener("click", () => changeCartQuantity(item.id, -1));

    const qtyText = document.createElement("span");
    qtyText.textContent = `Qty: ${item.quantity}`;

    const plusBtn = document.createElement("button");
    plusBtn.type = "button";
    plusBtn.className = "qty-btn";
    plusBtn.setAttribute("aria-label", `Increase quantity of ${item.name}`);
    plusBtn.textContent = "+";
    plusBtn.addEventListener("click", () => changeCartQuantity(item.id, 1));

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "btn-text";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () =>
      changeCartQuantity(item.id, -item.quantity)
    );

    controls.appendChild(minusBtn);
    controls.appendChild(qtyText);
    controls.appendChild(plusBtn);
    controls.appendChild(removeBtn);
    row.appendChild(controls);

    orderItemsEl.appendChild(row);
  });
}

/**
 * Fetches menu.json safely and renders the collection.
 */
async function loadMenu() {
  showStatusMessage("Loading collection...");

  try {
    const response = await fetch("menu.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Could not load menu.json (HTTP ${response.status})`);
    }

    const rawData = await response.json();
    if (!Array.isArray(rawData)) {
      throw new Error("menu.json must contain a list (array) of items.");
    }

    // Normalize each item with safe fallback values
    state.allItems = rawData.map((item, index) => ({
      id: item.id ?? index + 1,
      name: String(item.name || "Untitled Item").trim(),
      category: String(item.category || "Uncategorized").trim(),
      price: Number(item.price) || 0,
      description: String(item.description || "No description available.").trim(),
      special: Boolean(item.special)
    }));

    if (state.allItems.length === 0) {
      showStatusMessage("No items are available in menu.json yet.");
      return;
    }

    renderTodaysSpecial();
    renderCategoryFilters();
    renderMenu();
  } catch (error) {
    console.error("Error loading menu:", error);
    const localFileTip =
      window.location.protocol === "file:"
        ? " Note: Browsers block loading menu.json directly from a folder. Please open this project with a local server (such as VS Code Live Server)."
        : "";
    showStatusMessage(
      `Sorry, we could not load the collection right now.${localFileTip}`
    );
  }
}

/**
 * Highlights one featured piece in the "Today's Special" banner.
 */
function renderTodaysSpecial() {
  if (!todaysSpecialEl || state.allItems.length === 0) return;

  const featured =
    state.allItems.find((item) => item.special) ||
    state.allItems.find((item) => item.id === SPECIAL_ITEM_ID) ||
    state.allItems[0];

  state.specialItem = featured;
  specialTitleEl.textContent = featured.name;
  specialDescriptionEl.textContent = featured.description;
  specialPriceEl.textContent = formatPrice(featured.price);
  todaysSpecialEl.hidden = false;
}

/**
 * Syncs the footer WhatsApp link with WHATSAPP_NUMBER and WHATSAPP_DISPLAY.
 */
function initFooterContact() {
  if (footerWhatsappLinkEl) {
    footerWhatsappLinkEl.href = `https://wa.me/${WHATSAPP_NUMBER}`;
    footerWhatsappLinkEl.textContent = WHATSAPP_DISPLAY;
  }
}

// Event Listeners
specialAddBtnEl.addEventListener("click", () => {
  if (!state.specialItem) return;
  addToCart(state.specialItem, 1);
  specialBtnLabelEl.textContent = "Added!";
  setTimeout(() => {
    specialBtnLabelEl.textContent = "Add Special to Order";
  }, 900);
});

searchInputEl.addEventListener("input", (event) => {
  state.searchQuery = event.target.value;
  renderMenu();
});

clearOrderBtnEl.addEventListener("click", () => {
  state.cart = [];
  renderCart();
});

deliveryCheckboxEl.addEventListener("change", (event) => {
  state.deliverySelected = event.target.checked;
  renderCart();
  renderMenu();
});

// Initialize Page
document.addEventListener("DOMContentLoaded", () => {
  initFooterContact();
  renderCart();
  loadMenu();
});
