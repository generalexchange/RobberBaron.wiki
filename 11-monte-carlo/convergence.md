# Convergence

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Watching an estimator settle is necessary hygiene. Convergence under a wrong model is still wrong.

---

## Simple View

Run more paths; the Monte Carlo average usually settles. Shrink the time step; the discretized SDE usually approaches its continuous limit. **Convergence** names both phenomena—and they are easy to confuse.

Robber Baron research must separate:

1. **Statistical (MC) convergence** in \(K\).  
2. **Discretization / weak / strong convergence** in \(\Delta t\).  
3. **Optimization / training convergence** (ML)—a different animal entirely.

> **IMPORTANT**
> A flat running-mean plot does not prove you have enough paths for **tail** metrics. Means converge faster than extreme quantiles.

---

## Practical View

### Diagnostics

| Check | What you plot / test |
|-------|----------------------|
| Running mean ± SE | Stability of \(\mathbb{E}[g]\) |
| Running VaR/ES | Tail stability (needs larger \(K\)) |
| Double \(K\) | SE should ~ \(1/\sqrt{K}\) for MC |
| Halve \(\Delta t\) | Bias diagnostics for path schemes |
| Seed replay | Bitwise or tolerance reproducibility |

```mermaid
flowchart LR
  K[Increase K] --> MC[MC error down]
  Dt[Decrease Δt] --> Bias[Discretization bias down]
  MC --> Report[Report both]
  Bias --> Report
```

> **RESEARCH NOTE**
> For QMC, error decay can beat \(1/\sqrt{K}\) for smooth integrands—but confidence intervals need randomization (RQMC) or other theory. Don’t paste IID SE formulas onto raw QMC.

> **WARNING**
> Stopping when the mean “looks stable” after peeking repeatedly is optional stopping bias. Prefer pre-declared \(K\) or sequential rules with honest coverage.

---

## Mathematical View

**MC CLT:** if \(\sigma_g^2=\mathrm{Var}(g(X))<\infty\),

\[
\sqrt{K}(\hat\mu_K-\mu)\Rightarrow\mathcal{N}(0,\sigma_g^2).
\]

Rate \(O(K^{-1/2})\) in RMSE for non-degenerate finite-variance cases.

**SDE schemes:** Euler–Maruyama typically strong order \(1/2\), weak order \(1\) under regularity. Discontinuous \(g\) degrade weak rates.

**Bias–variance split:**

\[
\mathbb{E}[(\hat\mu_{K,\Delta t}-\mu_{\mathrm{true}})^2]
\approx
\mathrm{Bias}(\Delta t)^2+\mathrm{Var}/K.
\]

Balance compute across refining \(\Delta t\) and increasing \(K\).

Infinite-variance payoffs (some stable-noise models) break classical CLTs—use different diagnostics.

---

## Failure Modes

| Failure | Symptom |
|---------|---------|
| Converged mean, wild ES | Insufficient tail \(K\) |
| Ignoring bias | Wrong level, tiny SE |
| Optional stopping | Overconfident CI |
| QMC with IID SE | Misstated uncertainty |
| ML loss flat ≠ forecast calibrated | Wrong convergence notion |

---

## How Robber Baron Might Use This (PLANNED)

- Require convergence diagnostics in Monte Carlo ResearchResults: \(K\), \(\Delta t\), SE/CI, optional \(\Delta t\)-refinement notes.  
- Separate gates for mean functionals vs tail functionals.  
- Document RQMC vs MC error conventions.  
- Treat “converged” as **numerical**, never as **economically validated**.

Numerical convergence ≠ profitability.

---

## Related

- [confidence-intervals.md](11-monte-carlo/confidence-intervals)  
- [variance-reduction.md](11-monte-carlo/variance-reduction)  
- [path-generation.md](11-monte-carlo/path-generation)  
- [quasi-monte-carlo.md](11-monte-carlo/quasi-monte-carlo)  
- [monte-carlo-performance.md](11-monte-carlo/monte-carlo-performance)  
- [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
