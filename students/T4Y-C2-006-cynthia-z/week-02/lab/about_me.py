# 1. String inputs
name = input("What is your name? ")
city = input("Which city do you live in? ")
favourite_food = input("What is your favourite food? ")

# 2. Integer and float inputs
age = int(input("How old are you? "))
height_m = float(input("What is your height in metres? "))

# 3. Boolean check
is_adult = age >= 18

# 4. Derived values
age_in_5_years = age + 5
height_cm = height_m * 100
food_upper = favourite_food.upper()
age_months = age * 12
age_days = age * 365

# 5. Output welcome, calculations, and data types
print(f"\nWelcome, {name} from {city}!")
print(f"Favourite food: {food_upper}")
print(f"In 5 years, you will be {age_in_5_years}.")
print(f"Roughly {age_months:,} months or {age_days:,} days old.")
print(f"Your height is {height_cm:.1f} cm.")
print(f"Adult status: {is_adult}")

print("\nData types:")
print(f"name: {type(name)}")
print(f"city: {type(city)}")
print(f"favourite_food: {type(favourite_food)}")
print(f"age: {type(age)}")
print(f"height_m: {type(height_m)}")
print(f"is_adult: {type(is_adult)}")