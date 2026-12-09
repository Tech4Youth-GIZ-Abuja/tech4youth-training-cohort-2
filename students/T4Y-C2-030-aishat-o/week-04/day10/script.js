"use strict";

// This mirrors menu.json so the page works when opened directly from a file.
const shop = {
  name: "Mama Put Kitchen",
  area: "Wuse 2, Abuja",
  hours: "8am to 9pm, Monday to Saturday. Closed on Sunday.",
  whatsapp: "0800-000-0000",
  payment: "Transfer or cash on delivery",
  delivery_fee: 1000,
  delivery_area: "Within Wuse",
};

const menu = [
  { id: "jollof", name: "Jollof rice", price: 2500, available: true },
  { id: "fried-rice", name: "Fried rice", price: 2500, available: true },
  { id: "chicken", name: "Chicken", price: 1500, available: true },
  { id: "dodo", name: "Plantain (dodo)", price: 700, available: true },
  { id: "moi-moi", name: "Moi moi", price: 800, available: false },
  { id: "water", name: "Bottled water", price: 300, available: true },
];

const quantities = Object.fromEntries(menu.map((item) => [item.id, 0]));
const menuGrid = document.querySelector("#menu-grid");
const basketItems = document.querySelector("#basket-items");
const deliveryCheckbox = document.querySelector("#delivery");
const orderButton = document.querySelector("#whatsapp-order");

const formatNaira = (amount) =>
  `₦${new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 }).format(amount)}`;

function makeButton(label, action, item, disabled = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "quantity-button";
  button.dataset.action = action;
  button.dataset.itemId = item.id;
  button.setAttribute("aria-label", `${label} ${item.name}`);
  button.textContent = action === "increase" ? "+" : "−";
  button.disabled = disabled;
  return button;
}

function renderMenu() {
  menuGrid.textContent = "";

  menu.forEach((item) => {
    const card = document.createElement("article");
    card.className = `menu-card${item.available ? "" : " is-sold-out"}`;

    const top = document.createElement("div");
    top.className = "menu-card-top";

    const name = document.createElement("h3");
    name.textContent = item.name;

    const availability = document.createElement("span");
    availability.className = "availability";
    availability.textContent = item.available ? "Available" : "Sold out";
    top.append(name, availability);

    const bottom = document.createElement("div");
    bottom.className = "menu-card-bottom";

    const price = document.createElement("span");
    price.className = "price-tag";
    price.textContent = formatNaira(item.price);

    const controls = document.createElement("div");
    controls.className = "quantity-controls";
    controls.append(
      makeButton("Remove one", "decrease", item, !item.available || quantities[item.id] === 0),
    );

    const quantity = document.createElement("span");
    quantity.className = "quantity-value";
    quantity.dataset.menuQuantity = item.id;
    quantity.textContent = String(quantities[item.id]);
    controls.append(quantity, makeButton("Add one", "increase", item, !item.available));
    bottom.append(price, controls);
    card.append(top, bottom);
    menuGrid.append(card);
  });
}

function getSubtotal() {
  return menu.reduce((sum, item) => sum + item.price * quantities[item.id], 0);
}

function renderBasket() {
  basketItems.textContent = "";
  const orderedItems = menu.filter((item) => quantities[item.id] > 0);

  if (orderedItems.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-message";
    emptyMessage.textContent = "Your basket is empty. Add a meal to get started.";
    basketItems.append(emptyMessage);
  } else {
    orderedItems.forEach((item) => {
      const row = document.createElement("div");
      row.className = "basket-row";

      const name = document.createElement("span");
      name.className = "basket-name";
      name.textContent = `${quantities[item.id]} × ${item.name}`;

      const lineTotal = document.createElement("span");
      lineTotal.className = "basket-line-total";
      lineTotal.textContent = formatNaira(item.price * quantities[item.id]);

      const controls = document.createElement("div");
      controls.className = "basket-controls";
      controls.append(
        makeButton("Remove one", "decrease", item),
      );

      const quantity = document.createElement("span");
      quantity.className = "quantity-value";
      quantity.textContent = String(quantities[item.id]);
      quantity.setAttribute("aria-label", `${quantities[item.id]} ordered`);

      controls.append(quantity, makeButton("Add one", "increase", item));
      row.append(name, lineTotal, controls);
      basketItems.append(row);
    });
  }

  updateTotals();
}

function updateTotals() {
  const subtotal = getSubtotal();
  const deliveryFee = subtotal > 0 && deliveryCheckbox.checked ? shop.delivery_fee : 0;
  const total = subtotal + deliveryFee;

  document.querySelector("#subtotal").textContent = formatNaira(subtotal);
  document.querySelector("#delivery-total").textContent = formatNaira(deliveryFee);
  document.querySelector("#total").textContent = formatNaira(total);
  orderButton.disabled = subtotal === 0;
  document.querySelector("#order-hint").textContent =
    subtotal === 0 ? "Add some food first to place your order." : "Your order will open in WhatsApp.";
}

function changeQuantity(itemId, amount) {
  const item = menu.find((menuItem) => menuItem.id === itemId);
  if (!item || !item.available) return;

  quantities[itemId] = Math.max(0, quantities[itemId] + amount);
  const menuQuantity = document.querySelector(`[data-menu-quantity="${itemId}"]`);
  if (menuQuantity) menuQuantity.textContent = String(quantities[itemId]);

  const menuDecrease = menuGrid.querySelector(
    `[data-item-id="${itemId}"][data-action="decrease"]`,
  );
  if (menuDecrease) menuDecrease.disabled = quantities[itemId] === 0;

  renderBasket();
}

function getWhatsAppNumber(phone) {
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("0") ? `234${digits.slice(1)}` : digits;
}

function placeOrder() {
  const orderedItems = menu.filter((item) => quantities[item.id] > 0);
  const subtotal = getSubtotal();
  if (subtotal === 0) return;

  const deliveryFee = deliveryCheckbox.checked ? shop.delivery_fee : 0;
  const total = subtotal + deliveryFee;
  const itemLines = orderedItems.map(
    (item) => `- ${quantities[item.id]} × ${item.name}: ${formatNaira(item.price * quantities[item.id])}`,
  );
  const message = [
    `Hello ${shop.name}, I would like to place an order:`,
    "",
    ...itemLines,
    "",
    `Subtotal: ${formatNaira(subtotal)}`,
    `Delivery within ${shop.delivery_area}: ${deliveryCheckbox.checked ? `Yes (${formatNaira(deliveryFee)})` : "No"}`,
    `Total: ${formatNaira(total)}`,
  ].join("\n");
  const url = `https://wa.me/${getWhatsAppNumber(shop.whatsapp)}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function showShopDetails() {
  document.querySelector("#hero-area").textContent = shop.area;
  document.querySelector("#delivery-area").textContent = shop.delivery_area;
  document.querySelector("#delivery-label").textContent = formatNaira(shop.delivery_fee);
  document.querySelector("#shop-area").textContent = shop.area;
  document.querySelector("#shop-hours").textContent = shop.hours;
  document.querySelector("#shop-payment").textContent = shop.payment;
  document.querySelector("#shop-whatsapp").textContent = shop.whatsapp;
}

menuGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button || button.disabled) return;

  const change = button.dataset.action === "increase" ? 1 : -1;
  changeQuantity(button.dataset.itemId, change);
});

basketItems.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const change = button.dataset.action === "increase" ? 1 : -1;
  changeQuantity(button.dataset.itemId, change);
});

deliveryCheckbox.addEventListener("change", updateTotals);
orderButton.addEventListener("click", placeOrder);

showShopDetails();
renderMenu();
renderBasket();
