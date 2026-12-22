Q: What are Cyhara Fashion's operating hours and currency? 
A: 7:00 AM–5:00 PM WAT in NGN (01-storefront-catalog.md).

Q: Which files make up the storefront catalog setup? 
A: index.html, style.css, script.js, and menu.json (01-storefront-catalog.md).

Q: Name the three confirmed AI Fashion Capstone outfit-pairing items. 
A: Floral Organza Dress, Nude Block-Heel Strappy Sandals, and Structured Gold Beaded Clutch (01-storefront-catalog.md, 03-sizing-and-tailoring.md).

Q: What must happen before quoting exact NGN prices or stock? A: Verify current stock, exact NGN prices, and availability in menu.json (01-storefront-catalog.md).

Q: Which script runs the customer-care assistant? 
A: tolu_bot.py (02-customer-care-tolu.md).

Q: Which languages does tolu_bot.py support? 
A: English and Nigerian Pidgin (02-customer-care-tolu.md).

Q: What must tolu_bot.py never invent? 
A: Discounts, delivery promises, or prices not in the catalog/sources (02-customer-care-tolu.md).

Q: Which cases require escalation to human review? A: Complex custom tailoring, sizing exceptions, or disputes (02-customer-care-tolu.md).

Q: What is the capstone sizing/recommendation endpoint and stack? 
A: POST /api/outfit-recommendation using FastAPI, Uvicorn, Groq, and pose-landmark estimation (03-sizing-and-tailoring.md).

Q: What must happen before cutting fabric from pose-landmark estimates? 
A: Confirm final measurements and alteration tolerances because estimates are approximations (03-sizing-and-tailoring.md).