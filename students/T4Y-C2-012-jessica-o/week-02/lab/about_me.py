name = input( "what is your name? ")
city = input ( "which city do you live in? ")
age = int(input( "How old are you? "))
height = float(input( " How tall are you in metres? "))
is_adult = age >= 18.

print(f"Nice to meet you, {name} from {city}! ")
print(f"In 5 years, you will be {age + 5} ")
print(f" your in centimeters: {height * 100} ")
print(f" Adult?: {is_adult} ")
print("Types:", type(name), type(city), type(age), type(height), type(is_adult))
