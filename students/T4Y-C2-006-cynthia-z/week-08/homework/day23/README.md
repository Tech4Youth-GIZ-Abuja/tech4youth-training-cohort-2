# Week 8 Homework: Camera Classifier & CNN Score Tuning

## Task 2: Camera Classifier (4+ Classes — Fruits)
Built a real-world 4-class image classifier in Teachable Machine to identify fruits and an empty background:

| Class | Training Samples | Live Preview Result | Screenshot |
| :--- | :---: | :---: | :--- |
| **Banana** | 73 | 100% | `teachablemachineBanana.jpg` |
| **Apple** | 60 | 100% | `teachablemachineApple.jpg` |
| **Soursop** | 83 | 100% | `teachablemachineSoursop.jpg` |
| **Nothing** (empty background) | 74 | 100% | `teachablemachineNothing.jpg` |

### Failure Tests & Observations
- **Different lighting / angle:** Turning a fruit sideways or testing in dimmer light caused confidence to fluctuate because most training samples were captured from a similar front-facing angle and lighting.
- **Unseen object / hand:** Holding a bare hand or an untrained object in front of the background caused the model to force a guess into one of the three fruit classes instead of `Nothing`, because `Nothing` only saw an empty background.
- **Background shift:** Changing the background surface from the plain training wall to a patterned or busier area lowered confidence on the fruits.

---

## Task 3: Beat Our Score (Baseline: 96.0%)
Experiments changing CNN filters, epochs, and data augmentation in `day23_sign_letters_cnn.ipynb`:

| Try | Filters / Architecture Change | Epochs | Augmentation | Test Accuracy |
| :--- | :--- | :---: | :--- | :---: |
| Baseline (Normal) | Dense network (no Conv2D) | — | None | **58.7%** |
| Baseline (CNN) | Original CNN | 5 | None | **94.1%** (prior run: 93.1%) |
| Baseline (CNN + aug) | Original CNN | — | Standard | **96.0%** |
| Try 1 (failed run) | 64/128 filters + Dropout(0.25) (unclipped/init issue) | 15 | Flip + rot/zoom | **4.6%** (`NaN` loss) |
| Try 1 (fixed) | 64/128 filters + Dropout(0.25), `clipnorm=1.0` | 15 | Flip + 0.05 rot/zoom | **95.8%** |
| Try 2 | 64/128/128 + BatchNorm + GAP + Dropout + LR schedule | 20 | 0.04 rot/zoom (no flip) | **99.2%** |

### Summary of Findings
- **Try 2** beat the **96.0%** baseline (**99.2%** test accuracy, **100.0%** final validation accuracy).
- Removing horizontal flips prevented sign-orientation ambiguity, while **BatchNormalization**, **GlobalAveragePooling2D**, **Dropout**, and **ReduceLROnPlateau** stabilized training after early validation swings.
- Note that the initial unclipped **Try 1** run hit `NaN` loss (**4.6%**), confirming why input scaling, gradient clipping, and label-range checks matter during experimentation.

## What a Fair Sign-Language Dataset for Our Class Needs

- **Diverse skin tones and lighting:** Samples captured across light, medium, and dark skin tones—plus bright daylight, warm indoor lighting, dim rooms, and shadows—so the model learns hand *shape*, not brightness or contrast.
- **Different hand sizes, shapes, and accessories:** Both left and right hands, varying finger lengths and widths, nails, rings, watches, bracelets, and sleeves.
- **Varied camera angles and distances:** Slight tilts, rotations, higher/lower angles, and hands further back or slightly off-center rather than only centered, straight-on close-ups.
- **Real-world backgrounds:** Busy rooms, patterned walls, furniture, clothing, and other people in frame—not just plain, solid backgrounds.
- **Motion and natural hand variation:** Slightly imperfect or relaxed versions of each letter (plus motion blur), since real signers do not hold identical textbook poses every time.
- **Balanced classes and a real "Nothing" / negative class:** Roughly the same number of samples per letter, and a `Nothing` class that includes bare hands, random gestures, and empty backgrounds so the model does not force every stray hand into a letter.