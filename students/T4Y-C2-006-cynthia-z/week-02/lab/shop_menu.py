# 1. Menu dictionary (5 items) and empty order list
menu = {
    "jollof": 2500,
    "chicken": 1500,
    "plantain": 600,
    "beef": 1200,
    "drink": 500,
}
order = []

# 2. Print the menu using a for loop over menu.items()
print("--- SHOP MENU ---")
for item, price in menu.items():
    print(f"{item.title()}: ₦{price:,}")

# 3. Take item + quantity until "done"
while True:
    choice = input("\nEnter an item to order (or type 'done' to finish): ").strip().lower()
    if choice == "done":
        break
    elif choice in menu:
        qty = int(input(f"How many {choice}s? "))
        for _ in range(qty):
            order.append(choice)
        print(f"Added {qty} x {choice}.")
    else:
        print("Sorry, that item is not on the menu.")

# 4. Total price and unique items ordered
total = sum(menu[item] for item in order)
unique_items = set(order)

print("\n--- YOUR ORDER ---")
for item in unique_items:
    count = order.count(item)
    line_total = menu[item] * count
    print(f"{item.title()} x{count} = ₦{line_total:,}")

print("\nDifferent foods ordered (set):")
for food in unique_items:
    print(f"- {food.title()}")

print(f"\nTotal: ₦{total:,}")