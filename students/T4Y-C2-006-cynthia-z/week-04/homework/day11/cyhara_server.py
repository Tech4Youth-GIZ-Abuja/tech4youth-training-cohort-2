import json
from pathlib import Path
from mcp.server.mcpserver import MCPServer

mcp = MCPServer("Cyhara Fashion")
CATALOG_PATH = Path(__file__).parent / "catalog.json"
DELIVERY_FEE = 2500


def _load_catalog() -> dict:
    with open(CATALOG_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


@mcp.tool()
def list_catalog(category: str = "") -> str:
    """List Cyhara Fashion items with prices in Naira and availability. Optionally filter by category."""
    catalog = _load_catalog()
    cat_filter = category.strip().lower()
    lines = []

    for key, item in catalog.items():
        if cat_filter and item["category"].lower() != cat_filter:
            continue
        status = "Available" if item.get("available", True) else "Out of Stock"
        sizes = ", ".join(item.get("sizes", []))
        lines.append(
            f"{key} | {item['name']} ({item['category']}) | ₦{item['price']:,} | Sizes: {sizes} [{status}]"
        )

    if not lines:
        return f"No items found for category '{category}'."
    return "\n".join(lines)


@mcp.tool()
def estimate_purchase(items: dict[str, int], delivery: bool = False) -> str:
    """Calculate total purchase cost in Naira for selected items, with optional delivery."""
    catalog = _load_catalog()
    lines = []
    subtotal = 0

    for key, qty in items.items():
        if qty <= 0:
            raise ValueError(f"Quantity for '{key}' must be greater than 0.")
        if key not in catalog:
            raise ValueError(f"'{key}' is not in the catalog. Call list_catalog to view items.")
        item = catalog[key]
        if not item.get("available", True):
            raise ValueError(f"Sorry, '{item['name']}' is currently out of stock.")
        line_total = item["price"] * qty
        subtotal += line_total
        lines.append(f"{qty} x {item['name']} = ₦{line_total:,}")

    total = subtotal + (DELIVERY_FEE if delivery else 0)
    if delivery:
        lines.append(f"Delivery = ₦{DELIVERY_FEE:,}")
    lines.append(f"TOTAL = ₦{total:,}")
    return "\n".join(lines)


if __name__ == "__main__":
    mcp.run()