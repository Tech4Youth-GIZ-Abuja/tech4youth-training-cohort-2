# Week 4 Day 10 — Cyhara Fashion Storefront

## What I Built
I built a mobile-first ordering storefront for **Cyhara Fashion** using HTML, CSS, JavaScript, and `menu.json`. Customers can browse outfits in Nigerian Naira (`₦`), use the **Today's Special** quick-add banner, filter items with a **live search bar**, adjust quantities with `+` / `−` buttons, toggle `₦1,000` delivery (guarded so empty carts stay `₦0`), and send a pre-filled order directly via **WhatsApp** during business hours (7:00 AM – 5:00 PM).

## One Thing the Agent Got Wrong
Initially, ticking the delivery checkbox and reducing all item quantities back to `0` still left a `₦1,000` delivery fee in the total. Reporting the bug with a structured **Did · Saw · Expected** prompt fixed the calculation by adding an explicit `totalQuantity > 0` guard.
