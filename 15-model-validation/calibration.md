# Calibration

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`../07-financial-machine-learning/calibration.md`](../07-financial-machine-learning/calibration.md), [`uncertainty.md`](15-model-validation/uncertainty), [`confidence.md`](15-model-validation/confidence)

---

## Simple View

A forecast is **calibrated** when events declared at probability \(p\) occur about fraction \(p\) of the time (for the relevant partition). Calibration is about honesty of probabilities—not about alpha.

> **IMPORTANT**
> A calibrated forecast can still be useless if it is no sharper than a trivial baseline.

---

## Practical View

### Tools

- Reliability diagrams  
- Expected calibration error (ECE) and relatives  
- PIT histograms for continuous forecasts  
- Cross-sectional vs conditional calibration checks  

### Finance cautions

- Regime shifts break calibration  
- Overlapping forecasts induce dependence  
- Rare events need specialized evaluation  

> **WARNING**
> Recalibrating on the test set to “fix” reliability is contamination.

---

## Mathematical View

For probabilistic forecast \(F_t\) of \(Y_{t+h}\), ideal calibration includes

\[
\mathbb{P}(Y_{t+h} \le F_t^{-1}(u) \mid \mathcal{I}_t) = u \quad \forall u\in(0,1)
\]

(simplified statement). Empirical PIT values should be near-uniform under correct conditional calibration, subject to dependence caveats.

---

## Robber Baron use case (PLANNED)

**Intent:** Probabilistic models report calibration diagnostics alongside sharpness/skill.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`statistical-validation.md`](15-model-validation/statistical-validation)  
- [`../04-statistics/probability.md`](../04-statistics/probability.md)  

---

*Say 30% only if the world agrees about 30% of the time.*
