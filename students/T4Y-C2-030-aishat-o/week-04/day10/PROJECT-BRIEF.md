# Project brief: Mama Put Kitchen website

## The client
Mama Put Kitchen is a small food shop in Wuse 2, Abuja. Customers order on WhatsApp today.
The owner wants a simple website so customers can see the menu and send an order in one tap.

## Who will use it
Customers on cheap Android phones with slow data. Many read English as a second language.

## Must have (version 1)
1. A header with the shop name and a short welcome line.
2. The menu from `menu.json`: name and price in naira (₦) for every item. Sold-out items are greyed out and say "Sold out".
3. An order basket: a + and − button on every item, the running total, and a "Delivery within Wuse (₦1,000)" tick box.
4. An "Order on WhatsApp" button that opens WhatsApp with the order already typed (items, total, delivery yes/no).
5. Opening hours, area, payment options and the WhatsApp number from `menu.json`.

## Rules
- Plain HTML, CSS and JavaScript only. No frameworks, no build step: it must open by double-clicking `index.html`.
- Works well on a phone screen first, then on a laptop.
- Big buttons (at least 44 px tall), good colour contrast, text at least 16 px.
- Brand colours: charcoal #272727 and yellow #FFE17C.

## Nice to have (version 2, only after version 1 works)
- A search box or food categories.
- A "Today's special" banner.
- Dark mode.
