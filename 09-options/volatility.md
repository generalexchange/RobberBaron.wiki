# Volatility

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Scope:** Historical, realized, implied, forward, and model families (Heston, SABR, GARCH, EWMA, local, stochastic).

---

## Simple View

**Volatility** is a measure of how much something moves. In options, several *different* objects share the word:

| Object | One-line meaning |
|--------|------------------|
| Historical / sample vol | Past return variability |
| Realized vol | Measured quadratic variation over a window |
| Implied vol | Vol inverted from option price |
| Forward vol | Vol spanning a future interval (model/market implied) |
| Local vol | \(\sigma_{\mathrm{loc}}(S,t)\) fitting the surface under diffusion |
| Stochastic vol | \(\sigma_t\) itself is random (Heston, SABR, etc.) |

Robber Baron must **name which object** appears in a feature, forecast, or risk shock.

---

## Practical View

### Historical / realized

- Close-to-close sample stdev of log returns (simple, biased by microstructure at HF).  
- Realized variance from intraday returns: \(\sum r_i^2\).  
- Parkinson / Garman–Klass range estimators (assumptions!).  

### EWMA

RiskMetrics-style update:

\[
\sigma_{t+1}^2 = \lambda \sigma_t^2 + (1-\lambda) r_t^2.
\]

Fast, fragile to \(\lambda\), no mean reversion unless extended.

### GARCH(1,1)

\[
\sigma_{t+1}^2 = \omega + \alpha r_t^2 + \beta \sigma_t^2.
\]

Workhorse for real-world vol forecasting research—not automatically a pricing engine.

### Local vs stochastic

| Family | Strength | Weakness |
|--------|----------|----------|
| Local vol | Fits European surface exactly (in theory) | Poor smile dynamics |
| Stochastic vol | Better dynamics / forward smile | Calibration harder |
| Jump + SV | Tail events | Identification / compute |

```mermaid
flowchart TB
  Mkt[Market prices] --> IV[IV surface]
  IV --> Loc[Local vol]
  IV --> SV[Stochastic vol calib]
  Hist[Return history] --> GARCH[GARCH/EWMA]
  Hist --> RV[Realized vol]
  GARCH --> P[Real-world forecast P]
  SV --> Q[Pricing / risk-neutral Q]
```

> **IMPORTANT**
> Fitting Heston to the surface does not mean Heston is the data-generating process. It means “parameters that match these vanillas under this objective.”

---

## Mathematical View

### Black–Scholes constant \(\sigma\)

\[
dS_t = (r-q)S_t\,dt + \sigma S_t\,dW_t^{\mathbb{Q}}.
\]

### Heston (sketch)

\[
\begin{aligned}
dS_t &= (r-q)S_t\,dt + \sqrt{v_t}\,S_t\,dW_t^{(1)},\\
dv_t &= \kappa(\theta-v_t)\,dt + \xi\sqrt{v_t}\,dW_t^{(2)},\\
d\langle W^{(1)},W^{(2)}\rangle_t &= \rho\,dt.
\end{aligned}
\]

### SABR (forward \(F\), sketch)

\[
\begin{aligned}
dF_t &= \sigma_t F_t^\beta dW_t^{(1)},\\
d\sigma_t &= \nu\sigma_t dW_t^{(2)},
\end{aligned}
\]

with correlation \(\rho\). Popular for smile parameterization in rates/FX; used carefully in equities.

### Dupire local volatility

Under diffusion assumptions, \(\sigma_{\mathrm{loc}}(K,T)\) is identified from the continuum of European calls (see [volatility-surface.md](09-options/volatility-surface)).

### Forward variance

Variance swap / log-contract ideas link fair variance to an integral of OTM options (model-free under ideal continuum). Practical replication needs a strip of strikes and assumptions.

> **RESEARCH NOTE**
> Robber Baron’s ML layer may forecast **real-world** vol distributions; the options layer may consume **IV surfaces**. Bridging them requires an explicit premium / mapping model—or honest separation in evaluation.

---

## Related

- [implied-volatility.md](09-options/implied-volatility)  
- [calibration.md](09-options/calibration)  
- [jump-risk.md](09-options/jump-risk)  
- [../11-monte-carlo/geometric-brownian-motion.md](../11-monte-carlo/geometric-brownian-motion.md)  
