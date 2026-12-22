// Menu data (same as menu.json). It is copied here so the page works by double-clicking index.html.
const DATA = {
  shop: { name: "Mama Put Kitchen", area: "Wuse 2, Abuja", hours: "8am to 9pm, Monday to Saturday. Closed on Sunday.",
          whatsapp: "0800-000-0000", payment: "Transfer or cash on delivery", delivery_fee: 1000, delivery_area: "Within Wuse" },
  menu: [
    { id: "jollof", name: "Jollof rice", price: 2500, available: true },
    { id: "fried-rice", name: "Fried rice", price: 2500, available: true },
    { id: "chicken", name: "Chicken", price: 1500, available: true },
    { id: "dodo", name: "Plantain (dodo)", price: 700, available: true },
    { id: "moi-moi", name: "Moi moi", price: 800, available: false },
    { id: "water", name: "Bottled water", price: 300, available: true },
  ],
};

const naira = (n) => "₦" + n.toLocaleString("en-NG");
const basket = {};   // item id -> how many

function showMenu() {
  const list = document.getElementById("menu");
  list.innerHTML = "";
  for (const item of DATA.menu) {
    const li = document.createElement("li");
    li.className = "item" + (item.available ? "" : " sold-out");
    li.innerHTML = `<span class="name">${item.name}${item.available ? "" : " · Sold out"}</span>
      <span class="price">${naira(item.price)}</span>
      <span class="qty">
        <button aria-label="Remove one ${item.name}" ${item.available ? "" : "disabled"}>−</button>
        <span aria-live="polite">${basket[item.id] || 0}</span>
        <button aria-label="Add one ${item.name}" ${item.available ? "" : "disabled"}>+</button>
      </span>`;
    const [minus, plus] = li.querySelectorAll("button");
    minus.onclick = () => change(item.id, -1);
    plus.onclick = () => change(item.id, +1);
    list.appendChild(li);
  }
}

function change(id, step) {
  basket[id] = Math.max(0, (basket[id] || 0) + step);
  showMenu();
  showBasket();
}

function showBasket() {
  const chosen = DATA.menu.filter((item) => basket[item.id] > 0);
  const delivery = document.getElementById("delivery").checked;
  let total = chosen.reduce((sum, item) => sum + item.price * basket[item.id], 0);
  if (delivery && chosen.length > 0) total += DATA.shop.delivery_fee;   // no fee for an empty basket

  document.getElementById("basket-items").innerHTML =
    chosen.map((item) => `<li>${basket[item.id]} × ${item.name} = ${naira(item.price * basket[item.id])}</li>`).join("") ||
    "<li>Nothing yet. Tap + to add food.</li>";
  document.getElementById("total").textContent = naira(total);

  const btn = document.getElementById("order-btn");
  if (chosen.length === 0) {
    btn.classList.add("disabled"); btn.setAttribute("aria-disabled", "true");
    btn.textContent = "Add some food first"; btn.href = "#";
    return;
  }
  const lines = chosen.map((item) => `${basket[item.id]} x ${item.name}`);
  const message = `Hello ${DATA.shop.name}! I want to order:\n${lines.join("\n")}\nDelivery: ${delivery ? "yes" : "no"}\nTotal: ${naira(total)}`;
  const phone = "234" + DATA.shop.whatsapp.replace(/\D/g, "").replace(/^0/, "");   // 0800... -> 234800...
  btn.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  btn.classList.remove("disabled"); btn.removeAttribute("aria-disabled");
  btn.textContent = "Order on WhatsApp";
}

function showInfo() {
  const s = DATA.shop;
  document.getElementById("fee").textContent = naira(s.delivery_fee);
  document.getElementById("info").innerHTML =
    `<b>${s.area}</b><br>Open ${s.hours}<br>WhatsApp: ${s.whatsapp}<br>Payment: ${s.payment}`;
}

document.getElementById("delivery").onchange = showBasket;
showInfo();
showMenu();
showBasket();
