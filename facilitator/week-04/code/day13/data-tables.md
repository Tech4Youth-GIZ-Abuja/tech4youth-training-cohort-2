# Data tables for the Day 13 project
Make these 4 tables in n8n before you build: **Overview → Data tables → Create data table**
(or the **+** button → Data table). Use these names and columns exactly (lower case),
then the ready-made workflows find them by name.

| Table | Columns (name · type) | Used in |
|---|---|---|
| `enquiries` | name · String, phone · String, event_date · String, guests · Number, message · String | Step 1 |
| `tasks` | task · String, due · String, done · Boolean | Step 2 |
| `orders` | customer · String, phone · String, items · String, total · Number, delivery · Boolean, status · String | Steps 3 and 5 |
| `bookings` | name · String, phone · String, date · String, time · String, people · Number, event · String | Step 4 |

n8n adds `id`, `createdAt` and `updatedAt` columns by itself.
Dates are saved as text like `2026-12-12` so they are easy for the AI to read and write.
