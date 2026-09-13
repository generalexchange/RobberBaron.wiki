# Confidence

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`uncertainty.md`](15-model-validation/uncertainty), [`statistical-significance.md`](15-model-validation/statistical-significance), [`../11-monte-carlo/confidence-intervals.md`](../11-monte-carlo/confidence-intervals.md)

---

## Simple View

**Confidence** in Robber Baron means a *defined* uncertainty statement—interval, posterior credible set, calibration diagnostic, or tiered evidence grade—not a vibes-based percentage attached to a trade idea.

> **WARNING**
> “High confidence buy” is marketing language. It is not allowed as a research claim format.

---

## Practical View

### Allowed confidence objects

| Object | Meaning |
|--------|---------|
| CI / SE | Sampling uncertainty of a metric under protocol |
| Predictive interval | Outcome range under model |
| Credible interval | Bayesian parameter/predictive uncertainty |
| Verification tier | Evidence grade (≠ profit odds) |
| Health state | Operational confidence in pipeline |

### Disallowed conflations

- Tier badge → win probability  
- Narrow MC SE → low market risk  
- In-sample fit → OOS confidence  

---

## Mathematical View

A \((1-\alpha)\) confidence interval \(C_n\) for functional \(\theta\) satisfies \(\mathbb{P}(\theta\in C_n)\to 1-\alpha\) under stated assumptions. Those assumptions rarely include “markets won’t change.” Epistemic gaps sit outside classical CI coverage.

---

## Robber Baron use case (PLANNED)

**Intent:** UI/copy guidelines for General.exchange consume this vocabulary; research outputs use structured confidence fields.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`verification.md`](15-model-validation/verification)  
- [`research-integrity.md`](15-model-validation/research-integrity)  

---

*Define confidence—or refuse the word.*
