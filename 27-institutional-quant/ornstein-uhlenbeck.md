# Ornstein–Uhlenbeck Process

> **Attribution:** Academic models (Uhlenbeck & Ornstein 1930; Vasicek 1970s finance use)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`../05-time-series/stationarity.md`](05-time-series/stationarity), [`statistical-arbitrage.md`](statistical-arbitrage), [`fixed-income-models.md`](fixed-income-models)

---

## Executive Summary

The **Ornstein–Uhlenbeck (OU)** process is the canonical **mean-reverting** continuous-time model:

$$
dX_t = \kappa (\theta - X_t) \, dt + \sigma \, dW_t
$$

It underpins **pairs trading** half-life estimation, **Vasicek short rates**, and **spread modeling** in statistical arbitrage.

---

## Why It Matters

Many trading spreads look **stationary** but not i.i.d. OU provides:

1. **Half-life** — expected time to revert halfway to mean.
2. **Discrete AR(1) mapping** for estimation on daily bars.
3. **Simulation** paths for Monte Carlo on mean-reversion strategies.

---

## Historical Context

| Era | Use |
|-----|-----|
| 1930s | Physics — velocity of Brownian particle |
| 1970s+ | Finance — Vasicek rates, spread trading |
| 2000s+ | Stat-arb pairs, cointegration residuals |

---

## Mathematical Foundation

### SDE

$$
dX_t = \kappa (\theta - X_t) \, dt + \sigma \, dW_t
$$

### Solution (sketch)

$$
X_t = X_0 e^{-\kappa t} + \theta(1 - e^{-\kappa t}) + \sigma \int_0^t e^{-\kappa(t-s)} dW_s
$$

### Stationary distribution

If \(\kappa > 0\):

$$
X_\infty \sim \mathcal{N}\left(\theta, \frac{\sigma^2}{2\kappa}\right)
$$

### Half-life

Time for expected deviation from mean to halve:

$$
t_{1/2} = \frac{\ln 2}{\kappa}
$$

### Discrete-time AR(1)

Exact OU discretization at interval \(\Delta t\):

$$
X_{t+\Delta t} = \theta(1 - e^{-\kappa \Delta t}) + e^{-\kappa \Delta t} X_t + \varepsilon_t
$$

Maps to AR(1): \(X_{t+1} = a + b X_t + \varepsilon\) with \(b = e^{-\kappa \Delta t}\).

---

## Variable Definitions

| Symbol | Meaning |
|--------|---------|
| \(X_t\) | State (spread, log-price ratio, rate) |
| \(\kappa\) | Mean reversion speed |
| \(\theta\) | Long-run mean |
| \(\sigma\) | Volatility |
| \(t_{1/2}\) | Half-life |

---

## Assumptions

1. **Constant parameters** over estimation window.
2. **Gaussian increments** (continuous path).
3. **Mean reversion** exists (\(\kappa > 0\)).
4. Spread is **tradable** without prohibitive costs (often false).

---

## Intuition

```mermaid
flowchart LR
  DEV[Deviation from theta] --> PULL[Pull strength kappa]
  PULL --> REV[Reversion toward theta]
  SHOCK[Random shocks sigma dW] --> DEV
```

Fast \(\kappa\) → short half-life → high turnover pairs trades.  
Slow \(\kappa\) → capital tied up; costs dominate.

---

## Numerical Implementation

> **PLANNED**

1. Estimate AR(1) on spread series → infer \(\kappa = -\ln(b)/\Delta t\).
2. Estimate \(\theta\) as sample mean or MLE.
3. Simulate paths via exact transition distribution.
4. Entry/exit rules: enter at \(z\)-score of \(X_t\), exit at mean.

Link: [`statistical-arbitrage.md`](statistical-arbitrage), [`../11-monte-carlo/`](11-monte-carlo/).

---

## Calibration

| Method | Notes |
|--------|-------|
| OLS AR(1) | Biased in small samples |
| MLE | Preferred for OU |
| Johansen / EG | Cointegration first ([`statistical-arbitrage.md`](statistical-arbitrage)) |

Half-life stability: rolling windows + structural break tests.

---

## Data Requirements

- Price series for pair components (PIT)
- Corporate actions adjustments
- Transaction cost estimates

Floppydisk (**EXTERNAL**).

---

## Example (ILLUSTRATIVE / SYNTHETIC)

Spread \(X_t\) with \(\theta = 0\), \(\kappa = 0.05/\text{day}\), \(\sigma = 1\).

Half-life: \(t_{1/2} = \ln(2)/0.05 \approx 13.9\) days.

Simulate 1000 paths → distribution of time to cross 0 from \(X_0 = 2\).

**Synthetic** — not a live pair recommendation.

---

## Applications

- Pairs / basket stat-arb
- Spread option modeling (rough)
- Short-rate simulation (Vasicek)
- Inventory mean reversion in market making (**RESEARCH**)

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Cointegration screen | Select spreads |
| OU fit | Half-life, parameters |
| Strategy sim | MC paths with costs |
| Validation | OOS half-life stability |

---

## Floppydisk Inputs

- Adjusted equity prices
- Symbology for pair matching
- Liquidity metrics

---

## Validation

- ADF / KPSS on spread ([`../05-time-series/stationarity.md`](05-time-series/stationarity))
- Rolling half-life drift
- OOS PnL with **realistic costs** ([`../14-backtesting/`](14-backtesting/))

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Spurious stationarity | Non-cointegrated pair |
| Regime break | Merger, index rebalancing |
| Cost ignore | Gross edge, net loss |
| Discrete mis-fit | Daily bars on intraday MR |

---

## Model Risk

- OU **≠** cointegration (need EG/Johansen).
- Fat tails → stop-outs beyond Gaussian.
- **Multiple testing** in pair mining.

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| OU pair engine | **PLANNED** |

---

## Related Models

| Model | Link |
|-------|------|
| Statistical arbitrage | [`statistical-arbitrage.md`](statistical-arbitrage) |
| Vasicek | [`fixed-income-models.md`](fixed-income-models) |
| Cointegration | [`../05-time-series/cointegration.md`](05-time-series/cointegration) |

---

## References

- Uhlenbeck, G. E., & Ornstein, L. S. (1930). On the theory of Brownian motion.
- Vasicek, O. (1977). An equilibrium characterization of the term structure.
- Avellaneda & Lee — stat-arb OU on residuals (verify citation in [`../24-references/`](24-references/)).
