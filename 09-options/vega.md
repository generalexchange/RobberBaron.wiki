# Vega

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Vega** measures sensitivity of value to **volatility** (usually implied vol in BS). Long vanillas are long vega: if IV rises, marks typically rise (other things equal). Spreads can be long, short, or vega-flat depending on strikes/expiries.

---

## Practical View

| Topic | Notes |
|-------|-------|
| Units | Often “per 1 vol point” (0.01) |
| Bucketed vega | Sensitivity by expiry / wing |
| Sticky rules | How surface moves with spot changes effective vega P&amp;L |
| Calibration | Model vegas ≠ BS vegas |

```mermaid
flowchart LR
  Shock[IV shock +1pt] --> Reprice[Reprice book]
  Reprice --> VegaPnL[Vega P&L approx]
```

> **WARNING**
> Parallel IV shifts are not realistic surface dynamics. Use skew/term structure scenarios in serious risk work.

### Robber Baron (PLANNED)

- Store vega ladders by tenor.  
- MC: shock vol-of-vol / jump intensity as first-class scenarios.  
- Never claim a vega-neutral book is safe.

---

## Mathematical View

\[
\mathcal{V} = \frac{\partial V}{\partial \sigma}.
\]

BS call/put:

\[
\mathcal{V} = S e^{-q\tau} n(d_1)\sqrt{\tau}.
\]

Vega vanishes as \(\tau\to 0\) and for extreme moneyness. For stochastic vol models, report sensitivities to each vol parameter (\(\kappa,\theta,\xi,\rho\), …) separately.

---

## Related

- [implied-volatility.md](09-options/implied-volatility) · [volga in higher-order-greeks.md](09-options/higher-order-greeks) · [volatility.md](09-options/volatility)  
