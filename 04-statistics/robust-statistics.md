# Robust Statistics

> **Status:** RESEARCH / PLANNED robust estimators for QC and fragile market samples. Not implemented as a library here yet.
>
> Brand: **Robber Baron**. Companions: [`descriptive-statistics.md`](04-statistics/descriptive-statistics), [`regression.md`](04-statistics/regression), [`covariance.md`](04-statistics/covariance), [`../03-market-data/tick-data.md`](../03-market-data/tick-data.md).

---

## Simple View

Classical estimators assume polite data. Markets hand you fat tails, fat-finger prints, halt artifacts, and “once-in-a-decade” events twice a decade.

**Robust statistics** asks: what happens to my estimator when a fraction of the data is arbitrarily hostile? The **breakdown point** is how large that fraction can be before the estimator can be dragged to nonsense.

> **IMPORTANT**
> Robustness is not a license to delete inconvenient crashes. Sometimes the crash *is* the signal. Robust methods should sit beside classical ones; discrepancies are diagnostic.

---

## Practical View

### Where robustness pays rent

| Task | Classical pain | Robust move |
|------|----------------|-------------|
| Location | Mean hijacked by one print | Median, Huber \(M\)-est |
| Scale | Std explodes | MAD, \(Q_n\), IQR |
| Regression | Leverage points | Huber / Tukey bisquare; MM-estimators |
| Covariance | One day warps \(\hat\Sigma\) | Tyler, MCD (costly), pairwise robust |
| Labels/features | Contaminated ticks | Winsorize with audited rules |

### Practical policy (PLANNED)

1. Always dual-report classical vs robust summaries in QC  
2. Winsorization thresholds must be versioned and justified  
3. Never silently drop points without an audit log  
4. For research claims, show sensitivity to contamination policy  

---

## Mathematical View

### Influence function (Hampel)

The influence function \(\mathrm{IF}(x; T, P)\) describes the directional derivative of functional \(T\) when contaminating \(P\) with a point mass at \(x\). Bounded IF ⇒ local robustness.

### Breakdown point

Finite-sample breakdown: smallest fraction of arbitrary contamination that can make the estimator arbitrarily bad. Sample mean: \(1/n\). Sample median: roughly 50%. High-breakdown regression estimators exist but are computationally heavy.

### \(M\)-estimators

Solve

\[
\sum_{i=1}^n \psi\!\left(\frac{x_i-\mu}{\sigma}\right)=0
\]

with \(\psi\) bounded (Huber, Tukey). Reduces to MLE for suitable \(\psi\) under idealized models.

### Robust regression

Replace \(\sum r_i^2\) with \(\sum \rho(r_i/\hat\sigma)\). Iteratively reweighted least squares is a common algorithm. High leverage needs attention beyond residual downweighting.

---

## Strengths / weaknesses

**Strengths:** Resists garbage ticks; clarifies which conclusions depend on extremes.  
**Weaknesses:** Efficiency loss under clean Gaussian data; can hide genuine tail economics; tuning constants are choices.

---

## Financial applications

- Feed QC and bar construction sanity  
- Stable feature scaling for ML  
- Risk dashboards less hysteretic to one print  
- Sensitivity analysis for backtests  

---

## Failure modes

1. Winsorizing away the 2008-type days then claiming calm risk.  
2. Using robust \(\Sigma\) in calm periods only.  
3. Treating robust \(\beta\) as causal.  

---

## Computational cost

Medians cheap; high-breakdown multivariate estimators can be expensive (\(O(p)\) hard). Budget accordingly.

---

## Robber Baron use case (PLANNED)

**Intent:** Dual classical/robust descriptive layer on all Floppydisk-derived research extracts; contamination policy objects versioned.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`descriptive-statistics.md`](04-statistics/descriptive-statistics)  
- [`bootstrap.md`](04-statistics/bootstrap)  
- [`../07-financial-machine-learning/overfitting.md`](../07-financial-machine-learning/overfitting.md)  

---

*Resist contamination. Do not erase history.*
