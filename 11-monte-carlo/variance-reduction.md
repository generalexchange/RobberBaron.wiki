# Variance Reduction

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Lower estimator variance is computational hygiene. It is not evidence of an edge.

---

## Simple View

Monte Carlo averages noisy samples. **Variance reduction** is the family of tricks that make each sample carry more information about the mean you care about—antithetics, controls, stratification, importance sampling, conditional Monte Carlo, and quasi-Monte Carlo cousins.

Think of it as better laboratory optics: you see the model’s expectation more clearly. You do not thereby see the market more clearly.

> **IMPORTANT**
> Always ask: variance of **what** functional, under **which** measure? Reducing variance of mean P&amp;L does not automatically tighten ES.

---

## Practical View

### Toolkit map

| Method | Idea | Doc |
|--------|------|-----|
| Antithetic | Pair \(Z\) with \(-Z\) | [antithetic-variates.md](11-monte-carlo/antithetic-variates) |
| Control variate | Subtract known-mean cousin | [control-variates.md](11-monte-carlo/control-variates) |
| Stratification | Force coverage of strata | [stratified-sampling.md](11-monte-carlo/stratified-sampling) |
| Importance sampling | Tilt to rare regions | [importance-sampling.md](11-monte-carlo/importance-sampling) |
| LHS / QMC | Space-filling designs | [latin-hypercube.md](11-monte-carlo/latin-hypercube), [quasi-monte-carlo.md](11-monte-carlo/quasi-monte-carlo) |

### Lab policy (PLANNED)

1. Start crude; measure SE.  
2. Add cheapest methods first (antithetic, simple control).  
3. Escalate to IS/QMC when tails or high dimension dominate.  
4. Re-estimate SE after each addition; keep if ESS / diagnostics healthy.  
5. Document the stack—variance reduction is part of provenance.

```mermaid
flowchart LR
  Crude[Crude MC] --> SE0[SE_0]
  SE0 --> VR[Variance reduction stack]
  VR --> SE1[SE_1 < SE_0?]
  SE1 --> Keep[Keep if validated]
```

> **RESEARCH NOTE**
> Methods compose imperfectly. Antithetic + IS needs careful design. QMC + randomized QMC for error bars. Don’t stack blindly.

> **WARNING**
> Shrinking SE while biasing the estimator (wrong control mean, broken likelihood ratio) is worse than crude MC.

---

## Mathematical View

Crude estimator \(\hat\mu_K=\frac1K\sum g(X_k)\) has variance \(\sigma_g^2/K\). A variance-reduced unbiased estimator \(\tilde\mu\) aims for \(\mathrm{Var}(\tilde\mu)<\sigma_g^2/K'\) at comparable cost \(K'\).

Efficiency considers **work-normalized variance**: \(\mathrm{Var}\times\mathrm{Cost}\). A fancy method that triples cost must more than triple precision to win.

For risk metrics that are nonlinear functionals of the distribution (VaR, ES), “variance reduction” may target an auxiliary expectation representation (e.g. IS for tail probabilities)—not the sample variance of raw P&amp;L alone.

---

## Failure Modes

| Failure | Lesson |
|---------|--------|
| Stacking without diagnostics | Hidden bias |
| Optimizing VR on the reporting seed | Overfit noise |
| Ignoring cost | False efficiency |
| One SE for all metrics | VaR ≠ mean |
| VR as narrative of skill | Category error |

---

## How Robber Baron Might Use This (PLANNED)

- Provide a configurable VR stack in the Monte Carlo engine with mandatory diagnostics.  
- Default: antithetic + optional controls for smooth European-style Π.  
- Specialized: IS for rare breaches; stratification for terminal settlements; QMC for smooth high-dimensional integrands.  
- Never equate reduced SE with validated alpha.

Verification of VR efficiency ≠ profitability.

---

## Related

- [antithetic-variates.md](11-monte-carlo/antithetic-variates)  
- [control-variates.md](11-monte-carlo/control-variates)  
- [stratified-sampling.md](11-monte-carlo/stratified-sampling)  
- [importance-sampling.md](11-monte-carlo/importance-sampling)  
- [quasi-monte-carlo.md](11-monte-carlo/quasi-monte-carlo)  
- [convergence.md](11-monte-carlo/convergence)  
- [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
