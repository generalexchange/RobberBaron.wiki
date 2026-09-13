# Calibration

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Calibration** fits model parameters so model prices (or IVs) match market instruments as well as possible. A calibrated model is a **compressed description of today’s vanillas** (plus your objective and weights)—not a validated forecast of tomorrow’s moves.

---

## Practical View

### Workflow (lab)

1. Choose model class (Heston, SABR, local vol, …).  
2. Choose instruments & weights (ATM, wings, tenors).  
3. Optimize \(\theta\) to minimize price or IV error (+ regularizers).  
4. Record residuals, stability across days, and parameter uncertainty.  
5. Out-of-sample: does the model fit **new** instruments (exotics) or **future** surfaces?

```mermaid
flowchart LR
  Mkt[Market vanillas] --> Obj[Objective]
  Model[Model θ] --> Obj
  Obj --> Opt[Optimizer]
  Opt --> θ[θ*]
  θ --> Res[Residuals + QC]
```

> **WARNING**
> Daily recalibration that “always fits” can hide parameter instability. Stable prices with unstable \(\theta\) are a model-risk smell.

### Robber Baron (PLANNED)

Calibration artifacts become versioned inputs to marking and scenario engines. They do **not** auto-generate strategies.

---

## Mathematical View

\[
\theta^\star \in \arg\min_{\theta\in\Theta}
\sum_{i=1}^{n} \omega_i \big(P_i^{\mathrm{model}}(\theta)-P_i^{\mathrm{mkt}}\big)^2
+ \lambda\,\mathcal{R}(\theta).
\]

Issues: non-convexity, multiple local minima, ill-conditioned wings, and the gap between \(\mathbb{Q}\)-fit and \(\mathbb{P}\)-forecast skill.

---

## Related

- [volatility-surface.md](09-options/volatility-surface)  
- [volatility.md](09-options/volatility)  
- [../12-risk/model-risk.md](../12-risk/model-risk.md)  
