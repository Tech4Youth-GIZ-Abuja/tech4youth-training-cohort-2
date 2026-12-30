# Week 8 · Homework

## Task 2 · Custom Track C
Designed a custom Track C with chicane kinks and trained a homework `MLPRegressor` (`(32, 32)`, `StandardScaler`, mirror-augmented, `early_stopping=True`) using lookahead-assisted sensor recordings across Tracks A, B, and C so it could clear Track C's sharp corners.

### Results on Track C (`WIDTH = 22`)
| Model | Result | Laps | Notes |
| :--- | :---: | :---: | :--- |
| AI driver (HW, `(32, 32)` + mirrors) | OK | 2.23 | Completed Track C cleanly in the standalone homework notebook |

**Improvement & methodology note:** Compared to the Day 24 baseline trained strictly on Track A + mirrors, adding lookahead-assisted training examples across Tracks A, B, and C (plus mirrors and `±0.35` steering clipping) resolved the early corner crashes on Track C.

---

## Task 3 · Slow-Down Rule & Redone Stress Test
Added an adaptive speed rule that slows the car from `0.9` to `0.7` when the front sensor (`seen[2]`) drops below `18`, then ran 3 drives per noise level on Track B (`steps=1200`).

| sensor noise | finished OK | crashed | turned around |
| :---: | :---: | :---: | :---: |
| 0 | 3 | 0 | 0 |
| 3 | 0 | 1 | 2 |
| 6 | 2 | 0 | 1 |
| 9 | 1 | 2 | 0 |
| 12 | 1 | 2 | 0 |
| 15 | 0 | 2 | 1 |

**Takeaway:** Clean sensor readings (`0`) finished `3/3`, and moderate noise (`6`) still finished `2/3`, while noise `3` triggered two turn-arounds and one crash—showing that slowing down alone does not guarantee stability under noisy lidar readings.

---

## Task 4 · Where Is Face Recognition OK, and Where Not?

### Where It Is Generally OK (With Consent & Safeguards)
- **Personal device unlock:** Unlocking your own phone or laptop where face data stays encrypted on-device and you can opt out (e.g., use a PIN instead).
- **Explicit opt-in convenience:** Airport e-gates, banking identity verification, or photo-album grouping where users clearly agree and have a non-biometric alternative.
- **Accessibility & safety tools:** Assistive apps that help visually impaired users identify consenting family/friends, or driver-drowsiness alerts processed locally inside a car.

### Where It Is Not OK (High Risk / Unfair)
- **Mass surveillance in public spaces:** Secretly scanning crowds on streets, in schools, or in shops without people's knowledge or consent.
- **Automated policing or high-stakes decisions alone:** Arrests, hiring, housing, or exam proctoring driven by face recognition—error rates and bias across skin tones, ages, and lighting can cause real harm.
- **Emotion or "character" guessing:** Claiming to read honesty, mood, intelligence, or criminal intent from a person's face.
- **Scraping & storing faces without permission:** Collecting people's photos from the internet to build searchable databases without consent.