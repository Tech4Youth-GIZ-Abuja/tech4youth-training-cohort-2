const WHATSAPP_NUMBER = "2348000000000";
const WHATSAPP_DISPLAY = "+234 800 000 0000";
const BRAND_NAME = "Cyhara Fashion";
const CURRENCY_SYMBOL = "₦";
const DELIVERY_FEE = 2500;

const state = {
  allItems: [],
  specialItem: null,
  activeCategory: "All",
  searchQuery: "",
  deliverySelected: false,
  selectedQuantities: {},
  cart: []
};

const elements = {
  todaysSpecial: document.getElementById("todays-special"),
  specialTitle: document.getElementById("special-title"),
  specialDescription: document.getElementById("special-description"),
  specialPrice: document.getElementById("special-price"),
  specialAddBtn: document.getElementById("special-add-btn"),
  specialBtnLabel: document.getElementById("special-btn-label"),
  categoryFilters: document.getElementById("category-filters"),
  searchInput: document.getElementById("search-input"),
  statusMessage: document.getElementById("status-message"),
  menuGrid: document.getElementById("menu-grid"),
  navCartCount: document.getElementById("nav-cart-count"),
  orderCount: document.getElementById("order-count"),
  orderItems: document.getElementById("order-items"),
  deliveryCheckbox: document.getElementById("delivery-checkbox"),
  orderSubtotal: document.getElementById("order-subtotal"),
  orderDelivery: document.getElementById("order-delivery"),
  orderTotal: document.getElementById("order-total"),
  clearOrderBtn: document.getElementById("clear-order-btn"),
  whatsappCheckout: document.getElementById("whatsapp-checkout-btn"),
  footerWhatsappLink: document.getElementById("footer-whatsapp-link"),
  customerName: document.getElementById("customer-name"),
  customerNote: document.getElementById("customer-note"),
  storeStatus: document.getElementById("store-status")
};

function formatPrice(amount) {
  const number = new Intl.NumberFormat("en-NG", {
    maximumFractionDigits: 0
  }).format(Number(amount) || 0);
  return `${CURRENCY_SYMBOL}${number}`;
}

function getCategoryLabel(category) {
  return category === "Accessories" ? "Custom & Accessories" : category;
}

function matchesCategory(itemCategory, filterCategory) {
  if (filterCategory === "All") return true;
  return getCategoryLabel(itemCategory) === filterCategory;
}

function getCustomerDetails() {
  const name = elements.customerName.value.trim();
  const note = elements.customerNote.value.trim();
  return { name, note };
}

function buildWhatsAppUrl(cartItems = []) {
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryCost =
    totalQuantity > 0 && state.deliverySelected ? DELIVERY_FEE : 0;
  const grandTotal = subtotal + deliveryCost;
  const details = getCustomerDetails();

  const itemLines =
    cartItems.length === 0
      ? ""
      : cartItems
          .map(
            (item) =>
              `- ${item.name} x${item.quantity} (${formatPrice(
                item.price * item.quantity
              )})`
          )
          .join("\n");

  const messageLines = [
    `Hello ${BRAND_NAME}, I would like to place an order:`
  ];

  if (itemLines) messageLines.push(itemLines);
  if (details.name) messageLines.push(`\nCustomer name: ${details.name}`);
  if (details.note) messageLines.push(`Size/delivery note: ${details.note}`);

  messageLines.push(
    `\nSubtotal: ${formatPrice(subtotal)}`,
    `Delivery: ${
      deliveryCost > 0
        ? formatPrice(deliveryCost) + " (Abuja dispatch)"
        : "₦0"
    }`,
    `Grand total: ${formatPrice(grandTotal)}`
  );

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    messageLines.join("\n")
  )}`;
}

function showStatusMessage(text, showResetButton = false) {
  elements.statusMessage.textContent = "";

  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  elements.statusMessage.appendChild(paragraph);

  if (showResetButton) {
    const resetButton = document.createElement("button");
    resetButton.type = "button";
    resetButton.className = "btn-add";
    resetButton.textContent = "Show All Items";
    resetButton.addEventListener("click", () => {
      state.activeCategory = "All";
      state.searchQuery = "";
      elements.searchInput.value = "";
      renderCategoryFilters();
      renderMenu();
    });
    elements.statusMessage.appendChild(resetButton);
  }

  elements.statusMessage.hidden = false;
}

function hideStatusMessage() {
  elements.statusMessage.hidden = true;
  elements.statusMessage.textContent = "";
}

function renderCategoryFilters() {
  elements.categoryFilters.textContent = "";
  const categories = ["All", "Women", "Children", "Custom & Accessories"];

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-btn";
    button.textContent = category;

    const active = category === state.activeCategory;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));

    button.addEventListener("click", () => {
      state.activeCategory = category;
      renderCategoryFilters();
      renderMenu();
    });

    elements.categoryFilters.appendChild(button);
  });
}

function createIconSvg(type) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("btn-icon");

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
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
    path.setAttribute(
      "d",
      "M6 7h12l1 13H5L6 7zm3 0V5a3 3 0 0 1 6 0v2"
    );
  }
  svg.appendChild(path);
  return svg;
}

function renderMenu() {
  elements.menuGrid.textContent = "";
  const search = state.searchQuery.trim().toLowerCase();

  const filteredItems = state.allItems.filter((item) => {
    const categoryMatches = matchesCategory(item.category, state.activeCategory);
    const searchMatches =
      !search ||
      item.name.toLowerCase().includes(search) ||
      item.description.toLowerCase().includes(search);
    return categoryMatches && searchMatches;
  });

  if (filteredItems.length === 0) {
    showStatusMessage("No pieces matched your filter or search.", true);
    return;
  }

  hideStatusMessage();

  filteredItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "menu-card";

    const badge = document.createElement("span");
    badge.className = "card-badge";
    badge.textContent = getCategoryLabel(item.category);

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = item.name;

    const description = document.createElement("p");
    description.className = "card-description";
    description.textContent = item.description;

    const footer = document.createElement("div");
    footer.className = "card-footer";

    const priceRow = document.createElement("div");
    priceRow.className = "card-price-row";
    let selectedQuantity = state.selectedQuantities[item.id] || 1;

    const price = document.createElement("p");
    price.className = "card-price";
    price.textContent = formatPrice(item.price * selectedQuantity);

    const quantityControls = document.createElement("div");
    quantityControls.className = "card-qty-controls";

    const minusButton = document.createElement("button");
    minusButton.type = "button";
    minusButton.className = "qty-btn";
    minusButton.textContent = "−";
    minusButton.setAttribute("aria-label", `Decrease quantity of ${item.name}`);

    const quantityValue = document.createElement("span");
    quantityValue.className = "card-qty-value";
    quantityValue.textContent = String(selectedQuantity);

    const plusButton = document.createElement("button");
    plusButton.type = "button";
    plusButton.className = "qty-btn";
    plusButton.textContent = "+";
    plusButton.setAttribute("aria-label", `Increase quantity of ${item.name}`);

    quantityControls.append(minusButton, quantityValue, plusButton);
    priceRow.append(price, quantityControls);
    footer.appendChild(priceRow);

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "btn-add";
    addButton.append(createIconSvg("bag"));

    const addLabel = document.createElement("span");
    addLabel.textContent = "Add to Order";
    addButton.appendChild(addLabel);

    const directLink = document.createElement("a");
    directLink.className = "btn-whatsapp";
    directLink.target = "_blank";
    directLink.rel = "noopener noreferrer";
    directLink.append(createIconSvg("whatsapp"));
    const directLabel = document.createElement("span");
    directLabel.textContent = "Order on WhatsApp";
    directLink.appendChild(directLabel);

    function syncCard() {
      state.selectedQuantities[item.id] = selectedQuantity;
      quantityValue.textContent = String(selectedQuantity);
      price.textContent = formatPrice(item.price * selectedQuantity);
      const singleItemCart = [{
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: selectedQuantity
      }];
      directLink.href = buildWhatsAppUrl(singleItemCart);
    }

    syncCard();

    minusButton.addEventListener("click", () => {
      if (selectedQuantity > 1) {
        selectedQuantity -= 1;
        syncCard();
      }
    });

    plusButton.addEventListener("click", () => {
      selectedQuantity += 1;
      syncCard();
    });

    addButton.addEventListener("click", () => {
      addToCart(item, selectedQuantity);
      addLabel.textContent = "Added!";
      window.setTimeout(() => {
        addLabel.textContent = "Add to Order";
      }, 900);
    });

    actions.append(directLink, addButton);
    footer.appendChild(actions);
    card.append(badge, title, description, footer);
    elements.menuGrid.appendChild(card);
  });
}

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

function changeCartQuantity(itemId, delta) {
  const item = state.cart.find((entry) => entry.id === itemId);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter((entry) => entry.id !== itemId);
  }
  renderCart();
}

function renderCart() {
  const totalQuantity = state.cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const subtotal = state.cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryCost =
    totalQuantity > 0 && state.deliverySelected ? DELIVERY_FEE : 0;
  const grandTotal = subtotal + deliveryCost;

  elements.navCartCount.textContent = String(totalQuantity);
  elements.orderCount.textContent = String(totalQuantity);
  elements.orderSubtotal.textContent = formatPrice(subtotal);
  elements.orderDelivery.textContent = formatPrice(deliveryCost);
  elements.orderTotal.textContent = formatPrice(grandTotal);
  elements.orderItems.textContent = "";

  if (state.cart.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "order-empty";
    emptyMessage.textContent = "No items added yet.";
    elements.orderItems.appendChild(emptyMessage);
    elements.clearOrderBtn.hidden = true;
    elements.deliveryCheckbox.checked = false;
    state.deliverySelected = false;
    elements.whatsappCheckout.classList.add("is-disabled");
    elements.whatsappCheckout.setAttribute("aria-disabled", "true");
    elements.whatsappCheckout.href = "#order-summary";
    return;
  }

  elements.clearOrderBtn.hidden = false;
  elements.whatsappCheckout.classList.remove("is-disabled");
  elements.whatsappCheckout.setAttribute("aria-disabled", "false");
  elements.whatsappCheckout.href = buildWhatsAppUrl(state.cart);

  state.cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "order-item-row";

    const info = document.createElement("div");
    info.className = "order-item-info";
    const name = document.createElement("span");
    name.className = "order-item-name";
    name.textContent = item.name;
    const linePrice = document.createElement("span");
    linePrice.textContent = formatPrice(item.price * item.quantity);
    info.append(name, linePrice);

    const controls = document.createElement("div");
    controls.className = "order-item-controls";
    const minus = document.createElement("button");
    minus.type = "button";
    minus.className = "qty-btn";
    minus.textContent = "−";
    minus.setAttribute("aria-label", `Decrease quantity of ${item.name}`);
    minus.addEventListener("click", () => changeCartQuantity(item.id, -1));

    const quantity = document.createElement("span");
    quantity.textContent = `Qty: ${item.quantity}`;

    const plus = document.createElement("button");
    plus.type = "button";
    plus.className = "qty-btn";
    plus.textContent = "+";
    plus.setAttribute("aria-label", `Increase quantity of ${item.name}`);
    plus.addEventListener("click", () => changeCartQuantity(item.id, 1));

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "btn-text";
    remove.textContent = "Remove";
    remove.addEventListener("click", () =>
      changeCartQuantity(item.id, -item.quantity)
    );

    controls.append(minus, quantity, plus, remove);
    row.append(info, controls);
    elements.orderItems.appendChild(row);
  });
}

function renderTodaysSpecial() {
  const featured =
    state.allItems.find((item) => item.featured) || state.allItems[0];
  if (!featured) return;

  state.specialItem = featured;
  elements.specialTitle.textContent = featured.name;
  elements.specialDescription.textContent = featured.description;
  elements.specialPrice.textContent = formatPrice(featured.price);
  elements.todaysSpecial.hidden = false;
}

function updateStoreStatus() {
  const parts = new Intl.DateTimeFormat("en-NG", {
    timeZone: "Africa/Lagos",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(new Date());

  const values = Object.fromEntries(
    parts
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, part.value])
  );
  const hour = Number(values.hour);
  const minute = Number(values.minute);
  const minutesNow = hour * 60 + minute;
  const open = values.weekday !== "Sunday" &&
    minutesNow >= 7 * 60 &&
    minutesNow < 17 * 60;

  elements.storeStatus.textContent = open ? "Open now" : "Closed";
  elements.storeStatus.classList.toggle("is-open", open);
  elements.storeStatus.classList.toggle("is-closed", !open);
}

async function loadMenu() {
  showStatusMessage("Loading collection...");
  try {
    const response = await fetch("menu.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Could not load menu.json (HTTP ${response.status})`);
    }

    const rawItems = await response.json();
    if (!Array.isArray(rawItems)) {
      throw new Error("menu.json must contain an array.");
    }

    state.allItems = rawItems.map((item, index) => ({
      id: item.id ?? index + 1,
      name: String(item.name || "Untitled item").trim(),
      category: String(item.category || "Uncategorized").trim(),
      price: Number(item.price) || 0,
      description: String(item.description || "No description available").trim(),
      featured: Boolean(item.featured)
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
    const serverTip =
      window.location.protocol === "file:"
        ? " Open this project through a local web server so the browser can load menu.json."
        : "";
    showStatusMessage(`Could not load the collection.${serverTip}`);
  }
}

elements.specialAddBtn.addEventListener("click", () => {
  if (!state.specialItem) return;
  addToCart(state.specialItem, 1);
  elements.specialBtnLabel.textContent = "Added!";
  window.setTimeout(() => {
    elements.specialBtnLabel.textContent = "Add Special to Order";
  }, 900);
});

elements.searchInput.addEventListener("input", (event) => {
  state.searchQuery = event.target.value;
  renderMenu();
});

elements.clearOrderBtn.addEventListener("click", () => {
  state.cart = [];
  renderCart();
});

elements.deliveryCheckbox.addEventListener("change", (event) => {
  state.deliverySelected = event.target.checked;
  renderCart();
  renderMenu();
});

[elements.customerName, elements.customerNote].forEach((field) => {
  field.addEventListener("input", () => {
    renderCart();
    renderMenu();
  });
});

document.addEventListener("DOMContentLoaded", () => {
  elements.footerWhatsappLink.href =
    `https://wa.me/${WHATSAPP_NUMBER}`;
  elements.footerWhatsappLink.textContent = WHATSAPP_DISPLAY;
  updateStoreStatus();
  window.setInterval(updateStoreStatus, 60000);
  renderCart();
  loadMenu();
});
