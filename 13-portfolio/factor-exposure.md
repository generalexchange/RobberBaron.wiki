# Factor Exposure

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Factor exposure** management measures and constrains how much the book loads on systematic drivers. Useful for diversification diagnostics; dangerous if factors are treated as complete risk.

---

## Practical View

1. Estimate loadings (see [../12-risk/beta.md](../12-risk/beta.md)).  
2. Set caps / targets per factor.  
3. Stress factor realizations in MC.  
4. Recompute exposures after options moves (nonlinear).  

```mermaid
flowchart TB
  Book[Book] --> Load[Loadings β]
  Load --> Caps[Exposure caps]
  Caps --> Constrained[Constrained construction]
```

> **IMPORTANT**
> A factor-neutral options book can still die from jump and vol risk.

---

## Mathematical View

\[
r_p \approx \alpha + \beta^\top f + \varepsilon,\qquad
\text{constrain } \|\beta\|_\infty \le c.
\]

---

## Related

- [factor-models.md](13-portfolio/factor-models)  
- [../12-risk/factor-risk.md](../12-risk/factor-risk.md)  
- [hedging.md](13-portfolio/hedging)  
