import os
import time
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.getenv("OPENROUTER_API_KEY"),
)

models_to_test = [
    "openrouter/free",
    "google/gemma-4-26b-a4b-it:free",
    "nvidia/nemotron-3.5-lightning:free",
]

math_prompt = (
    "Cyhara Fashion charges ₦22,500 per custom dress. "
    "A customer orders 4 dresses and gets a ₦7,500 discount. "
    "What is the final amount in Naira? Show each step clearly."
)

for model_id in models_to_test:
    start = time.perf_counter()
    try:
        response = client.chat.completions.create(
            model=model_id,
            messages=[{"role": "user", "content": math_prompt}],
        )
        elapsed = time.perf_counter() - start
        print(f"\n=== Requested: {model_id} | Served by: {response.model} | {elapsed:.2f}s ===")
        print(response.choices[0].message.content)
    except Exception as exc:
        elapsed = time.perf_counter() - start
        print(f"\n=== Requested: {model_id} | Failed after {elapsed:.2f}s: {exc} ===")
    time.sleep(1.5)