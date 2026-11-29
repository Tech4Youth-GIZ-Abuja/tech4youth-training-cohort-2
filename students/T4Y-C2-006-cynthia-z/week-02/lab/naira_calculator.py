# 1. Get user inputs
bill = float(input("Enter the bill amount (₦): "))
people = int(input("Enter the number of people: "))
tip_percent = float(input("Enter the tip percentage: "))

# 2. Add 7.5% VAT before calculating the tip
vat = bill * 0.075
subtotal = bill + vat
tip_amount = subtotal * (tip_percent / 100)
total = subtotal + tip_amount

# 3. Exact split, then round UP to the next ₦100
exact_share = total / people
rounded_share = int(-(-exact_share // 100) * 100)
total_collected = rounded_share * people
extra_change = total_collected - total

# 4. Comparison and logical operators
is_big_group = people >= 6
is_expensive = rounded_share > 5000
ask_for_discount = is_big_group or is_expensive
high_tip_warning = tip_percent > 20

# 5. Display results
print(f"\nSubtotal (with 7.5% VAT): ₦{subtotal:,.2f}")
print(f"Total (with tip): ₦{total:,.2f}")
print(f"Each person pays (rounded up): ₦{rounded_share:,}")
print(f"Extra change collected: ₦{extra_change:,.2f}")
print(f"Ask for a group discount? {ask_for_discount}")
print(f"Warning - Tip is over 20%: {high_tip_warning}")