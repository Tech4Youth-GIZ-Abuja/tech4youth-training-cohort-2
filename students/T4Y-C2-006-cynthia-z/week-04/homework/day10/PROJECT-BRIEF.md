# Project Brief — Cyhara Fashion Official Storefront

## Business Overview
- **Business Name:** Cyhara Fashion
- **Tagline:** Bespoke & Ready-to-Wear Women's and Children's Apparel
- **Location:** Abuja, Nigeria
- **Business Hours:** Monday – Saturday, 7:00 AM – 5:00 PM (WAT)
- **WhatsApp Order Line:** +234 800 000 0000 (`https://wa.me/2348000000000`)
- **Currency:** Nigerian Naira (`₦`)

## Target Customers & Core Experience
- Busy mothers and style-conscious women shopping on mobile phones for quality Ankara outfits, children's party gowns, and custom-tailored pieces.
- Fast, mobile-first browsing with clear Naira pricing, size/age guidance, live search, category filtering, and one-tap WhatsApp checkout.

## Required Features
1. **Header & Store Status:** Display Cyhara Fashion branding, tagline, location, and a live Open/Closed indicator based on business hours (7:00 AM – 5:00 PM).
2. **Today's Special Banner:** Highlight one featured piece (e.g., *Ankara Midi Dress*) with a quick-add button.
3. **Category Filters & Live Search:** Filter pieces by category (`All`, `Women`, `Children`, `Custom & Accessories`) and search by outfit name or description without resetting cart quantities.
4. **Product Cards (`menu.json`):** Show outfit name, category badge, clear description (including size/age range), formatted Naira (`₦`) price, and `+` / `−` quantity buttons.
5. **Smart Order Summary & Delivery:**
   - Calculate item subtotal accurately in Naira (`₦`).
   - Optional Abuja dispatch delivery fee (`₦2,500`) that strictly applies **only when total item quantity > 0** (empty carts always total `₦0`).
   - Optional customer name and delivery address/size note field.
6. **WhatsApp Checkout:** Generate an itemized, pre-filled WhatsApp order message listing selected outfits, quantities, subtotal, delivery option, customer note, and grand total.

## Design Direction
- Warm, refined boutique palette (deep plum/burgundy primary `#4A154B`, warm gold accent `#C59B27`, soft ivory background `#FAF7F2`, crisp dark charcoal text `#1F1A24`).
- Mobile-first single-column layout on small screens (`390px`), expanding cleanly to a 2- or 3-column grid on tablets and desktops with zero horizontal scrolling.