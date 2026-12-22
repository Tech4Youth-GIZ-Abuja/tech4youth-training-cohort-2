"""MCP server for a Mama Put Kitchen menu and price-list exercise."""

import json
from pathlib import Path

from mcp.server import MCPServer
from mcp.server.mcpserver.exceptions import ToolError

HERE = Path(__file__).parent
DATA_FILE = HERE / "business_data.json"

mcp = MCPServer(
    "mama-put-business",
    instructions=(
        "Read-only menu and price tools for a Mama Put Kitchen homework sample. "
        "The training prices have not been verified for Gwarinpa."
    ),
)


def load_data() -> dict:
    return json.loads(DATA_FILE.read_text(encoding="utf-8"))


@mcp.tool()
def get_menu() -> str:
    """Show the sample menu, prices in naira, and sold-out items."""
    data = load_data()
    lines = [f"{data['shop']['name']} — {data['shop']['area']} (sample prices)"]
    for item in data["menu"]:
        status = "" if item["available"] else " (SOLD OUT)"
        lines.append(f"{item['id']}: {item['name']}, ₦{item['price']:,}{status}")
    lines.append(data["shop"]["data_note"])
    return "\n".join(lines)


@mcp.tool()
def calculate_order(items: dict[str, int], delivery: bool = False) -> str:
    """Calculate a sample order total using menu item ids and quantities."""
    if not items:
        raise ToolError("Add at least one menu item to the order.")

    data = load_data()
    menu_by_id = {item["id"]: item for item in data["menu"]}
    lines = []
    subtotal = 0

    for item_id, quantity in items.items():
        if quantity <= 0:
            raise ToolError("Each item quantity must be greater than zero.")
        item = menu_by_id.get(item_id)
        if item is None:
            raise ToolError(f"'{item_id}' is not on this menu. Call get_menu to see the items.")
        if not item["available"]:
            raise ToolError(f"Sorry, {item['name']} is sold out in this sample menu.")
        cost = item["price"] * quantity
        subtotal += cost
        lines.append(f"{quantity} x {item['name']} = ₦{cost:,}")

    total = subtotal
    if delivery:
        fee = data["shop"]["delivery_fee"]
        total += fee
        lines.append(f"Delivery = ₦{fee:,}")

    lines.append(f"TOTAL = ₦{total:,} (sample prices)")
    return "\n".join(lines)


if __name__ == "__main__":
    mcp.run(transport="stdio")
