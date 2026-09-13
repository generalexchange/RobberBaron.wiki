# Greeks

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Greeks** are sensitivities of an option (or book) value to inputs: spot, vol, time, rates, etc. They are **local linear/quadratic diagnostics** under a pricing model—not guarantees of P&amp;L.

| Greek | Intuition |
|-------|-----------|
| Delta | Sensitivity to underlying |
| Gamma | How delta changes with underlying |
| Theta | Sensitivity to passage of time |
| Vega | Sensitivity to volatility |
| Rho | Sensitivity to interest rates |

Higher-order Greeks (vanna, volga, …) matter when shocks are large or when hedging is incomplete—see [higher-order-greeks.md](09-options/higher-order-greeks).

---

## Practical View

### What Greeks are good for

- Hedging recipes under stated assumptions.  
- Explaining P&amp;L *approximately*: \(\Delta P \approx \Delta\,dS + \tfrac{1}{2}\Gamma (dS)^2 + \mathcal{V}\,d\sigma + \Theta\,dt + \cdots\).  
- Risk limits and scenario grids.

### What Greeks are bad for

- Predicting discrete gap P&amp;L.  
- Replacing Monte Carlo for nonlinear multi-leg payoffs under fat-tailed forecasts.  
- Cross-model comparison without matching conventions (per-day theta, per-1% vega, etc.).

```mermaid
flowchart TB
  Model[Pricing model + params] --> V[Value V]
  V --> G[Greeks by AD / bump / closed form]
  G --> H[Hedge notions]
  G --> R[Risk reports]
  F[Forecast shocks] --> MC[Monte Carlo]
  MC --> R
```

> **WARNING**
> Aggregating Greeks across underliers without a coherent risk-factor model invents a false sense of book delta.

### Robber Baron stance (PLANNED)

Greeks = **diagnostic layer**. Primary strategy evaluation under uncertainty = **Monte Carlo on forecast measures** + risk functionals. Greeks may initialize hedges or explain scenarios, not replace distributional evaluation.

---

## Mathematical View

Let \(V(t,S;\sigma,r,q,\ldots)\). First-order Greeks:

\[
\Delta=\frac{\partial V}{\partial S},\quad
\mathcal{V}=\frac{\partial V}{\partial \sigma},\quad
\Theta=\frac{\partial V}{\partial t},\quad
\rho=\frac{\partial V}{\partial r}.
\]

Second-order:

\[
\Gamma=\frac{\partial^2 V}{\partial S^2}.
\]

Ito/Taylor P&amp;L expansion (schematic for a diffusion world):

\[
dV \approx \Theta\,dt + \Delta\,dS + \tfrac{1}{2}\Gamma (dS)^2 + \mathcal{V}\,d\sigma + \cdots
\]

Under BS dynamics and continuous delta-hedging, the \((dS)^2\) term interacts with gamma and realized variance to drive hedging P&amp;L—classic folklore that still depends on assumptions.

> **RESEARCH NOTE**
> Finite-difference Greeks need bump sizes documented. Automatic differentiation needs model code that does not yet exist here.

---

## Related

- [delta.md](09-options/delta) · [gamma.md](09-options/gamma) · [theta.md](09-options/theta) · [vega.md](09-options/vega) · [rho.md](09-options/rho)  
- [higher-order-greeks.md](09-options/higher-order-greeks)  
- [black-scholes.md](09-options/black-scholes)  
