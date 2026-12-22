// Keep in sync with menu.json so double-clicking index.html works with no server.
const SHOP_DATA = {
  name: "Mama Put Kitchen",
  area: "Wuse 2, Abuja",
  hours: "8am to 9pm, Monday to Saturday. Closed on Sunday.",
  whatsapp: "0800-000-0000",
  payment: "Transfer or cash on delivery",
  delivery_fee: 1000,
  delivery_area: "Within Wuse"
};

const MENU_ITEMS = [
  { id: "jollof", name: "Jollof rice", price: 2500, available: true },
  { id: "fried-rice", name: "Fried rice", price: 2500, available: true },
  { id: "chicken", name: "Chicken", price: 1500, available: true },
  { id: "dodo", name: "Plantain (dodo)", price: 700, available: true },
  { id: "moi-moi", name: "Moi moi", price: 800, available: false },
  { id: "water", name: "Bottled water", price: 300, available: true }
];

const RATING_STORAGE_KEY = "mamaPutKitchenOrderRating";
const THEME_STORAGE_KEY = "mamaPutKitchenTheme";

const state = {
  quantities: {},
  deliverySelected: false,
  searchQuery: ""
};

function formatNaira(amount) {
  const wholeAmount = Math.round(Number(amount) || 0);
  return "\u20A6" + wholeAmount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function formatWhatsAppPhone(rawNumber) {
  const digits = String(rawNumber || "").replace(/\D/g, "");
  if (digits.startsWith("0") && digits.length === 11) {
    return "234" + digits.slice(1);
  }
  return digits;
}

function getSelectedItems() {
  return MENU_ITEMS.filter(function (item) {
    return item.available && (state.quantities[item.id] || 0) > 0;
  }).map(function (item) {
    const qty = state.quantities[item.id];
    return {
      id: item.id,
      name: item.name,
      price: item.price,
      qty: qty,
      lineTotal: item.price * qty
    };
  });
}

function calculateTotals(selectedItems) {
  const subtotal = selectedItems.reduce(function (sum, item) {
    return sum + item.lineTotal;
  }, 0);
  const deliveryFee =
    selectedItems.length > 0 && state.deliverySelected ? SHOP_DATA.delivery_fee : 0;
  return {
    subtotal: subtotal,
    deliveryFee: deliveryFee,
    total: subtotal + deliveryFee
  };
}

function renderShopDetails() {
  document.getElementById("shop-name").textContent = SHOP_DATA.name;
  document.getElementById("shop-area").textContent = SHOP_DATA.area;
  document.getElementById("footer-area").textContent = SHOP_DATA.area;
  document.getElementById("footer-hours").textContent = SHOP_DATA.hours;
  document.getElementById("footer-payment").textContent = SHOP_DATA.payment;
  document.getElementById("footer-whatsapp").textContent = SHOP_DATA.whatsapp;
  document.getElementById("delivery-label-text").textContent =
    "Delivery " + SHOP_DATA.delivery_area.toLowerCase() + " (" + formatNaira(SHOP_DATA.delivery_fee) + ")";
}

function updateItemControls(itemId) {
  const qty = state.quantities[itemId] || 0;
  const qtyEl = document.querySelector('[data-qty-id="' + itemId + '"]');
  const decBtn = document.querySelector('[data-dec-id="' + itemId + '"]');
  if (qtyEl) {
    qtyEl.textContent = String(qty);
  }
  if (decBtn) {
    decBtn.disabled = qty === 0;
  }
}

function changeQuantity(itemId, delta) {
  const item = MENU_ITEMS.find(function (entry) {
    return entry.id === itemId;
  });
  if (!item || !item.available) {
    return;
  }

  const current = state.quantities[itemId] || 0;
  const next = Math.max(0, current + delta);
  state.quantities[itemId] = next;

  updateItemControls(itemId);
  renderBasket();
}

function getFilteredMenuItems() {
  const query = state.searchQuery.trim().toLowerCase();
  if (!query) {
    return MENU_ITEMS;
  }
  return MENU_ITEMS.filter(function (item) {
    return item.name.toLowerCase().indexOf(query) !== -1;
  });
}

function renderMenu() {
  const menuList = document.getElementById("menu-list");
  const menuEmptyEl = document.getElementById("menu-empty");
  const visibleItems = getFilteredMenuItems();
  menuList.innerHTML = "";

  if (visibleItems.length === 0) {
    menuEmptyEl.textContent =
      'No dishes found for "' + state.searchQuery.trim() + '". Try another word or tap Clear.';
    menuEmptyEl.hidden = false;
    return;
  }

  menuEmptyEl.textContent = "";
  menuEmptyEl.hidden = true;

  visibleItems.forEach(function (item) {
    const currentQty = state.quantities[item.id] || 0;
    const li = document.createElement("li");
    li.className = "menu-item" + (item.available ? "" : " menu-item--sold-out");

    const infoDiv = document.createElement("div");
    infoDiv.className = "menu-item-info";

    const nameSpan = document.createElement("span");
    nameSpan.className = "menu-item-name";
    nameSpan.textContent = item.name;

    const priceSpan = document.createElement("span");
    priceSpan.className = "menu-item-price";
    priceSpan.textContent = formatNaira(item.price);

    infoDiv.appendChild(nameSpan);
    infoDiv.appendChild(priceSpan);

    if (!item.available) {
      const soldOutBadge = document.createElement("span");
      soldOutBadge.className = "sold-out-badge";
      soldOutBadge.textContent = "Sold out";
      infoDiv.appendChild(soldOutBadge);
    }

    const controlsDiv = document.createElement("div");
    controlsDiv.className = "qty-controls";

    const decBtn = document.createElement("button");
    decBtn.type = "button";
    decBtn.className = "qty-btn";
    decBtn.textContent = "\u2212";
    decBtn.setAttribute("aria-label", "Remove " + item.name);
    decBtn.setAttribute("data-dec-id", item.id);
    decBtn.disabled = !item.available || currentQty === 0;

    const qtySpan = document.createElement("span");
    qtySpan.className = "qty-value";
    qtySpan.textContent = String(currentQty);
    qtySpan.setAttribute("data-qty-id", item.id);
    qtySpan.setAttribute("aria-label", item.name + " quantity");

    const incBtn = document.createElement("button");
    incBtn.type = "button";
    incBtn.className = "qty-btn";
    incBtn.textContent = "+";
    incBtn.setAttribute("aria-label", "Add " + item.name);
    incBtn.setAttribute("data-inc-id", item.id);

    if (item.available) {
      decBtn.addEventListener("click", function () {
        changeQuantity(item.id, -1);
      });
      incBtn.addEventListener("click", function () {
        changeQuantity(item.id, 1);
      });
    } else {
      decBtn.disabled = true;
      incBtn.disabled = true;
    }

    controlsDiv.appendChild(decBtn);
    controlsDiv.appendChild(qtySpan);
    controlsDiv.appendChild(incBtn);

    li.appendChild(infoDiv);
    li.appendChild(controlsDiv);
    menuList.appendChild(li);
  });
}

function renderBasket() {
  const basketItemsEl = document.getElementById("basket-items");
  const orderHintEl = document.getElementById("order-hint");
  const orderBtn = document.getElementById("whatsapp-order-btn");
  const selectedItems = getSelectedItems();
  const totals = calculateTotals(selectedItems);
  const isEmpty = selectedItems.length === 0;

  basketItemsEl.innerHTML = "";

  if (isEmpty) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "empty-basket";
    emptyMsg.textContent = "No items selected yet.";
    basketItemsEl.appendChild(emptyMsg);
  } else {
    const list = document.createElement("ul");
    list.className = "basket-list";

    selectedItems.forEach(function (item) {
      const li = document.createElement("li");
      li.className = "basket-line";

      const label = document.createElement("span");
      label.textContent = item.qty + " x " + item.name;

      const amount = document.createElement("strong");
      amount.textContent = formatNaira(item.lineTotal);

      li.appendChild(label);
      li.appendChild(amount);
      list.appendChild(li);
    });

    basketItemsEl.appendChild(list);
  }

  document.getElementById("subtotal-amount").textContent = formatNaira(totals.subtotal);
  document.getElementById("delivery-amount").textContent = formatNaira(totals.deliveryFee);
  document.getElementById("total-amount").textContent = formatNaira(totals.total);

  orderBtn.disabled = isEmpty;
  orderHintEl.hidden = !isEmpty;
}

function buildWhatsAppMessage(selectedItems, totals) {
  const lines = ["Hello " + SHOP_DATA.name + ", I would like to order:"];

  selectedItems.forEach(function (item) {
    lines.push("- " + item.qty + "x " + item.name + " (" + formatNaira(item.lineTotal) + ")");
  });

  lines.push("");
  if (state.deliverySelected) {
    lines.push("Delivery (" + SHOP_DATA.delivery_area + "): Yes (" + formatNaira(SHOP_DATA.delivery_fee) + ")");
  } else {
    lines.push("Delivery (" + SHOP_DATA.delivery_area + "): No");
  }
  lines.push("Total: " + formatNaira(totals.total));

  return lines.join("\n");
}

function handleWhatsAppOrder() {
  const selectedItems = getSelectedItems();
  if (selectedItems.length === 0) {
    return;
  }

  const totals = calculateTotals(selectedItems);
  const message = buildWhatsAppMessage(selectedItems, totals);
  const phone = formatWhatsAppPhone(SHOP_DATA.whatsapp);
  const url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);

  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (!opened) {
    window.location.href = url;
  }
}

function applyRatingSelection(ratingId, saveChoice) {
  const buttons = document.querySelectorAll(".emoji-btn");
  const feedbackEl = document.getElementById("rating-feedback");
  let matchedButton = null;

  buttons.forEach(function (btn) {
    const isSelected = btn.getAttribute("data-rating") === ratingId;
    btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
    if (isSelected) {
      matchedButton = btn;
    }
  });

  if (!matchedButton) {
    return;
  }

  const emoji = matchedButton.getAttribute("data-emoji");
  const label = matchedButton.getAttribute("data-label");

  if (ratingId === "not-happy") {
    feedbackEl.textContent =
      "Thank you for telling us (" + emoji + " " + label + "). Please message us on WhatsApp so we can make it right.";
  } else {
    feedbackEl.textContent =
      "Thank you for your feedback! You rated your order: " + emoji + " " + label + ".";
  }
  feedbackEl.hidden = false;

  if (saveChoice) {
    try {
      localStorage.setItem(RATING_STORAGE_KEY, ratingId);
    } catch (err) {
      // Ignore storage errors if blocked under file:// privacy settings.
    }
  }
}

function initRating() {
  const buttons = document.querySelectorAll(".emoji-btn");
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const ratingId = btn.getAttribute("data-rating");
      applyRatingSelection(ratingId, true);
    });
  });

  try {
    const saved = localStorage.getItem(RATING_STORAGE_KEY);
    if (saved) {
      applyRatingSelection(saved, false);
    }
  } catch (err) {
    // Ignore storage errors if blocked under file:// privacy settings.
  }
}

function applyTheme(isDark, saveChoice) {
  const toggleBtn = document.getElementById("dark-mode-btn");
  document.body.classList.toggle("dark-mode", isDark);
  toggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
  toggleBtn.textContent = isDark ? "\u2600\uFE0F Light mode" : "\uD83C\uDF19 Dark mode";

  if (saveChoice) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch (err) {
      // Ignore storage errors if blocked under file:// privacy settings.
    }
  }
}

function initTheme() {
  const toggleBtn = document.getElementById("dark-mode-btn");
  toggleBtn.addEventListener("click", function () {
    const currentlyDark = document.body.classList.contains("dark-mode");
    applyTheme(!currentlyDark, true);
  });

  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === "dark") {
      applyTheme(true, false);
    }
  } catch (err) {
    // Ignore storage errors if blocked under file:// privacy settings.
  }
}

function initSearch() {
  const searchForm = document.getElementById("menu-search-form");
  const searchInput = document.getElementById("menu-search-input");
  const clearBtn = document.getElementById("clear-search-btn");

  function updateSearch(query) {
    state.searchQuery = query;
    clearBtn.hidden = query.trim().length === 0;
    renderMenu();
  }

  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    updateSearch(searchInput.value);
  });

  searchInput.addEventListener("input", function () {
    updateSearch(searchInput.value);
  });

  clearBtn.addEventListener("click", function () {
    searchInput.value = "";
    updateSearch("");
    searchInput.focus();
  });
}

function init() {
  renderShopDetails();
  renderMenu();
  renderBasket();
  initRating();
  initTheme();
  initSearch();

  const deliveryCheckbox = document.getElementById("delivery-checkbox");
  deliveryCheckbox.addEventListener("change", function (event) {
    state.deliverySelected = event.target.checked;
    renderBasket();
  });

  const orderBtn = document.getElementById("whatsapp-order-btn");
  orderBtn.addEventListener("click", handleWhatsAppOrder);
}

init();
