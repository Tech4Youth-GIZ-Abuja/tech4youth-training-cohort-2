# Project steps 3-5 · Mama Put Kitchen MCP server
# Gives any AI app (Antigravity, Claude, Cursor...) tools to read the menu,
# work out an order total and save orders.
#
#   Local  (step 4):  the AI app starts it for you with:  python kitchen_server.py
#   Remote (step 5):  python kitchen_server.py --http   ->  http://127.0.0.1:8000/mcp
#   Share on Wi-Fi :  python kitchen_server.py --share  ->  http://YOUR-LAPTOP-IP:8000/mcp
import json
import logging
import sys
from datetime import datetime
from pathlib import Path

from mcp.server import MCPServer
from mcp.server.mcpserver.exceptions import ToolError

# Never use print() in a stdio server: it breaks the messages. Log to stderr instead.
logging.basicConfig(level=logging.INFO, stream=sys.stderr)
log = logging.getLogger("kitchen")

HERE = Path(__file__).parent
MENU_FILE = HERE / "menu.json"
ORDERS_FILE = HERE / "orders.json"

mcp = MCPServer(
    "mama-put-kitchen",
    instructions="Tools for Mama Put Kitchen, a food shop in Wuse 2, Abuja. Prices are in naira (₦).",
)


def load_menu() -> dict:
    return json.loads(MENU_FILE.read_text(encoding="utf-8"))


def find_item(name: str) -> dict:
    """Find a menu item by its id or name (not case-sensitive)."""
    wanted = name.strip().lower()
    for item in load_menu()["menu"]:
        if wanted in (item["id"], item["name"].lower()):
            return item
    raise ToolError(f"'{name}' is not on the menu. Call get_menu to see what we sell.")


# ───────────── TOOLS: actions the AI can choose to call ─────────────

@mcp.tool()
def get_menu() -> str:
    """Get today's menu at Mama Put Kitchen, with prices in naira and what is sold out."""
    lines = []
    for item in load_menu()["menu"]:
        status = "" if item["available"] else "  (SOLD OUT today)"
        lines.append(f"{item['id']}: {item['name']}, ₦{item['price']:,}{status}")
    return "\n".join(lines)


@mcp.tool()
def suggest_meal(budget: int) -> str:
    """Suggest available menu items that fit within a customer's budget in naira."""
    if budget <= 0:
        raise ToolError("Please enter a budget greater than ₦0.")

    affordable = [
        item
        for item in load_menu()["menu"]
        if item["available"] and item["price"] <= budget
    ]
    if not affordable:
        return f"No available menu items fit within ₦{budget:,}."

    lines = [f"Available items within ₦{budget:,}:"]
    lines.extend(f"- {item['name']}: ₦{item['price']:,}" for item in affordable)
    return "\n".join(lines)


@mcp.tool()
def calculate_order(items: dict[str, int], delivery: bool = False) -> str:
    """Work out the total price of an order.

    Args:
        items: Menu item ids and how many, e.g. {"jollof": 2, "chicken": 1}
        delivery: True if the customer wants delivery within Wuse
    """
    shop = load_menu()["shop"]
    lines, total = [], 0
    for name, qty in items.items():
        item = find_item(name)
        if not item["available"]:
            raise ToolError(f"Sorry, {item['name']} is sold out today.")
        cost = item["price"] * qty
        total += cost
        lines.append(f"{qty} x {item['name']} = ₦{cost:,}")
    if delivery:
        total += shop["delivery_fee"]
        lines.append(f"Delivery = ₦{shop['delivery_fee']:,}")
    lines.append(f"TOTAL = ₦{total:,}")
    return "\n".join(lines)


@mcp.tool()
def place_order(customer_name: str, phone: str, items: dict[str, int], delivery: bool = False) -> str:
    """Save a customer's order so the kitchen can cook it. Only call this after the customer has confirmed the total.

    Args:
        customer_name: The customer's first name
        phone: The customer's phone number
        items: Menu item ids and how many, e.g. {"jollof": 2}
        delivery: True if the customer wants delivery
    """
    summary = calculate_order(items, delivery)          # also checks the items
    orders = json.loads(ORDERS_FILE.read_text(encoding="utf-8")) if ORDERS_FILE.exists() else []
    order = {
        "number": len(orders) + 1,
        "time": datetime.now().strftime("%Y-%m-%d %H:%M"),
        "customer": customer_name,
        "phone": phone,
        "items": items,
        "delivery": delivery,
        "summary": summary,
    }
    orders.append(order)
    ORDERS_FILE.write_text(json.dumps(orders, indent=2, ensure_ascii=False), encoding="utf-8")
    log.info("Saved order %s for %s", order["number"], customer_name)
    return f"Order #{order['number']} saved for {customer_name}.\n{summary}"


@mcp.tool()
def list_orders() -> str:
    """List all the orders saved today, newest last."""
    if not ORDERS_FILE.exists():
        return "No orders yet."
    orders = json.loads(ORDERS_FILE.read_text(encoding="utf-8"))
    return "\n\n".join(f"#{o['number']} · {o['time']} · {o['customer']} ({o['phone']})\n{o['summary']}" for o in orders) or "No orders yet."


# ───────────── RESOURCE: read-only information the app can attach ─────────────

@mcp.resource("kitchen://info", name="shop-info", description="Opening hours, WhatsApp number, payment and delivery")
def shop_info() -> str:
    s = load_menu()["shop"]
    return (f"{s['name']}, {s['area']}\nOpen: {s['hours']}\nWhatsApp: {s['whatsapp']}\n"
            f"Payment: {s['payment']}\nDelivery: ₦{s['delivery_fee']:,} ({s['delivery_area']})")


# ───────────── PROMPT: a ready-made instruction the USER picks ─────────────

@mcp.prompt(name="daily-report", description="Ask the AI for an end-of-day sales report")
def daily_report() -> str:
    return ("Call list_orders. Then write a short end-of-day report for Mama Put Kitchen: "
            "number of orders, total money in naira, the best-selling item, and one idea to sell more tomorrow. "
            "Use simple English and bullet points.")


if __name__ == "__main__":
    if "--share" in sys.argv:
        # REMOTE, shared on your Wi-Fi: classmates connect to http://YOUR-LAPTOP-IP:8000/mcp
        # No password! Only use this in class, and stop it (Ctrl+C) when you are done.
        mcp.run(transport="streamable-http", host="0.0.0.0", port=8000)
    elif "--http" in sys.argv:
        # REMOTE style on your own laptop: Streamable HTTP at http://127.0.0.1:8000/mcp
        mcp.run(transport="streamable-http")
    else:
        # LOCAL style: stdio. The AI app starts this file itself.
        mcp.run(transport="stdio")
