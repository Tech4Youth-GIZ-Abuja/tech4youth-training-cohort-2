
# Name Badge Maker

first_name = input("Enter your first name: ")
last_name = input("Enter your last name: ")
role = input("Enter your role: ")

# Clean and format the information
first_name = first_name.strip().title()
last_name = last_name.strip().title()
role = role.strip().title()

full_name = first_name + " " + last_name

# Display the name badge
print("\n==============================")
print("       TECH4YOUTH BADGE")
print("==============================")
print("Name:", full_name)
print("Role:", role)
print("==============================")
