# Statistical Arbitrage

> **Attribution:** Academic models; Used by institutions  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`ornstein-uhlenbeck.md`](ornstein-uhlenbeck), [`../05-time-series/cointegration.md`](05-time-series/cointegration), [`../14-backtesting/`](14-backtesting/), [`optimization-quant-finance.md`](optimization-quant-finance)

---

## Executive Summary

**Statistical arbitrage (stat-arb)** refers to **mean-reverting** or **relative-value** strategies exploiting **short-horizon mispricings** among correlated instruments — classically **pairs trading** on cointegrated spreads. Success depends on **cointegration tests**, **half-life**, **costs**, and **honest out-of-sample validation** — not on discovering infinite free lunch.

> **CONCEPTUAL**  
> Robber Baron does not run stat-arb. This documents institutional methodology for **PLANNED** research pipelines.

---

## Why It Matters

Stat-arb is the archetype of **quant relative value**:

1. Formalizes **stationary spreads** (Engle–Granger, Johansen).
2. Connects **OU half-life** to holding period and turnover.
3. Exposes **multiple testing** and **regime break** failure modes.

---

## Historical Context

| Era | Development |
|-----|-------------|
| 1980s | Pairs trading on Wall Street |
| 1987 | Engle–Granger cointegration |
| 1991 | Johansen multivariate cointegration |
| 2000s | Multi-asset stat-arb, PCA baskets |
| Post-2008 | Crowding, capacity limits highlighted |

---

## Mathematical Foundation

### Pairs spread

For prices \(P_A, P_B\), hedge ratio \(\beta\):

$$
S_t = P_{A,t} - \beta P_{B,t}
$$

(or log prices / normalized variants).

### Cointegration (Engle–Granger, 2-step)

1. Estimate \(\beta\) by OLS: \(P_A = \alpha + \beta P_B + \varepsilon\).
2. Test residuals \(\hat{\varepsilon}_t\) for unit root (ADF).

If cointegrated, \(S_t\) is **I(0)** while components may be **I(1)**.

### Johansen (multivariate)

For vector \(\mathbf{P}_t\), test **rank** of cointegration space; extract **cointegrating vectors** for basket spreads.

### Trading rule (z-score)

$$
z_t = \frac{S_t - \mu_S}{\sigma_S}
$$

Enter long spread when \(z_t < -z_{\mathrm{entry}}\); short when \(z_t > z_{\mathrm{entry}}\); exit near \(z=0\).

### OU on spread

$$
dS_t = \kappa(\theta - S_t)\,dt + \sigma\,dW_t, \quad t_{1/2} = \ln(2)/\kappa
$$

See [`ornstein-uhlenbeck.md`](ornstein-uhlenbeck).

---

## Variable Definitions

| Symbol | Meaning |
|--------|---------|
| \(\beta\) | Hedge ratio |
| \(S_t\) | Spread |
| \(z_t\) | Standardized spread |
| Rank \(r\) | Number of cointegrating relationships (Johansen) |
| \(\kappa, t_{1/2}\) | Mean reversion speed, half-life |

---

## Assumptions

1. **Linear cointegration** relationship stable over horizon.
2. **Stationarity** of spread (tested, not assumed).
3. **Tradability** at estimated \(\beta\) without excessive slippage.
4. **Gaussian residuals** (often false — fat tails matter).

---

## Intuition

```mermaid
flowchart TB
  UNIV[Universe of pairs / baskets] --> EG[Engle-Granger / Johansen]
  EG --> SPREAD[Stationary spreads]
  SPREAD --> OU[OU half-life + z-score rules]
  OU --> COST[Costs + capacity]
  COST --> BT[Backtest OOS]
  BT --> VAL[Validation]
```

**Edge** = reversion speed − **costs** − **adverse selection**.

---

## Numerical Implementation

> **PLANNED**

1. **Universe scan** — industry pairs, liquidity filters.
2. **Cointegration** — EG/Johansen with multiple-testing control (**RESEARCH**).
3. **OU fit** — half-life filter (e.g., 5–60 days).
4. **Portfolio** — net exposure constraints ([`optimization-quant-finance.md`](optimization-quant-finance)).
5. **Backtest** — PIT data, costs ([`../14-backtesting/execution-assumptions.md`](14-backtesting/execution-assumptions)).

---

## Calibration

| Knob | Guidance |
|------|----------|
| \(z_{\mathrm{entry}}, z_{\mathrm{exit}}\) | Balance frequency vs noise |
| Estimation window | 252d common; rolling |
| Re-estimation | Weekly/monthly \(\beta\) — avoid lookahead |
| Stop-loss | Tail risk control |

---

## Data Requirements

- Long history of adjusted prices (PIT)
- Corporate actions, delistings (survivorship bias!)
- Transaction costs, borrow for shorts

Floppydisk (**EXTERNAL**).

---

## Example (ILLUSTRATIVE / SYNTHETIC)

Two synthetic cointegrated series, \(\beta = 1.2\), half-life 20 days.

Simulate z-score strategy with 10 bps round-trip cost.

Report **distribution** of annual PnL across 100 bootstrap paths — **no** single Sharpe claim.

---

## Applications

- Equity pairs / ETF arbitrage
- Index vs component baskets
- Cross-listed arbitrage (**RESEARCH**)
- Factor-neutral residual trading (Avellaneda–Lee style)

---

## Robber Baron Integration (PLANNED)

```mermaid
flowchart LR
  FD[Floppydisk prices EXTERNAL]
  COINT[Cointegration module PLANNED]
  OU[OU + z-score PLANNED]
  STRAT[Stat-arb strategy PLANNED]
  MC[Monte Carlo PLANNED]
  VAL[Validation PLANNED]
  FD --> COINT --> OU --> STRAT --> MC --> VAL
```

---

## Floppydisk Inputs

- PIT equity prices
- Symbology, GICS sector for pair priors
- Liquidity metrics

---

## Validation

| Test | Purpose |
|------|---------|
| ADF on OOS spread | Stationarity persistence |
| Half-life stability | Regime monitoring |
| Deflated Sharpe / PBO | Multiple testing ([`../15-model-validation/`](15-model-validation/)) |
| Cost sensitivity | Gross vs net edge |

See [`../20-case-studies/the-perfect-backtest.md`](20-case-studies/the-perfect-backtest).

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Spurious cointegration | Data mining thousands of pairs |
| Structural break | Merger, rebalancing |
| Short squeeze | Short leg runs away |
| Crowding | Edge decay |
| Lookahead | Future \(\beta\) in backtest |

---

## Model Risk

- **Cointegration ≠ profitability** after costs.
- **Linear models** miss nonlinear co-movement.
- **Capacity** — edge shrinks with AUM.

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Stat-arb pipeline | **PLANNED** |

---

## Related Models

| Model | Link |
|-------|------|
| Ornstein–Uhlenbeck | [`ornstein-uhlenbeck.md`](ornstein-uhlenbeck) |
| Cointegration | [`../05-time-series/cointegration.md`](05-time-series/cointegration) |
| Almgren–Chriss | [`almgren-chriss.md`](almgren-chriss) |

---

## References

- Engle, R. F., & Granger, C. W. J. (1987). Co-integration and error correction.
- Johansen, S. (1991). Estimation and hypothesis testing of cointegration vectors.
- Gatev, E., Goetzmann, W. N., & Rouwenhorst, K. G. (2006). Pairs trading.
- Avellaneda, M., & Lee, J.-H. (2010). Statistical arbitrage in the U.S. equities market.
