# Week 4 Homework — MCP Servers (Day 11)

This folder contains the Week 4 Model Context Protocol (MCP) homework deliverables for **Cyhara Fashion** and **Mama Put Kitchen** (`NGN` / `₦`).

## Contents

* **`cyhara_server.py`** — Custom MCP server for **Cyhara Fashion** backed by `catalog.json`.
* **`catalog.json`** — Product catalog with Naira (`₦`) prices, categories, sizes, and stock availability.
* **`kitchen_server.py`** — Updated **Mama Put Kitchen** MCP server with the new `cancel_order` tool added.
* **`menu.json`** — Menu data used by `kitchen_server.py` so the server runs standalone inside this folder.
* **`mcp_for_business_owners.md`** — A 5-sentence plain-language explanation of MCP for business owners.

---

## 1. Cyhara Fashion Server (`cyhara_server.py`)

A custom business MCP server exposing **2 tools**:

* **`list_catalog(category="")`** — Lists Cyhara Fashion items with prices in Naira (`₦`), available sizes, and stock status. Supports optional filtering by category (e.g., `dresses`, `kids`, `shoes`, `accessories`).
* **`estimate_purchase(items, delivery=False)`** — Calculates line totals, optional delivery (`₦2,500`), and overall total in Naira; raises clear errors for unknown or out-of-stock items and invalid quantities.

---

## 2. Updated Mama Put Kitchen Server (`kitchen_server.py`)

Includes the original kitchen server capabilities plus a newly designed **`cancel_order`** tool (**6 tools** total):

* **`get_menu()`** — Returns today's menu items, prices in Naira (`₦`), and availability from `menu.json`.
* **`calculate_order(items, delivery=False)`** — Calculates an order breakdown and total in Naira (`₦1,000` delivery fee if selected).
* **`place_order(customer_name, phone, items, delivery=False)`** — Validates availability and item count (max 20), saves the order to `orders.json`, and returns a receipt.
* **`list_orders()`** — Lists all saved orders from `orders.json` for daily reporting.
* **`cancel_order(order_id)`** *(new tool)* — Cancels and removes a saved order from `orders.json` by its order ID (e.g., `ORD-001`).
* **`is_open(day)`** — Checks whether the kitchen is open on a given day of the week.

**Resources:** `kitchen://info`, `kitchen://specials`

**Prompts:** `daily-report`

---

## 3. Running & Testing

Run from this directory (or adjust the path to `test_server.py`):

```bash
# Test the Cyhara Fashion server (2 tools)
python ../test_server.py cyhara_server.py

# Test the updated Mama Put Kitchen server (6 tools)
python ../test_server.py kitchen_server.py

```

---

## 4. MCP for Business Owners

See `mcp_for_business_owners.md` for a 5-sentence non-technical overview explaining how MCP connects AI assistants safely to live business data and tools.
