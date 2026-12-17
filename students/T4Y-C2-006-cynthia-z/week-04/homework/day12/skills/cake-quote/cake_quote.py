import sys

BASE_PRICES = {
    "6": 18000,
    "8": 28000,
    "10": 42000,
    "12": 60000,
}

FLAVOR_EXTRAS = {
    "vanilla": 0,
    "chocolate": 3000,
    "red velvet": 4500,
    "carrot": 5000,
}

if len(sys.argv) < 3:
    print("Usage: python cake_quote.py <size_in_inches> <flavor>")
    sys.exit(1)

size = sys.argv[1].strip()
flavor = " ".join(sys.argv[2:]).strip().lower()

if size not in BASE_PRICES:
    print(f"Size {size}\" not in standard menu — confirm with Salomi.")
    sys.exit(0)

if flavor not in FLAVOR_EXTRAS:
    print(f"Flavor '{flavor}' not listed — confirm with Salomi.")
    sys.exit(0)

total = BASE_PRICES[size] + FLAVOR_EXTRAS[flavor]
print(f"Cake: {size}-inch {flavor.title()}")
print(f"Base price: ₦{BASE_PRICES[size]:,.0f}")
print(f"Flavor add-on: ₦{FLAVOR_EXTRAS[flavor]:,.0f}")
print(f"Total quote: ₦{total:,.0f}")