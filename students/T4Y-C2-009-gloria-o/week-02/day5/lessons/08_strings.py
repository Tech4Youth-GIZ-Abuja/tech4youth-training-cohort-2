# Lesson 8 · Strings: text
# A string is text inside quotes. Python calls the type str.
# Run it:  python 08_strings.py

full_name = "Okpara Gloria"
city = 'Abuja'
message = "I'm learning Python"      # use " " when the text contains '

print(full_name)
print(type(full_name))

# Join strings with +
full = full_name + " from " + city + "and" + message
print(full)

# len() counts the characters (letters, spaces and symbols)
print(len(full_name))

# Each character has a position (index). Counting starts at 0!
print(full_name[0])     # O
print(full_name[-1])    # a  (negative counts from the end)


# ── TRY IT YOURSELF ──
# 1. Make a variable with your full name. Print how many characters it has.
# 2. Print the first letter of your name and the last letter.
# 3. Join your first name and your city with + so it prints like: Amina - Kano
