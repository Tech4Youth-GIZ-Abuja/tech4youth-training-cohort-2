import random

# 1. Requested times table
table = int(input("Which times table do you want? "))

print(f"\n--- {table} Times Table ---")
for i in range(1, 13):
    print(f"{table} x {i} = {table * i}")

# 2. Full 1-12 multiplication grid (nested loop)
print("\n--- 1 to 12 Multiplication Grid ---")
for row in range(1, 13):
    for col in range(1, 13):
        print(f"{row * col:4}", end="")
    print()

# 3. Savings plan with 1% weekly interest
weekly_saving = float(input("\nHow much can you save each week (₦)? "))
goal = 20000
balance = 0.0
weeks = 0

while balance < goal:
    balance += weekly_saving
    balance *= 1.01  # Add 1% interest each week
    weeks += 1

print(
    f"\nWith 1% weekly interest, reaching ₦{goal:,.0f} takes {weeks} week(s) "
    f"(balance: ₦{balance:,.2f})."
)

# 4. Number guessing game (homework)
secret = random.randint(1, 10)
guess = None

print("\n--- Guess the Number (1 to 10) ---")
while guess != secret:
    guess = int(input("Enter your guess: "))
    if guess < secret:
        print("Too low, try again.")
    elif guess > secret:
        print("Too high, try again.")
    else:
        print(f"Correct! The secret number was {secret}.")