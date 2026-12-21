import json
from pathlib import Path

orders_file = Path("orders.json")

with orders_file.open("r", encoding="utf-8") as f:
    orders = json.load(f)

count = len(orders)
total = sum(order["amount"] for order in orders)
average = total / count if count else 0

print(f"Total orders: {count}")
print(f"Total revenue: ₦{total:,.0f}")
print(f"Average order value: ₦{average:,.0f}")
print("Items sold:")
for order in orders:
    print(f"- {order['order_id']}: {order['item']} ({order['customer']}) - ₦{order['amount']:,.0f}")