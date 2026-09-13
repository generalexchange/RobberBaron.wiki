# Risk-Neutral vs Real-World

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

Two probability worlds appear in quantitative finance:

| Measure | Typical job |
|---------|-------------|
| **Risk-neutral** \(\mathbb{Q}\) | Price by no-arbitrage / hedging arguments |
| **Real-world** \(\mathbb{P}\) (physical) | Describe what might actually happen; forecast |

Robber Baron’s ML forecasts target **\(\mathbb{P}\)-like** predictive objects. Option **pricing** tools often live under **\(\mathbb{Q}\)**. Confusing them is a first-class research error.

---

## Practical View

```mermaid
flowchart TB
  subgraph Qworld [Risk-neutral Q]
    Price[Mark / IV / Greeks]
  end
  subgraph Pworld [Real-world / forecast]
    ML[ML forecast distribution]
    MC[Strategy MC P&L]
  end
  Price -.->|do not silently mix| MC
  ML --> MC
```

### Lab rules

1. Every simulation declares its measure and numeraire.  
2. “Edge” is not \(\text{model price} - \text{market price}\) unless that is the explicit research claim with costs and capacity.  
3. Changing drift from \(r-q\) to \(\mu\) changes \(\mathbb{P}\)-expectations; it does **not** by itself change European prices in complete BS markets—but it changes strategy P&amp;L distributions.

> **IMPORTANT**
> ADR-008: ML produces forecasts, not trade oracles. Forecasts live closer to \(\mathbb{P}\). Pricing engines live closer to \(\mathbb{Q}\).

---

## Mathematical View

Under equivalent martingale measure \(\mathbb{Q}\sim\mathbb{P}\), discounted (rebased) asset prices are martingales. Girsanov changes drift:

\[
dW^{\mathbb{Q}} = dW^{\mathbb{P}} + \lambda\,dt
\]

for a market price of risk \(\lambda\) (in diffusion settings). Incomplete markets: many \(\mathbb{Q}\) exist; calibration picks one by convention, not by nature.

Predictive distributions from ML:

\[
\hat{F}_{t\to t+h} \approx \mathcal{L}\big(X_{t+h}\mid\mathcal{I}_t\big)
\]

are **not** automatically \(\mathbb{Q}\)-objects.

> **RESEARCH NOTE**
> A coherent Robber Baron research result states: forecast object, pricing/marking conventions, and evaluation measure—separately.

---

## Related

- [black-scholes.md](09-options/black-scholes)  
- [calibration.md](09-options/calibration)  
- [../10-strategies/ml-to-strategy-selection.md](../10-strategies/ml-to-strategy-selection.md)  
- [../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md](../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md)  
