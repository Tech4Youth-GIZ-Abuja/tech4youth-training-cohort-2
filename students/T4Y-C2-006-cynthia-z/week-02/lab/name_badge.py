# 1. Get and clean inputs
first_name = input("Enter first name: ").strip().title()
last_name = input("Enter last name: ").strip().title()
dream_job = input("Enter dream job: ").strip().title()

# 2. Build full name, initials, and username with year (2026 -> 26)
full_name = f"{first_name} {last_name}"
initials = f"{first_name[0]}{last_name[0]}"
year_suffix = "26"
username = f"{first_name.lower()}.{last_name.lower()}{year_suffix}"

# 3. Count vowels in the full name
vowels = "aeiouAEIOU"
vowel_count = sum(1 for char in full_name if char in vowels)

# 4. Size badge width to fit the longest line
badge_lines = [
    f"{full_name} ({initials})",
    dream_job,
    f"@{username}",
]
badge_width = max(len(line) for line in badge_lines) + 4
border = "=" * badge_width

print()
print(border)
for line in badge_lines:
    print(line.center(badge_width))
print(border)
print(f"Vowels in full name: {vowel_count}")

# 5. Check if the job is a tech role
job_lower = dream_job.lower()
if "developer" in job_lower or "engineer" in job_lower:
    print("Tech alert: Welcome to the builder crew!")