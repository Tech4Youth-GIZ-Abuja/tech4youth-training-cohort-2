// Same menu as menu.json. Copied here so the page works when you double-click index.html.
const DATA = {
  shop: {
    name: "Mama Put Kitchen",
    area: "Wuse 2, Abuja",
  },
  menu: [
    { id: "jollof", name: "Jollof rice", price: 2500, available: true },
    { id: "fried-rice", name: "Fried rice", price: 2500, available: true },
    { id: "chicken", name: "Chicken", price: 1500, available: true },
    { id: "dodo", name: "Plantain (dodo)", price: 700, available: true },
    { id: "moi-moi", name: "Moi moi", price: 800, available: false },
    { id: "water", name: "Bottled water", price: 300, available: true },
  ],
};

const basket = {};

function naira(amount) {
  return "₦" + amount.toLocaleString("en-NG");
}

function change(id, step) {
  basket[id] = Math.max(0, (basket[id] || 0) + step);
  showMenu();
  showTotal();
}

function showMenu() {
  const list = document.getElementById("menu");
  list.replaceChildren();

  for (const dish of DATA.menu) {
    const item = document.createElement("li");
    item.className = "dish" + (dish.available ? "" : " sold-out");

    const name = document.createElement("h3");
    name.textContent = dish.available ? dish.name : dish.name + " · Sold out";

    const price = document.createElement("span");
    price.className = "price";
    price.textContent = naira(dish.price);

    const qty = document.createElement("div");
    qty.className = "qty";

    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "−";
    minus.setAttribute("aria-label", "Remove one " + dish.name);
    minus.disabled = !dish.available;
    minus.addEventListener("click", () => change(dish.id, -1));

    const count = document.createElement("span");
    count.className = "count";
    count.setAttribute("aria-live", "polite");
    count.textContent = String(basket[dish.id] || 0);

    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute("aria-label", "Add one " + dish.name);
    plus.disabled = !dish.available;
    plus.addEventListener("click", () => change(dish.id, 1));

    qty.append(minus, count, plus);
    item.append(name, price, qty);

    list.appendChild(item);
  }
}

function showTotal() {
  let total = 0;
  for (const dish of DATA.menu) {
    total += dish.price * (basket[dish.id] || 0);
  }
  document.getElementById("total").textContent = naira(total);
}

showMenu();
showTotal();
