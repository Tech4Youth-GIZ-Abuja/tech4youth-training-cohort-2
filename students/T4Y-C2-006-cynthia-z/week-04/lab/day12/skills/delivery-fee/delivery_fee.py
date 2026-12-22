import sys

RATES = {
    "wuse": 2000,
    "wuse 2": 2000,
    "garki": 2000,
    "maitama": 2500,
    "asokoro": 2500,
    "gwarinpa": 3000,
    "jabi": 2500,
    "utako": 2500,
    "lugbe": 3500,
    "kubwa": 4000,
}

if len(sys.argv) < 2:
    print("Please provide a delivery location.")
    sys.exit(1)

location = " ".join(sys.argv[1:]).strip().lower()
fee = RATES.get(location)

if fee is not None:
    print(f"Location: {location.title()}")
    print(f"Delivery fee: ₦{fee:,.0f}")
else:
    print(f"Location: {location.title()}")
    print("Delivery fee: Not listed — confirm with Cynthia.")