# 1. Business rule dictionary with 5 keywords
ANSWERS = {
    "desk": "Day passes are ₦3,500 and monthly desks are ₦65,000.",
    "wifi": "We run dual-ISP fibre internet with backup power all day.",
    "hours": "We are open 7:00 AM to 10:00 PM on weekdays and 9:00 AM to 8:00 PM on weekends.",
    "book": "You can reserve a seat on our website or message us on WhatsApp.",
    "parking": "Free secure parking is available right beside the hub.",
}


def clean(text):
    return text.strip().lower().replace("?", "")


def reply(message):
    words = message.split()
    if "hello" in words or "hi" in words:
        return "Hello! I'm Tolu. Ask about desk pricing, wifi, hours, booking, or parking."

    for keyword, answer in ANSWERS.items():
        if keyword in message:
            return answer

    return "Sorry, I can help with desk, wifi, hours, book, or parking questions."


chat_history = []

print("Tolu: Welcome! Ask a question or type 'bye' to finish.")
while True:
    message = clean(input("You: "))

    if message == "bye":
        chat_history.append(message)
        print("Tolu: Goodbye! Have a productive day.")
        break

    chat_history.append(message)
    print(f"Tolu: {reply(message)}")

print("\n--- Messages Sent This Session ---")
for idx, msg in enumerate(chat_history, start=1):
    print(f"{idx}. {msg}")