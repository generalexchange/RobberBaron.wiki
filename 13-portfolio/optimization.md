# Optimization

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Optimization** searches for weights or discrete allocations that extremize an objective under constraints. It is a powerful way to **overfit**. In Robber Baron, optimization is a research tool wrapped in validation—not an alpha factory.

---

## Practical View

| Practice | Why |
|----------|-----|
| Regularize | Shrink extreme weights |
| Hold out | Walk-forward the objective |
| Multi-objective | Don’t collapse to one vanity metric |
| Stable optima | Prefer plateaus over knife-edges |
| Cost in objective | Otherwise ignores frictions |

```mermaid
flowchart LR
  Obj[Φ] --> Opt[Optimizer]
  Constr[Constraints] --> Opt
  Opt --> w[Weights]
  w --> Val[Validation]
```

> **WARNING**
> “Optimal” without validation is a synonym for “fit the sample.”

---

## Mathematical View

Convex problems (mean-variance with PSD \(\Sigma\)) are tractable; ES optimization can be LP/QP represented; nonlinear options payoffs → optimize on MC estimates (noisy), needing stochastic optimization care.

---

## Related

- [mean-variance.md](13-portfolio/mean-variance)  
- [risk-parity.md](13-portfolio/risk-parity)  
- [../10-strategies/objective-functions.md](../10-strategies/objective-functions.md)  
