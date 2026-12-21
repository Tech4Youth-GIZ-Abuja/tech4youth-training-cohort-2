import json
import sys
from pathlib import Path

catalog_file = Path(__file__).parents[3] / "catalog.json"

if len(sys.argv) < 2:
    print("Please provide an item name or category.")
    sys.exit(1)

query = " ".join(sys.argv[1:]).strip().lower()
catalog = json.loads(catalog_file.read_text(encoding="utf-8"))

matches = [
    item for item in catalog
    if query in item["name"].lower() or query in item["category"].lower()
]

if not matches:
    print(f"Query: {query}")
    print("Result: Not listed — confirm with Cynthia.")
else:
    for item in matches:
        status = "In stock" if item["in_stock"] else "Out of stock"
        sizes = ", ".join(item["sizes"])
        print(
            f"{item['name']} ({item['category']}) | "
            f"₦{item['price']:,.0f} | Sizes: {sizes} | {status}"
        )