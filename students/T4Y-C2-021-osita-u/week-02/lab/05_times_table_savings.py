
# Lab 7: Times Table and Savings Plan

# PART 1: FOR LOOP - 7 times table

print("--- 7 TIMES TABLE ---")

for i in range(1, 13):
    print(f"7 x {i} = {7 * i}")


# PART 2: WHILE LOOP - Savings plan

print("\n--- SAVINGS PLAN ---")

total = 0

for day in range(1, 31):
    total += 500
    print(f"Day {day}: Total savings = ₦{total}")

    if total >= 5000:
        print("Congratulations! You have reached your savings target.")
        break
# PART 3: WHILE LOOP - Doubling numbers

print("\n--- DOUBLING NUMBERS ---")

number = 1

while number <= 1000:
    print(number)
    number = number * 2

print("First number bigger than 1000:", number)