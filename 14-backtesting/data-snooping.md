# Data Snooping

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`selection-bias.md`](14-backtesting/selection-bias), [`overfitting.md`](14-backtesting/overfitting), [`../07-financial-machine-learning/multiple-testing.md`](../07-financial-machine-learning/multiple-testing.md)

---

## Simple View

**Data snooping** is repeatedly querying the same historical sample—features, hyperparameters, assets, horizons—until a pleasing pattern appears, then treating that pattern as a fresh discovery.

The dataset has only so many independent surprises. You spent them.

> **IMPORTANT**
> Each peek is a test. Unlogged peeks are still tests.

---

## Practical View

### Snooping pathways

- Manual chart gazing → rule extraction → “validation” on same charts  
- Grid search without holdout  
- Feature libraries with thousands of candidates, one sample  
- Iterating until walk-forward “just works” by redesigning folds  

### Controls (PLANNED)

| Control | Role |
|---------|------|
| Trial ledger | Count attempts |
| Pre-registration | Freeze protocol |
| Nested validation | Separate selection from evaluation |
| Holdout vault | Rarely opened eras |
| Complexity tax | Penalize rich search |
| Team norms | Discourage silent reruns |

> **WARNING**
> Reusing a “test set” as a development set because “we only looked once” is still snooping if looking changed decisions.

---

## Mathematical View

Family-wise error and false discovery rate formalisms apply when \(M\) hypotheses are tested on shared data. If unadjusted \(p\)-values or Sharpe ratios are reported for the winner, Type I error inflates.

Let \(T_{(1)}\) be the max test statistic. Under a global null, \(P(T_{(1)} > c)\) grows with \(M\). Corrections (Bonferroni, BH, deflated Sharpe-type adjustments) are tools—not talismans. Economic validation remains required.

---

## Robber Baron use case (PLANNED)

**Intent:** Research integrity gates require declared search budgets; unverifiable “we only tried a few” is insufficient for high verification tiers.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`../15-model-validation/statistical-significance.md`](../15-model-validation/statistical-significance.md)  
- [`walk-forward.md`](14-backtesting/walk-forward)  

---

*The data remembers how many times you asked.*
