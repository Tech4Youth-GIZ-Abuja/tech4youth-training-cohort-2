# Lab 9: Shop Menu

# Store items and their prices
menu = {
    "rice": 3000,
    "beans": 2500,
    "chicken": 4000,
    "fish": 3500,
    "water": 500
}

# Display the shop menu
print("===== WELCOME TO OUR SHOP =====")

for item, price in menu.items():
    print(f"{item.title()}: ₦{price:,}")
    # Store the customer's selected items
order = []
# Ask the customer to select items
while True:
    choice = input("Enter an item to buy (or 'done' to finish): ").strip().lower()

    if choice == "done":
        break

    if choice in menu:
        order.append(choice)
        print(f"{choice.title()} added to your order.")
    else:
        print("Sorry, that item is not available.")
        # Calculate the total cost
total = 0

for item in order:
    total += menu[item]

# Display the order summary
print("\n===== YOUR ORDER SUMMARY =====")

for item in order:
    print(f"{item.title()}: ₦{menu[item]:,}")

print(f"Total amount: ₦{total:,}")
print("Thank you for shopping with us!")