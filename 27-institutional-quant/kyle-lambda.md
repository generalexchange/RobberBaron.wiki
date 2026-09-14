# Kyle Lambda (Market Impact & Informed Trading)

> **Attribution:** Academic models (Kyle 1985)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`../03-market-data/market-microstructure.md`](03-market-data/market-microstructure), [`glosten-milgrom.md`](glosten-milgrom), [`almgren-chriss.md`](almgren-chriss)

---

## Executive Summary

**Kyle (1985)** models a **single-period** market with **insider information**, **noise traders**, and a **competitive market maker** who sets **linear price impact**. The equilibrium **Kyle's lambda** \(\lambda\) measures **price change per unit of order flow** — a foundational concept linking **microstructure**, **adverse selection**, and **execution cost**.

> **CONCEPTUAL**  
> Kyle lambda in production is **estimated**, not taken from closed-form theory. Estimates are noisy and regime-dependent.

---

## Why It Matters

Institutional execution and alpha decay depend on **how prices move with flow**. Kyle provides:

1. **Structural intuition** for **permanent impact** vs **noise**.
2. **Lambda** as a measurable regression coefficient in trade sign studies.
3. Bridge to **Glosten–Milgrom** ([`glosten-milgrom.md`](glosten-milgrom)) and **Almgren–Chriss** ([`almgren-chriss.md`](almgren-chriss)).

---

## Historical Context

| Year | Work |
|------|------|
| 1985 | Kyle, *Econometrica* — continuous auction / single period |
| 1980s+ | Empirical lambda from Hasbrouck, others |
| Today | Used alongside square-root impact laws |

---

## Mathematical Foundation

### Setup (single auction)

- Insider knows terminal value \(v \sim N(\bar{v}, \sigma_v^2)\).
- Noise traders submit aggregate order \(u \sim N(0, \sigma_u^2)\), independent of \(v\).
- Market maker sets **linear** pricing rule:

$$
P(x) = \mu + \lambda x
$$

where \(x\) is total order flow (insider + noise).

### Insider's problem

Insider chooses demand \(x(v)\) to maximize expected profit, taking \(\lambda\) as given.

### Equilibrium (classic result)

$$
\lambda = \frac{\sigma_v}{2\sigma_u}
$$

| Term | Interpretation |
|------|----------------|
| \(\sigma_v\) | Information precision (higher → more adverse selection) |
| \(\sigma_u\) | Noise liquidity (higher → lower lambda) |
| \(\lambda\) | Marginal price impact of order flow |

Insider trades **proportionally** to private signal; market maker **partially** reveals information through price.

---

## Variable Definitions

| Symbol | Meaning |
|--------|---------|
| \(v\) | Asset terminal / fundamental value |
| \(u\) | Noise order flow |
| \(x\) | Total order flow |
| \(\lambda\) | Kyle's lambda (price impact) |
| \(\mu\) | Intercept (prior mean price) |
| \(\sigma_v, \sigma_u\) | Information and noise scales |

---

## Assumptions

1. **Single period** (no dynamic multi-period insider).
2. **Linear pricing** rule equilibrium.
3. **Normal distributions** for \(v, u\).
4. **Competitive market makers** break even in expectation.
5. **No transaction costs** beyond information adjustment.

> **WARNING**  
> Real markets violate each assumption. Empirical \(\lambda\) is a **reduced-form** summary.

---

## Intuition

```mermaid
flowchart TB
  INFO[Informed flow] --> MM[Market maker]
  NOISE[Noise flow] --> MM
  MM --> PRICE[Price P = mu + lambda x]
  LAMBDA[lambda rises with sigma_v / sigma_u]
  INFO --> LAMBDA
  NOISE --> LAMBDA
```

**High lambda:** thin noise, sharp information → expensive to trade size.  
**Low lambda:** deep noise liquidity → cheaper absorption.

---

## Empirical Kyle Lambda (Used by Institutions)

Reduced-form regression (illustrative form):

$$
\Delta p_t = \lambda \cdot \mathrm{sign}(q_t) \cdot q_t + \varepsilon_t
$$

or Hasbrouck-style vector models on trade signs and sizes.

| Issue | Detail |
|-------|--------|
| Endogeneity | Simultaneity of trades and prices |
| Aggregation | Tick vs bar level changes \(\lambda\) |
| Permanent vs temporary | Kyle focuses permanent component |

---

## Numerical Implementation

> **PLANNED**

1. Infer trade signs (Lee–Ready or exchange flags).
2. Regress price changes on signed volume.
3. Rolling \(\lambda_t\) for liquidity monitoring.
4. Feed to execution simulator ([`almgren-chriss.md`](almgren-chriss)).

---

## Calibration

- Window length vs bias/variance
- Outlier filters (block trades)
- Venue-specific estimates

---

## Data Requirements

- Tick trades and quotes (PIT)
- Trade classification rules
- Corporate action adjusted prices

Floppydisk (**EXTERNAL**).

---

## Example (ILLUSTRATIVE / SYNTHETIC)

If \(\sigma_v = 2\), \(\sigma_u = 10\) (synthetic units):

$$
\lambda = \frac{2}{2 \times 10} = 0.1
$$

1,000 share net buy → expected price move +100 (units depend on price scaling in implementation).

**Not** a live impact estimate.

---

## Applications

- Liquidity scoring
- Optimal execution cost priors
- Alpha capacity estimation (**RESEARCH**)
- Monitoring informed flow risk

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Microstructure features | Rolling lambda, Amihud, spread |
| Execution sim | Impact from estimated \(\lambda\) |
| Risk | Liquidity stress scenarios |

Link [`../14-backtesting/liquidity.md`](14-backtesting/liquidity).

---

## Floppydisk Inputs

- Tick data, NBBO
- Venue and session metadata

---

## Validation

- Stability across regimes
- Compare lambda to square-root impact exponents
- OOS prediction of slippage (honest TCA)

---

## Failure Modes

| Mode | Cause |
|------|-------|
| Underestimated lambda | Misspecified sign inference |
| Spurious lambda | Bid-ask bounce at tick level |
| Non-stationarity | Regime shifts |
| Linear misspec | Large trades nonlinear |

---

## Model Risk

- **Single-period theory** ≠ continuous LOB dynamics.
- **Lambda** conflates information and inventory effects.
- **Crypto / memecoins** — microstructure differs radically ([`memecoin-extreme-behavior.md`](memecoin-extreme-behavior)).

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Lambda estimation | **PLANNED** |

---

## Related Models

| Model | Link |
|-------|------|
| Glosten–Milgrom | [`glosten-milgrom.md`](glosten-milgrom) |
| Almgren–Chriss | [`almgren-chriss.md`](almgren-chriss) |
| Market microstructure | [`../03-market-data/market-microstructure.md`](03-market-data/market-microstructure) |

---

## References

- Kyle, A. S. (1985). Continuous auctions and insider trading. *Econometrica*.
- Hasbrouck, J. (1991). Measuring the information content of stock trades.
- Robber Baron: [`attribution-policy.md`](attribution-policy)
