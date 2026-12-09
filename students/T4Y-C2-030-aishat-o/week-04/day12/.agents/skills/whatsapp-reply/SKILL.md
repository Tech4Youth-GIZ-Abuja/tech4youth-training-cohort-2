---
name: whatsapp-reply
description: Writes a reply to a customer's WhatsApp or Instagram message for Mama Put Kitchen. Use when the manager pastes a customer message or asks how to answer a customer.
---

# WhatsApp reply

## Steps
1. Read the customer's message. Decide what they want: price question, order,
   opening hours, delivery, complaint or something else.
2. Get the facts: use the `get_menu` tool if it is connected, otherwise read `menu.json`.
3. If they are ordering, work out the total (use `calculate_order` if connected).
   Show each item, delivery if wanted, and the TOTAL. Ask them to confirm.
4. Write the reply:
   - Start with a greeting and their name if you know it.
   - Under 60 words. One emoji at most.
   - Same language style as the customer (English or Pidgin).
   - End with a clear next step ("Reply YES to confirm").
   - End with: "Thank you for choosing Mama Put!"
5. Complaint, refund or allergy? Write a short, kind holding reply, then add a line
   for the manager that starts with **ESCALATE:** and says why.

## Output format
**Reply to send:**
> the message

**Note for manager:** (only if needed)

## Example
Customer: "how much be jollof and chicken? deliver to wuse market"
**Reply to send:**
> Good afternoon! Jollof rice na ₦2,500 and chicken na ₦1,500. Delivery within Wuse na ₦1,000, so total na ₦5,000 😊 Reply YES make we confirm am.
