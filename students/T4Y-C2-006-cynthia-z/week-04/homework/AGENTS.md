# AGENTS.md

## Identity and project

- Project owner: Cynthia
- Role: Student developer building `week-04-site`
- Business: Cyhara Fashion
- Tagline: Bespoke & Ready-to-Wear Women's and Children's Apparel
- Location: Abuja, Nigeria
- Currency: Nigerian Naira (`₦`)

Every agent working in this repository must follow these rules.

## Required reading

- Read `PROJECT-BRIEF.md` before planning or changing code.
- Read `menu.json` before editing products, categories, prices, descriptions, or the featured item.
- Check existing code before replacing or deleting anything.
- Do not assume missing requirements when the project brief already defines them.

## File and technology rules

- Keep the implementation simple.
- Use only `index.html`, `style.css`, and `script.js` for website code.
- Do not add frameworks, build tools, packages, or extra source files unless Cynthia explicitly approves them.
- Do not rename or remove the existing product files without approval.
- Make focused changes. Do not change unrelated sections.

## Approval rules

- Ask Cynthia for approval before creating or modifying any file.
- Ask for approval before deleting any file.
- If a choice would significantly affect the design or behavior, ask a clear question instead of guessing.
- After approval, complete the requested work rather than stopping at a suggestion or plan.

## Cyhara Fashion requirements

- Keep the warm boutique design:
  - Deep plum/burgundy: `#4A154B`
  - Warm gold: `#C59B27`
  - Soft ivory: `#FAF7F2`
  - Dark charcoal: `#1F1A24`
- Keep the page mobile-first and usable at `390px` wide.
- Use a responsive grid: one column on phones, two columns on tablets, and three columns on desktops.
- Prevent horizontal scrolling.
- Keep the footer and all controls accessible by keyboard.

## Required storefront behavior

- Load every product from `menu.json`.
- Show product name, category, description, size or age range, and formatted Naira price.
- Show quantity increase and decrease buttons.
- Keep live category filters working for All, Women, Children, and Custom & Accessories.
- Keep live search working for product names and descriptions.
- Keep cart quantities intact when filtering or searching.
- Keep Today's Special connected to the featured product.
- Keep the store Open/Closed indicator aligned with Abuja business hours:
  - Monday to Saturday
  - 7:00 AM to 5:00 PM
  - West Africa Time (WAT)
- Keep customer name and delivery address or size/age note fields in the order section.
- Generate a pre-filled WhatsApp message containing selected items, quantities, subtotal, delivery choice, customer note, and grand total.

## Delivery and totals

- Use an Abuja dispatch fee of `₦2,500`.
- Apply the delivery fee only when the total cart quantity is greater than zero.
- An empty cart must always show:
  - Subtotal: `₦0`
  - Delivery: `₦0`
  - Grand total: `₦0`
- Never calculate a fee for an empty cart.
- Accurately calculate quantities, line totals, subtotal, delivery fee, and grand total.

## Communication and explanations

- Explain every new word, acronym, or technical term in simple language.
- Keep explanations clear, beginner-friendly, and direct.
- Prefer plain examples over unexplained technical language.
- Do not hide errors or claim verification that was not performed.

## Verification

- Check JavaScript syntax before completing a code change.
- Serve the site locally and verify `index.html` and `menu.json` respond.
- Test the cart, empty-cart guard, delivery option, search, filters, Today's Special, and WhatsApp message.
- Test or inspect the layout at mobile and desktop widths.
- Do not finish with known broken behavior or unresolved validation errors.
