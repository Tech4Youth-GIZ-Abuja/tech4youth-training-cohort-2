# Mama Put Kitchen MCP Server (Day 11)

An MCP server built with `MCPServer` for **Mama Put Kitchen** (`NGN` / `₦`), supporting both local `stdio` and remote Streamable HTTP (`--http` / `--share`) transports.

## Running the Server

### Local (`stdio`)
```bash
python kitchen_server.py

Tools
get_menu() — Returns today's menu items, prices in Naira (₦), and availability (Available / Unavailable) from menu.json.

calculate_order(items, delivery=False) — Calculates item line totals, optional delivery fee (₦1,000), and overall total in Naira; rejects invalid quantities, unknown items, or sold-out items.

place_order(customer_name, phone, items, delivery=False) — Validates item count (max 20 items) and availability, assigns an order ID (ORD-xxx), saves the order record with timestamp to orders.json, and returns a receipt.

list_orders() — Lists all saved orders from orders.json for daily reporting.

is_open(day) — Checks whether the kitchen is open on a given day of the week (Monday–Saturday, 7:00 AM – 5:00 PM).