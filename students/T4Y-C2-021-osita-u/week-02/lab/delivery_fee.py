# Lab 8: Delivery Fee Calculator

# Ask the customer for information
price = float(input("Food price in naira: "))
distance = float(input("Delivery distance in km: "))

express = input("Express delivery? (yes/no): ").strip().lower() == "yes"
# Calculate delivery fee based on distance
if distance <= 3:
    delivery = 500
elif distance <= 10:
    delivery = 1000
else:
    delivery = 2000
    # Add extra charge for express delivery
if express:
    delivery += 700
    # Calculate and display total
total = price + delivery

print(f"Delivery fee: ₦{delivery:,.0f}")
print(f"Total to pay: ₦{total:,.0f}")

if total > 10000:
    print("You get a free drink!")