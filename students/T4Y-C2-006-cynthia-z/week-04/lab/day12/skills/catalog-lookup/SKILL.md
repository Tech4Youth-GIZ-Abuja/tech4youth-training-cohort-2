---
name: catalog-lookup
description: Looks up official Cyhara Fashion product prices in Naira (₦), available sizes, and stock status from catalog.json using catalog_lookup.py.
---

# Catalog Lookup Skill — Cyhara Fashion

## Steps
1. Run `python .agents/skills/catalog-lookup/catalog_lookup.py "<item or category>"` in the project root.
2. Quote the **exact** item name, Nigerian Naira (₦ / NGN) price, sizes, and stock status printed by the script. Never guess or round a price.
3. If the script prints **"Not listed — confirm with Cynthia"**, tell the customer you will check with Cynthia, your manager.
4. When a customer confirms an in-stock item, pass the exact verified item name and Naira amount directly into `place_order`.