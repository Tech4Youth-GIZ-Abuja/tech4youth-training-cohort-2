# 1. Get inputs
food_price = float(input("Enter food price (₦): "))
distance_km = float(input("Enter delivery distance in km: "))
is_express = input("Express delivery? (yes/no): ").strip().lower() == "yes"

# 2. Base delivery fee by distance
if distance_km <= 3:
    delivery_fee = 500
elif distance_km <= 10:
    delivery_fee = 1000
else:
    delivery_fee = 2000

# 3. Express surcharge
if is_express:
    delivery_fee += 700

# 4. Total and free-drink check
total = food_price + delivery_fee

print(f"\nDelivery fee: ₦{delivery_fee:,.2f}")
print(f"Total to pay: ₦{total:,.2f}")

if total > 10000:
    print("Free drink!")