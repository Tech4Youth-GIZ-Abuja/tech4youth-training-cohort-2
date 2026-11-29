BUSINESS_NAME = "Cyhara Fashion"

# 1–6: Chatbot Design Answers
BOT_DESIGN = {
    "1_business_and_goal": (
        "Cyhara Fashion is a bespoke fashion design studio creating ready-to-wear and "
        "custom outfits for women and little girls. The bot answers dress inquiries, "
        "shares starting prices, explains sizing and measurements, and guides customers "
        "to book fittings."
    ),
    "2_target_customer": (
        "Women shopping for everyday elegance, owambe/aso-ebi occasions, or office wear, "
        "and mothers ordering matching mommy-and-me or special-occasion dresses for little girls."
    ),
    "3_tone_and_personality": (
        "Friendly, polite, and formal—warm and welcoming like an attentive boutique "
        "stylist while remaining courteous and professional."
    ),
    "4_supported_topics": [
        "dress styles (women's & little girls')",
        "starting prices and fabric options",
        "size guide and custom measurements",
        "production timeline and express orders",
        "fitting appointments and delivery",
    ],
    "5_out_of_scope_fallback": (
        "Thank you for reaching out to Cyhara Fashion. I want to make sure you receive "
        "accurate guidance on that request, so let me connect you directly with our "
        "head stylist/tailor. Please share your preferred name and contact detail, or "
        "call/WhatsApp our studio desk between 9:00 AM and 6:00 PM."
    ),
    "6_friday_ai_upgrade": (
        "Use an LLM on Friday to understand natural customer descriptions (such as event "
        "themes, fabric preferences, or age/size combinations for mommy-and-me sets) and "
        "recommend matching Cyhara Fashion dresses from the price dictionary."
    ),
}

# Menu / Price List (in Naira) ready for Friday's bot
DRESS_PRICES = {
    "women ankara midi dress": 25000,
    "women silk evening gown": 55000,
    "women corporate shift dress": 22000,
    "women aso-ebi lace gown": 65000,
    "little girls tulle party dress": 18000,
    "little girls ankara pinafore dress": 14000,
    "little girls flower girl gown": 28000,
    "mommy and me matching ankara set": 38000,
}


if __name__ == "__main__":
    print(f"=== {BUSINESS_NAME} — Chatbot Design ===\n")
    for question, answer in BOT_DESIGN.items():
        print(f"{question}:")
        if isinstance(answer, list):
            for item in answer:
                print(f"  - {item}")
        else:
            print(f"  {answer}")
        print()

    print("=== Cyhara Fashion Dress Price List ===")
    for dress, price in DRESS_PRICES.items():
        print(f"- {dress.title()}: ₦{price:,}")