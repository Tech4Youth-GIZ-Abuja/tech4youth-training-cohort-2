
# Split the Bill Program

bill = float(input("Enter the total bill amount: ₦"))
tip = float(input("Enter tip percentage (e.g. 10): "))
people = int(input("How many people are sharing the bill? "))

tip_amount = bill * tip / 100
total_bill = bill + tip_amount
amount_per_person = total_bill / people

print("\n--- BILL SUMMARY ---")
print("Original bill: ₦", bill)
print("Tip amount: ₦", tip_amount)
print("Total bill: ₦", total_bill)
print("Each person pays: ₦", amount_per_person)
