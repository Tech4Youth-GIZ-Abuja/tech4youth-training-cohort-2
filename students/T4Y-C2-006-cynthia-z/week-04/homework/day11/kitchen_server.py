from datetime import datetime
import json
from pathlib import Path
from mcp.server.mcpserver import MCPServer

mcp = MCPServer("Mama Put Kitchen")
MENU_PATH = Path(__file__).parent / "menu.json"
ORDERS_PATH = Path(__file__).parent / "orders.json"
DELIVERY_FEE = 1000
OPEN_DAYS = {"Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"}
HOURS_TEXT = "Monday–Saturday, 7:00 AM – 5:00 PM"


def _load_menu() -> dict:
    with open(MENU_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def _load_orders() -> list[dict]:
    if not ORDERS_PATH.exists():
        return []
    with open(ORDERS_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def _save_orders(orders: list[dict]) -> None:
    with open(ORDERS_PATH, "w", encoding="utf-8") as f:
        json.dump(orders, f, indent=2, ensure_ascii=False)


def _compute_total(items: dict[str, int], delivery: bool = False) -> tuple[list[str], int]:
    menu = _load_menu()
    lines: list[str] = []
    subtotal = 0

    for key, qty in items.items():
        if qty <= 0:
            raise ValueError(f"Quantity for '{key}' must be greater than 0.")
        if key not in menu:
            raise ValueError(f"'{key}' is not on the menu. Call get_menu to see what we sell.")
        entry = menu[key]
        if not entry.get("available", True):
            raise ValueError(f"Sorry, '{entry['name']}' is currently sold out.")
        line_total = entry["price"] * qty
        subtotal += line_total
        lines.append(f"{qty} x {entry['name']} = ₦{line_total:,}")

    total = subtotal + (DELIVERY_FEE if delivery else 0)
    if delivery:
        lines.append(f"Delivery = ₦{DELIVERY_FEE:,}")
    lines.append(f"TOTAL = ₦{total:,}")
    return lines, total


@mcp.tool()
def get_menu() -> str:
    """Get today's menu at Mama Put Kitchen, with prices in naira and availability."""
    menu = _load_menu()
    out = []
    for key, entry in menu.items():
        status = "Available" if entry.get("available", True) else "Unavailable"
        out.append(f"{key} ({entry['name']}): ₦{entry['price']:,} [{status}]")
    return "\n".join(out)


@mcp.tool()
def calculate_order(items: dict[str, int], delivery: bool = False) -> str:
    """Calculate an order breakdown and total in naira; raises a friendly error for unknown items."""
    lines, _ = _compute_total(items, delivery=delivery)
    return "\n".join(lines)


@mcp.tool()
def place_order(
    customer_name: str,
    phone: str,
    items: dict[str, int],
    delivery: bool = False,
) -> str:
    """Place an order, save it to orders.json, and return the receipt. Rejects > 20 items."""
    total_qty = sum(items.values())
    if total_qty > 20:
        raise ValueError(f"Order rejected: {total_qty} items exceeds the 20-item limit.")

    lines, total = _compute_total(items, delivery=delivery)
    orders = _load_orders()
    order_id = f"ORD-{len(orders) + 1:03d}"

    record = {
        "order_id": order_id,
        "customer_name": customer_name,
        "phone": phone,
        "items": items,
        "delivery": delivery,
        "total": total,
        "timestamp": datetime.now().isoformat(timespec="seconds"),
    }
    orders.append(record)
    _save_orders(orders)

    return f"Order {order_id} confirmed for {customer_name} ({phone})!\n" + "\n".join(lines)


@mcp.tool()
def list_orders() -> str:
    """List all saved orders from orders.json for the daily report."""
    orders = _load_orders()
    if not orders:
        return "No orders have been placed yet."
    lines = [
        f"{o['order_id']} | {o['customer_name']} ({o['phone']}) | {o['items']} | Delivery: {o['delivery']} | ₦{o['total']:,}"
        for o in orders
    ]
    return "\n".join(lines)

@mcp.tool()
def cancel_order(order_id: str) -> str:
    """Cancel and remove a saved order from orders.json by its order ID (e.g. ORD-001)."""
    target_id = order_id.strip().upper()
    orders = _load_orders()
    remaining = [o for o in orders if o.get("order_id", "").upper() != target_id]

    if len(remaining) == len(orders):
        raise ValueError(f"Order '{target_id}' was not found.")

    _save_orders(remaining)
    return f"Order {target_id} has been cancelled and removed."

@mcp.tool()
def is_open(day: str) -> str:
    """Check whether Mama Put Kitchen is open on a given day of the week."""
    normalized = day.strip().capitalize()
    if normalized in OPEN_DAYS:
        return f"Yes, we are open on {normalized} ({HOURS_TEXT})."
    return f"No, we are closed on {normalized}. Open {HOURS_TEXT}."


@mcp.resource("kitchen://info")
def kitchen_info() -> str:
    """Kitchen hours, currency, and delivery information."""
    return f"Mama Put Kitchen | Hours: {HOURS_TEXT} | Currency: NGN (₦) | Delivery fee: ₦{DELIVERY_FEE:,}"


@mcp.resource("kitchen://specials")
def kitchen_specials() -> str:
    """Today's featured specials and available dishes."""
    menu = _load_menu()
    available = [f"{v['name']} (₦{v['price']:,})" for v in menu.values() if v.get("available", True)]
    return "Today's Available Specials: " + (", ".join(available) if available else "None right now")


@mcp.prompt("daily-report")
def daily_report(date: str = "today") -> str:
    """Generate a daily kitchen summary report."""
    return (
        f"Create a concise daily kitchen report for {date}. "
        "Include available menu items, today's specials, order highlights, and any out-of-stock items."
    )


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description="Mama Put Kitchen MCP Server")
    parser.add_argument(
        "--http",
        action="store_true",
        help="Run over Streamable HTTP at http://127.0.0.1:8000/mcp",
    )
    parser.add_argument(
        "--share",
        action="store_true",
        help="Run over HTTP on 0.0.0.0:8000 so local LAN peers can connect",
    )
    parser.add_argument("--host", default=None, help="Override bind host")
    parser.add_argument("--port", type=int, default=8000, help="Port (default: 8000)")
    args = parser.parse_args()

    if args.http or args.share:
        host = args.host or ("0.0.0.0" if args.share else "127.0.0.1")
        mcp.run(transport="streamable-http", host=host, port=args.port)
    else:
        mcp.run()