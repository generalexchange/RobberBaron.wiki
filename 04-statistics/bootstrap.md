# Bootstrap

> **Status:** RESEARCH / PLANNED bootstrap inference utilities. No bootstrap service implemented in this repository yet.
>
> Brand: **Robber Baron**. Companions: [`resampling.md`](04-statistics/resampling), [`confidence-intervals.md`](04-statistics/confidence-intervals), [`../05-time-series/autocorrelation.md`](../05-time-series/autocorrelation.md), [`../07-financial-machine-learning/walk-forward-validation.md`](../07-financial-machine-learning/walk-forward-validation.md).

---

## Simple View

The bootstrap pretends the **empirical distribution is the world**, then resamples to watch estimators vary. Invented by Efron (1979) for i.i.d. data, later extended—imperfectly—to dependent data.

It is indispensable. It is also a foot-gun when someone `np.random.choice`s returns with replacement and calls the result “market-realistic uncertainty.”

> **WARNING**
> Naive bootstrap on raw financial returns ignores volatility clustering and autocorrelation. Interval coverage can collapse silently.

---

## Practical View

### Variants you will actually discuss

| Variant | Mechanism | Use when |
|---------|-----------|----------|
| i.i.d. bootstrap | Resample rows | Truly exchangeable cross-section |
| Pair bootstrap | Resample \((x_i,y_i)\) | Regression with i.i.d. pairs |
| Residual bootstrap | Resample residuals | Model structure trusted |
| Wild bootstrap | Random weights on residuals | Heteroskedasticity |
| Block bootstrap | Resample contiguous blocks | Short-range dependence |
| Stationary bootstrap | Random block lengths | Politis–Romano style dependence |
| Parametric bootstrap | Simulate from fitted model | Model-based inference |

### Practical protocol (PLANNED)

1. Declare dependence assumptions in config  
2. Choose block length via rule-of-thumb + sensitivity  
3. Use \(B\) large enough for stable percentiles (often thousands)  
4. Prefer studentized / BCa when appropriate  
5. Report sensitivity to block length  

### What bootstrap is *not*

- A substitute for walk-forward economic validation  
- Automatic fix for overfitting from strategy search  
- A model-risk extinguisher  

---

## Mathematical View

### Plug-in principle

Estimate functional \(\theta = T(P)\) by \(T(\hat P_n)\). Bootstrap approximates the law of \(T(\hat P_n)-T(P)\) by the law of \(T(\hat P^*)-T(\hat P_n)\) given data.

### Consistency sketch

Under i.i.d. sampling and smoothness/continuity conditions on \(T\), bootstrap distributions converge to the correct sampling limit (Efron; Bickel–Freedman; later refinements). Failures: extremes, nonsmooth functionals, dependent data without suitable scheme, parameters on boundary.

### Block bootstrap idea

Partition series into blocks of length \(\ell\), resample blocks to rebuild pseudo-series of length \(n\). \(\ell\to\infty\) and \(\ell/n\to 0\) needed in asymptotic stories—finite samples hurt.

### Bootstrap prediction vs parameter inference

Resampling historical paths does not automatically yield calibrated predictive intervals under non-stationarity. For forecasting evaluation, prefer genuine forward validation ([`../05-time-series/forecasting.md`](../05-time-series/forecasting.md)).

---

## Strengths

- Works for awkward statistics  
- Minimal analytic derivation  
- Encourages empirical sampling distributions  

## Weaknesses

- Dependence & non-stationarity  
- Computational cost \(B\times\)  
- False confidence if misapplied  
- Some functionals (max drawdown laws) remain statistically delicate  

---

## Financial applications

- CIs for estimated moments, betas, score differentials  
- Null distributions for backtest metrics under chosen dependence  
- Stability of feature importances  

---

## Failure modes / requirements / validation

**Failure:** i.i.d. bootstrap on GARCH-like residuals still wrong if you bootstrap raw returns.  
**Features/data:** full series with time index preserved inside blocks.  
**Validation of bootstrap itself:** coverage simulation under known DGPs in RESEARCH harnesses.  
**Interpretation:** bootstrap spread ≠ “probability of profit.”  
**Cost:** high but parallel.

---

## Robber Baron use case (PLANNED)

**Intent:** First-class block/stationary/wild bootstrap configs attached to research metrics; naive i.i.d. bootstrap on returns disallowed by default policy for time-series claims.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`resampling.md`](04-statistics/resampling)  
- [`hypothesis-testing.md`](04-statistics/hypothesis-testing)  
- [`../05-time-series/garch.md`](../05-time-series/garch.md)  

---

*Resample with the dependence you claim. Or your intervals are cosplay.*
