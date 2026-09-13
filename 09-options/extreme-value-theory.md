# Extreme Value Theory

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Extreme value theory (EVT)** studies the statistics of extremes—block maxima or threshold exceedances. It provides asymptotic models (GEV, GPD) for tails when the bulk distribution is uncertain. EVT is a **tail laboratory**, not a guarantee that next year’s crash matches the fit.

---

## Practical View

### Two classical approaches

| Approach | Idea |
|----------|------|
| Block maxima | Fit GEV to maxima over blocks |
| Peaks-over-threshold (POT) | Fit GPD to excesses over \(u\) |

```mermaid
flowchart TB
  Data[Return history] --> Thr[Choose threshold u]
  Thr --> Exc[Exceedances]
  Exc --> GPD[Fit GPD]
  GPD --> Quant[Tail quantiles / ES]
```

### Lab cautions

- Threshold choice is subjective; stability plots required.  
- Dependence (clustering of extremes) needs declustering.  
- Stationarity is dubious across regimes.  
- Mixing \(\mathbb{P}\)-EVT with \(\mathbb{Q}\)-wings without a bridge model confuses measures.

> **IMPORTANT**
> EVT-based VaR/ES estimates are **hypotheses**. Robber Baron must version data window, threshold, and uncertainty (**PLANNED**).

---

## Mathematical View

### GPD excess distribution

For threshold \(u\), under regularity,

\[
\mathbb{P}(X-u \le y \mid X>u) \approx G_{\xi,\beta}(y)
= 1-\left(1+\xi\frac{y}{\beta}\right)^{-1/\xi},
\]

for \(\xi\neq 0\), \(y\) in the appropriate range. Tail index \(\xi\) governs tail heaviness.

### Link to risk

VaR/ES estimators follow from the fitted tail model; standard errors and bias can dominate point estimates.

> **RESEARCH NOTE**
> Prefer reporting ranges / posterior uncertainty over a single EVT point estimate in research results.

---

## Related

- [fat-tails.md](09-options/fat-tails)  
- [../12-risk/var.md](../12-risk/var.md)  
- [../12-risk/expected-shortfall.md](../12-risk/expected-shortfall.md)  
- [../12-risk/tail-risk.md](../12-risk/tail-risk.md)  
