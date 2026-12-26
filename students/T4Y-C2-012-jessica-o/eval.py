import json
import time
from ai_extractor import extract_tasks

# 15 realistic, clock-independent test cases
TEST_CASES = [
    {
        "category": "Single + time",
        "input": "Remind me to call Sarah tomorrow at 9am",
        "expected_count": 1,
        "expected_has_time": [True],
        "expected_keywords": ["sarah"],
    },
    {
        "category": "Relative time",
        "input": "Remind me to drink water in 30 minutes",
        "expected_count": 1,
        "expected_has_time": [True],
        "expected_keywords": ["water"],
    },
    {
        "category": "Future day",
        "input": "Pay rent next Monday at 10am",
        "expected_count": 1,
        "expected_has_time": [True],
        "expected_keywords": ["rent"],
    },
    {
        "category": "Multiple (2)",
        "input": "Email the slides in 2 hours and pick up groceries tomorrow at 6pm",
        "expected_count": 2,
        "expected_has_time": [True, True],
        "expected_keywords": ["slides", "groceries"],
    },
    {
        "category": "Multiple (3)",
        "input": "Book flight tomorrow morning, call David tomorrow afternoon, and stretch in 15 minutes",
        "expected_count": 3,
        "expected_has_time": [True, True, True],
        "expected_keywords": ["flight", "david", "stretch"],
    },
    {
        "category": "Missing time",
        "input": "Buy milk",
        "expected_count": 1,
        "expected_has_time": [False],
        "expected_keywords": ["milk"],
    },
    {
        "category": "Missing time",
        "input": "Finish reading chapter 4",
        "expected_count": 1,
        "expected_has_time": [False],
        "expected_keywords": ["chapter"],
    },
    {
        "category": "Missing time",
        "input": "Remember to clean my desk",
        "expected_count": 1,
        "expected_has_time": [False],
        "expected_keywords": ["desk"],
    },
    {
        "category": "Casual chat",
        "input": "Thanks, have a great day!",
        "expected_count": 0,
        "expected_has_time": [],
        "expected_keywords": [],
    },
    {
        "category": "Casual chat",
        "input": "Hello, how are you?",
        "expected_count": 0,
        "expected_has_time": [],
        "expected_keywords": [],
    },
    {
        "category": "Casual chat",
        "input": "Okay, got it.",
        "expected_count": 0,
        "expected_has_time": [],
        "expected_keywords": [],
    },
    {
        "category": "Past-time guardrail",
        "input": "Remind me to submit my homework yesterday at 5pm",
        "expected_count": 1,
        "expected_has_time": [False],
        "expected_keywords": ["homework"],
    },
    {
        "category": "Past-time guardrail",
        "input": "Remind me to send the invoice 2 days ago at 9am",
        "expected_count": 1,
        "expected_has_time": [False],
        "expected_keywords": ["invoice"],
    },
    {
        "category": "Messy slang",
        "input": "pls remind me 2 txt mom tmrw at 8pm",
        "expected_count": 1,
        "expected_has_time": [True],
        "expected_keywords": ["mom"],
    },
    {
        "category": "Mixed time",
        "input": "Prepare for the demo tomorrow at 3pm and buy batteries",
        "expected_count": 2,
        "expected_has_time": [True, False],
        "expected_keywords": ["demo", "batteries"],
    },
]


def run_eval():
    results = []
    passed_count = 0
    total_latency = 0.0

    print(f"Running {len(TEST_CASES)} evaluation tests...\n")

    for i, case in enumerate(TEST_CASES, start=1):
        start_time = time.perf_counter()
        try:
            tasks = extract_tasks(case["input"])
            error = None
        except Exception as e:
            tasks = []
            error = str(e)
        latency = time.perf_counter() - start_time
        total_latency += latency

        # Check 1: exact number of tasks
        count_ok = len(tasks) == case["expected_count"]

        # Check 2: keywords appear in extracted titles (order-independent)
        all_titles_lower = " ".join(t["title"].lower() for t in tasks)
        keywords_ok = all(kw in all_titles_lower for kw in case["expected_keywords"])

        # Check 3: right number of tasks WITH a reminder time vs WITHOUT
        actual_time_count = sum(1 for t in tasks if t["remind_at_utc"] is not None)
        expected_time_count = sum(1 for flag in case["expected_has_time"] if flag)
        time_ok = actual_time_count == expected_time_count

        passed = (error is None) and count_ok and keywords_ok and time_ok
        if passed:
            passed_count += 1

        status = "PASS" if passed else "FAIL"
        print(f"[{i:02d}/{len(TEST_CASES)}] {status} | {case['category']:<20} | {latency:.2f}s | {case['input']}")
        if not passed:
            print(f"        Expected count={case['expected_count']}, times={expected_time_count}, keywords={case['expected_keywords']}")
            print(f"        Got      tasks={tasks}")
            if error:
                print(f"        Error    {error}")

        results.append({
            "id": i,
            "category": case["category"],
            "input": case["input"],
            "passed": passed,
            "latency_sec": round(latency, 2),
            "expected_count": case["expected_count"],
            "actual_count": len(tasks),
            "tasks": tasks,
            "error": error,
        })

        # Small pause to avoid hitting free-tier rate limits
        time.sleep(1.5)

    accuracy = (passed_count / len(TEST_CASES)) * 100
    avg_latency = total_latency / len(TEST_CASES)

    summary = {
        "total_tests": len(TEST_CASES),
        "passed": passed_count,
        "failed": len(TEST_CASES) - passed_count,
        "accuracy_percent": round(accuracy, 1),
        "avg_latency_sec": round(avg_latency, 2),
        "results": results,
    }

    with open("eval_results.json", "w", encoding="utf-8") as f:
        json.dump(summary, f, indent=2)

    print("\n" + "=" * 55)
    print(f"FINAL SCORE: {passed_count}/{len(TEST_CASES)} ({accuracy:.1f}% accuracy)")
    print(f"AVG SPEED:   {avg_latency:.2f} seconds per message")
    print("Saved detailed report to eval_results.json")
    print("=" * 55)


if __name__ == "__main__":
    run_eval()