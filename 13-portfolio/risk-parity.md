# Risk Parity

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Risk parity** allocates so assets (or factors) contribute equally (or to budget) to portfolio risk—typically using volatility or marginal risk contributions. It avoids return forecasting in the simplest forms—but still depends on risk model quality.

---

## Practical View

Equal risk contribution (ERC): choose \(w\) so

\[
w_i \frac{\partial \sigma(w)}{\partial w_i}
\]

are equalized. Leverage often used in industry narratives—Robber Baron must treat leverage as explicit risk, not magic.

```mermaid
flowchart LR
  Vol[Risk model] --> ERC[Risk budgets]
  ERC --> w[Weights]
```

> **WARNING**
> Risk parity on trailing vol can concentrate into calm assets that crash together.

---

## Mathematical View

Euler allocation for homogeneous risk measures decomposes \(\rho\) into contributions. ES-based risk parity is possible but heavier than vol-based ERC.

---

## Related

- [mean-variance.md](mean-variance)  
- [../12-risk/portfolio-risk.md](12-risk/portfolio-risk)  
- [../29-advanced-institutional/equal-risk-contribution-deep-dive.md](29-advanced-institutional/equal-risk-contribution-deep-dive) — MRC, RC_i, ERC objective, vol targeting  
- [../29-advanced-institutional/economic-regime-portfolio-construction.md](29-advanced-institutional/economic-regime-portfolio-construction) — growth/inflation surprise regimes  
