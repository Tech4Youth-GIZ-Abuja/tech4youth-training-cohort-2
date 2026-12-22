# Adds up today's orders. The AI runs this script and only reads what it prints,
# so the maths is always right (AI models can make mistakes with sums).
#   python sales_report.py ORDERS_FILE MENU_FILE
import json
import sys
from collections import Counter
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

orders_file = Path(sys.argv[1] if len(sys.argv) > 1 else "orders.json")
menu_file = Path(sys.argv[2] if len(sys.argv) > 2 else "menu.json")

data = json.loads(menu_file.read_text(encoding="utf-8"))
prices = {item["id"]: item for item in data["menu"]}
fee = data["shop"]["delivery_fee"]
orders = json.loads(orders_file.read_text(encoding="utf-8")) if orders_file.exists() else []

sold = Counter()
money = 0
deliveries = 0
for order in orders:
    for item_id, qty in order["items"].items():
        sold[item_id] += qty
        money += prices[item_id]["price"] * qty
    if order.get("delivery"):
        deliveries += 1
        money += fee

print(f"Orders: {len(orders)}")
print(f"Money in: ₦{money:,} (includes {deliveries} deliveries = ₦{deliveries * fee:,})")
for item_id, qty in sold.most_common():
    print(f"  {prices[item_id]['name']}: {qty} sold = ₦{prices[item_id]['price'] * qty:,}")
if sold:
    best = sold.most_common(1)[0][0]
    print(f"Best seller: {prices[best]['name']}")
never = [i["name"] for i in data["menu"] if i["available"] and i["id"] not in sold]
if never:
    print("Not sold today: " + ", ".join(never))
