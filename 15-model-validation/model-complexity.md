# Model Complexity

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`../14-backtesting/overfitting.md`](../14-backtesting/overfitting.md), [`model-comparison.md`](15-model-validation/model-comparison), [`../06-machine-learning/model-selection.md`](../06-machine-learning/model-selection.md)

---

## Simple View

**Model complexity** is the effective capacity to fit idiosyncratic patterns. Richer models need stronger evidence and stronger regularization—computational and statistical.

---

## Practical View

### Complexity notions

| Notion | Examples |
|--------|----------|
| Parametric count | Weights, leaves |
| Hypothesis class | VC-style intuition |
| Search complexity | Trials × features |
| Temporal flexibility | Many horizons/regimes |
| Strategy degrees of freedom | Knobs in \(\pi\) |

### Occam pressure (intent)

Prefer the simpler model when skill deltas are negligible under uncertainty. Document complexity taxes when scoring ([`strategy-score.md`](15-model-validation/strategy-score)).

> **RESEARCH NOTE**
> Complexity is not evil; *unbudgeted* complexity is.

---

## Mathematical View

Generalization bounds schematically increase with capacity measures \(\mathfrak{C}(\mathcal{H})\) and decrease with sample size. In finance, effective sample size is reduced by dependence—capacity must be judged accordingly.

---

## Robber Baron use case (PLANNED)

**Intent:** Cards show complexity summaries; auto-flags when trial budget is huge relative to eras.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`uncertainty.md`](15-model-validation/uncertainty)  
- [`../07-financial-machine-learning/regularization.md`](../07-financial-machine-learning/regularization.md)  

---

*Capacity without evidence is a story engine.*
