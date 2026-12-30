# Day 23: Sign Letters CNN (Steps 1–5)

**Student ID:** `T4Y-C2-006`  
**Branch:** `week-08/T4Y-C2-006`

## Files in This Folder
- `day23_sign_letters_cnn.ipynb` — Complete notebook with saved outputs (including the Step 5A real-world hand photo test)
- `accuracy_table.png` — Screenshot of the Step 4C accuracy comparison table
- `teachable_machine_preview.jpg` — Teachable Machine live preview predicting **Letter A** (100%)
- `teachable_machine_preview2.jpg` — Teachable Machine live preview predicting **Nothing** (100%)

## Step 4C: Model Accuracy Comparison

| Model | Test Accuracy | Notes |
| :--- | :---: | :--- |
| Normal network (Dense) | **58.7%** | Baseline without convolutions |
| CNN | **93.1%** | Added Conv2D layers |
| CNN + Augmentation | **96.0%** | Improved generalization with augmented data |

Saved model: `sign_letters_cnn.keras` (kept locally to avoid committing large weight files).

## Step 5A: Real-World Photo Test (Dataset Shift)
- Uploaded a real-world hand photo (`V`) cropped and resized to `28×28` grayscale (`download (8).png`).
- Model prediction: **P: 54%**, **L: 45%**, **W: 1%**.
- **Takeaway:** Even with **96.0%** test accuracy, differences in lighting, background, skin tone, and framing between the training dataset and a real webcam/phone photo can cause misclassifications.

## Step 5: Teachable Machine (Hand Signs)
Trained a 4-class webcam image classifier on Teachable Machine:
- **Letter A** (closed fist): 66 samples — live preview predicted **100%**
- **Letter V** (two fingers / peace sign): 64 samples
- **Letter L** (thumb and index finger): 63 samples
- **Nothing** (empty background, no hand): live preview predicted **100%**

## Task 4: What Would a Fair Sign-Language Dataset for Our Class Need?
1. **Diverse people & skin tones:** Hands from everyone in the class across different skin tones, hand sizes, nail lengths, and dominant hands (left and right).
2. **Varied lighting & backgrounds:** Samples captured in bright daylight, dim indoor light, cluttered rooms, and plain walls—not just one clean background.
3. **Real-world angles & distances:** Slight tilts, rotations, partial frames, and closer/farther distances from the camera, plus a **Nothing / no-hand** class so empty frames are not misread as letters.
4. **Balanced counts & verified labels:** Roughly equal sample counts per letter/sign with double-checked labels so confusing pairs (such as `V` and `L`) do not contain noisy data.
5. **Consent & privacy:** Recorded only with each participant's permission, with clear rules on where images are stored and how they will be deleted afterward.