# Resampling

> **Status:** RESEARCH / PLANNED resampling utilities for inference under awkward sampling distributions. Companion specialty: [`bootstrap.md`](04-statistics/bootstrap).
>
> Brand: **Robber Baron**. Companions: [`hypothesis-testing.md`](04-statistics/hypothesis-testing), [`confidence-intervals.md`](04-statistics/confidence-intervals), [`../07-financial-machine-learning/purged-cv.md`](../07-financial-machine-learning/purged-cv.md).

---

## Simple View

When analytic standard errors are a fairy tale, **resample the data** under a null or under an empirical measure to see how a statistic dances.

Families:

- **Permutation / randomization tests** — shuffle labels (or signs) under exchangeability nulls  
- **Bootstrap** — resample to approximate sampling distributions ([`bootstrap.md`](04-statistics/bootstrap))  
- **Subsampling / jackknife** — leave-out style uncertainty  
- **Monte Carlo under a fitted model** — parametric resampling  

> **WARNING**
> i.i.d. resampling destroys time dependence. For returns, prefer block, stationary, or model-based resampling—or state that you are testing a deliberately strong null.

---

## Practical View

### Choosing a scheme

| Question | Scheme |
|----------|--------|
| Is this cross-sectional score exchangeable under no-skill? | Permutation of labels |
| What’s the sampling variability of \(\hat\theta\)? | Bootstrap (dependence-aware) |
| Compare models with dependent forecast errors | Carefully designed MC / block methods |
| CV for ML with overlapping labels | Purged / embargoed folds—not naive shuffle |

### Practical steps for a permutation test

1. Choose statistic \(T\) (e.g., mean long-short return)  
2. State exchangeability assumption under \(H_0\)  
3. Generate permutations (or sign flips)  
4. One-sided/two-sided \(p\) from null distribution  
5. Archive seeds and permutation count  

---

## Mathematical View

### Randomization tests

If \(H_0\) implies that all permutations in a group \(G\) leave the data law invariant, then the permutation distribution of \(T\) is exact conditionally on the orbit. This is older than bootstrap (Fisherian randomization).

### Sign tests for returns

Under a strong null that returns are symmetric about 0 and independent, sign flips of returns generate a null for many statistics. Independence fails → interpret cautiously.

### Subsampling

Politis–Romano style methods use blocks of length \(b\) with theory for dependent data—bandwidth-like choices appear again.

### Relationship to CV

Cross-validation resamples **training sets** for prediction error estimation; it is not automatically a valid test of economic edge. Finance needs purged CV ([`../07-financial-machine-learning/purged-cv.md`](../07-financial-machine-learning/purged-cv.md)).

---

## Strengths / weaknesses

**Strengths:** Fewer closed-form fantasies; flexible statistics.  
**Weaknesses:** Wrong resampling scheme ⇒ confidently wrong \(p\)-values; compute cost; subtle invalidity under dependence.

---

## Financial applications

- Null distributions for backtest statistics  
- Uncertainty on complex functionals (drawdown-based metrics—still careful)  
- Feature importance stability via resampling  

---

## Failure modes

1. Shuffling adjacent days independently while claiming realism.  
2. Tiny permutation counts.  
3. Permuting after selecting the best strategy (selection not included in null).  

---

## Computational cost

Typically \(B\times\) cost of one statistic evaluation. Parallelizable.

---

## Robber Baron use case (PLANNED)

**Intent:** Research platform offers permutation and block-resampling nulls for registered metrics; schemes declared in experiment configs.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`bootstrap.md`](04-statistics/bootstrap)  
- [`hypothesis-testing.md`](04-statistics/hypothesis-testing)  
- [`../07-financial-machine-learning/multiple-testing.md`](../07-financial-machine-learning/multiple-testing.md)  

---

*Resample the dependence you believe—or admit the null you actually tested.*
