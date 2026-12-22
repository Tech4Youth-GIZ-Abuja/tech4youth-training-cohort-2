import json
from pathlib import Path
from mcp.server.mcpserver import MCPServer

mcp = MCPServer("cyhara-fashion-store")
ORDERS_FILE = Path(__file__).parent / "orders.json"

@mcp.tool()
def place_order(customer: str, item: str, amount: int) -> str:
    """Places a new order and appends it to orders.json."""
    orders = json.loads(ORDERS_FILE.read_text(encoding="utf-8")) if ORDERS_FILE.exists() else []
    new_id = f"ORD-{len(orders) + 1:03d}"
    new_order = {"order_id": new_id, "customer": customer, "item": item, "amount": amount}
    orders.append(new_order)
    ORDERS_FILE.write_text(json.dumps(orders, indent=2), encoding="utf-8")
    return f"Order {new_id} placed for {customer}: {item} (₦{amount:,.0f})."

if __name__ == "__main__":
    mcp.run()