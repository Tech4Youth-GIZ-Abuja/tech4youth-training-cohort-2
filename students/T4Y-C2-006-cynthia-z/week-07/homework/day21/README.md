## Homework Results (30 Cyhara Fashion Reviews)

- **VADER accuracy:** 83% (25/30)

- **Custom model accuracy:** 57% (17/30)

- **Biggest mistake in the confusion matrix:** Severe `negative` bias—**6 positive** and **6 neutral** reviews were misclassified as `negative` (negative precision: 0.43), while 1 real complaint (*"Delivery was three days late and I missed my event."*) was misclassified as `positive`. Because the model was trained on a small food-review set, unfamiliar tailoring/fashion terms defaulted to `negative`.

## When to Choose Rules vs. a Model
- **Choose rules (like VADER or keyword checks) when:** you have little or no labeled data, need immediate setup with zero training cost, want 100% explainable logic, or are handling standard English reviews and strict policy/keyword triggers.
- **Choose a trained ML model when:** you have enough labeled examples from your actual domain, customers rely heavily on local slang/Pidgin/shorthand that generic lexicons miss, or multi-word context matters more than standalone dictionary scores.