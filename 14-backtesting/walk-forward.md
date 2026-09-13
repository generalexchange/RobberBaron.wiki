# Walk-Forward (Backtesting)

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **ADR:** [`../01-architecture/adr/ADR-010-walk-forward-validation.md`](../01-architecture/adr/ADR-010-walk-forward-validation.md)  
> **Companions:** [`out-of-sample.md`](14-backtesting/out-of-sample), [`../07-financial-machine-learning/walk-forward-validation.md`](../07-financial-machine-learning/walk-forward-validation.md), [`../07-financial-machine-learning/purged-cv.md`](../07-financial-machine-learning/purged-cv.md)

---

## Simple View

**Walk-forward** evaluation trains (or calibrates) on a past window, tests on the subsequent window, then rolls forward—respecting time. It is the default discipline for promotion-grade Robber Baron research results (**PLANNED** harness).

> **IMPORTANT**
> A single full-sample backtest with parameters chosen on that same sample is not walk-forward, even if you call it “validated.”

---

## Practical View

### Schemes

| Scheme | Description |
|--------|-------------|
| Rolling | Fixed-length train window slides |
| Expanding | Train origin fixed; train end grows |
| Anchored | Variants with fixed anchors / regime blocks |

### Design choices to declare

- Train length, test length, step size  
- Refit frequency  
- Purge / embargo relative to label horizons  
- Whether hyperparameters are re-selected inside each fold (nested)  
- Cost model held fixed vs re-estimated  

```mermaid
flowchart LR
  T1[Train 1] --> S1[Test 1]
  T2[Train 2] --> S2[Test 2]
  T3[Train 3] --> S3[Test 3]
```

> **WARNING**
> Tuning fold boundaries until results look good is snooping. Freeze the fold recipe.

### Aggregation

Report distribution of fold metrics, not only the pooled Sharpe. Failures in a subset of folds are evidence, not nuisances to hide.

---

## Mathematical View

Folds \(k=1..K\) with train \(\mathcal{D}^{\mathrm{tr}}_k\) and test \(\mathcal{D}^{\mathrm{te}}_k\), \(\max\mathcal{D}^{\mathrm{tr}}_k < \min\mathcal{D}^{\mathrm{te}}_k\) after embargo. For each fold, \(\hat\pi_k = \mathcal{A}(\mathcal{D}^{\mathrm{tr}}_k)\), evaluate \(\Phi_k = \Phi(\hat\pi_k; \mathcal{D}^{\mathrm{te}}_k)\).

Promotion criteria (**PLANNED** policy examples—not fake thresholds presented as universal):

- Median \(\Phi_k\) beats baseline by a pre-registered margin **or**  
- Formal test accounting for dependence across folds  

Exact numeric cutoffs belong in versioned policy docs when implemented—not invented here as marketing numbers.

---

## Robber Baron use case (PLANNED)

**Intent:** Mandatory for scored research results destined for General.exchange consumption. Experiments may exist without it; they stay at low verification tiers.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`../15-model-validation/validation-framework.md`](../15-model-validation/validation-framework.md)  
- [`overfitting.md`](14-backtesting/overfitting)  

---

*Roll forward in time—or admit you never left the sample.*
