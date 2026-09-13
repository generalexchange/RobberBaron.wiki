# Covariance

> **Status:** RESEARCH / PLANNED second-moment objects for risk and portfolio research. No production covariance engine in-repo.
>
> Brand: **Robber Baron**. Companions: [`correlation.md`](04-statistics/correlation), [`descriptive-statistics.md`](04-statistics/descriptive-statistics), [`../05-time-series/garch.md`](../05-time-series/garch.md), [`../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md`](../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md).

---

## Simple View

Covariance measures **joint second-moment structure**. In portfolio folklore, risk is \(\mathbf{w}^\top \Sigma \mathbf{w}\). That slogan hides a research program: which returns, which horizon, which estimator, which regime, which cleaning?

> **IMPORTANT**
> Sample covariance in large universes is often garbage without structure (factors, shrinkage, sparsity). Markowitz math does not forgive noisy \(\hat\Sigma\).

---

## Practical View

### Estimator menu (conceptual)

| Estimator | Intent |
|-----------|--------|
| Sample \(\hat\Sigma\) | Baseline; unstable if \(p \approx n\) |
| Ledoit–Wolf style shrinkage | Pull toward structured target |
| Factor covariance | Economic / statistical factors + idiosyncratic |
| EWMA / DCC-GARCH family | Time-varying second moments |
| Robust scatter (MCD, Tyler) | Resist outliers |

### Practical protocol

1. Define return clock and missing-data policy  
2. Choose estimator class *before* optimizing portfolios  
3. Evaluate via realized risk of weights, not in-sample \(\mathbf{w}^\top\hat\Sigma\mathbf{w}\) alone  
4. Stress eigenvalues / condition number  

---

## Mathematical View

### Definition

\[
\mathrm{Cov}(X,Y)=\mathbb{E}[(X-\mathbb{E}X)(Y-\mathbb{E}Y)].
\]

For vector \(\mathbf{r}\), \(\Sigma=\mathbb{E}[(\mathbf{r}-\mu)(\mathbf{r}-\mu)^\top]\), symmetric PSD.

### Sample estimator

\[
\hat\Sigma = \frac{1}{n-1}\sum_{t=1}^n (\mathbf{r}_t-\bar{\mathbf{r}})(\mathbf{r}_t-\bar{\mathbf{r}})^\top.
\]

When \(p>n\), \(\hat\Sigma\) is singular.

### Spectral truth

Eigenvalues of \(\hat\Sigma\) are biased outward at the edges (Marchenko–Pastur intuition in random matrix theory). Cleaning eigenvalues is a RESEARCH lever—not magic alpha.

### Conditional covariance

\[
\Sigma_t=\mathrm{Cov}(\mathbf{r}_t\mid\mathcal{F}_{t-1})
\]

is the object GARCH/DCC/stochastic volatility systems target. Unconditional \(\Sigma\) averages over storms and calms.

### Precision matrix

\(\Theta=\Sigma^{-1}\) encodes partial correlations in Gaussian graphical models—useful for dependence graphs, fragile to estimate.

---

## Financial applications

- Risk budgeting and portfolio construction research  
- Monte Carlo joint shocks  
- Residual covariance after factor models  
- Pairs / basket residual variance  

---

## Failure modes

1. Optimizing \(\mathbf{w}^\top\hat\Sigma^{-1}\mu\) with raw \(\hat\Sigma\) (error maximization).  
2. Mixing overlapping returns into \(\hat\Sigma\) without HAC thinking.  
3. Assuming PSD after aggressive elementwise thresholding without repair.  
4. Using calm-period \(\Sigma\) for crash Monte Carlo.  

---

## Computational cost

Sample: \(O(n p^2)\). Inversion: \(O(p^3)\). Dynamic models: much heavier. Factor models reduce effective dimension.

---

## Robber Baron use case (PLANNED)

**Intent:** Covariance objects are versioned artifacts with estimator metadata; Monte Carlo and risk layers consume them explicitly; high-\(p\) raw sample \(\Sigma\) blocked by policy.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`correlation.md`](04-statistics/correlation)  
- [`robust-statistics.md`](04-statistics/robust-statistics)  
- [`../05-time-series/garch.md`](../05-time-series/garch.md)  

---

*Second moments run portfolios—and betray them when estimated naively.*
