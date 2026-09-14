# Almgren–Chriss Optimal Execution

> **Attribution:** Academic models (Almgren & Chriss 2000)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`../14-backtesting/execution-assumptions.md`](14-backtesting/execution-assumptions), [`../14-backtesting/liquidity.md`](14-backtesting/liquidity), [`kyle-lambda.md`](kyle-lambda)

---

## Executive Summary

**Almgren–Chriss (AC)** solves **optimal liquidation** of a large order over a fixed horizon, trading off **temporary market impact** (cost of trading fast) against **inventory risk** (variance of holding unsold shares). The solution is a **deterministic optimal trading trajectory** in the baseline model—foundational for institutional execution algorithms and honest backtest cost models.

---

## Why It Matters

Backtests that assume instant fills at mid are **fiction**. AC provides:

1. **Explicit impact functions** linking trade rate to cost.
2. **Closed-form** optimal schedules (linear impact case).
3. **Risk-aversion parameter** linking execution to portfolio risk preferences.

Robber Baron **PLANNED** execution layer should default to impact-aware simulation ([`../14-backtesting/`](14-backtesting/)).

---

## Historical Context

| Year | Contribution |
|------|--------------|
| 1999 | Almgren & Chriss working paper |
| 2000 | *Journal of Risk* publication |
| 2000s+ | Basis for TWAP/VWAP/POV algorithm design and transaction cost analysis (TCA) |

Extensions: nonlinear impact, stochastic liquidity, multi-asset, dark pools.

---

## Mathematical Foundation

### Setup

- Liquidate **\(X\)** shares over time \([0, T]\).
- Holdings \(x(t)\), \(x(0) = X\), \(x(T) = 0\).
- Trading rate \(v(t) = -\dot{x}(t) \ge 0\).

### Permanent + temporary impact (standard form)

Price dynamics (simplified):

$$
dS_t = \sigma \, dW_t - g(v_t) \, dt
$$

Temporary impact cost rate often modeled as:

$$
C_{\mathrm{temp}} = \int_0^T \eta v(t)^2 \, dt
$$

Permanent impact (linear):

$$
S_t^{\mathrm{perm}} = S_0 - \gamma \int_0^t v(s) \, ds
$$

### Objective (mean-variance of implementation shortfall)

Minimize:

$$
\mathbb{E}[\text{cost}] + \lambda \cdot \mathrm{Var}[\text{cost}]
$$

For **linear temporary impact** \(\eta v^2\) and constant \(\sigma\), AC reduces to tractable calculus of variations.

---

## Formula (Linear Impact Closed Form)

**Temporary impact:** cost rate \(\eta v(t)^2\).

**Inventory risk:** variance proportional to \(\int x(t)^2 \sigma^2 dt\).

Optimal trading rate (classic result):

$$
v(t) = \frac{X}{T} \cdot \frac{\sinh(\kappa (T-t))}{\sinh(\kappa T)}
$$

where:

$$
\kappa = \sqrt{\frac{\lambda \sigma^2}{\eta}}
$$

**Optimal trajectory:**

$$
x(t) = X \cdot \frac{\sinh(\kappa (T-t))}{\sinh(\kappa T)}
$$

| Limit | Behavior |
|-------|----------|
| \(\lambda \to 0\) (risk-neutral) | **Front-loaded** execution: sell faster early |
| \(\lambda \to \infty\) (very risk-averse) | Approaches **TWAP**: constant rate \(X/T\) |

> **IMPORTANT**  
> Sign conventions and impact definitions vary across papers. Robber Baron must **pin one convention** per artifact and map to [`../14-backtesting/execution-assumptions.md`](14-backtesting/execution-assumptions).

---

## Variable Definitions

| Symbol | Meaning |
|--------|---------|
| \(X\) | Initial shares to liquidate |
| \(T\) | Execution horizon |
| \(x(t)\) | Remaining inventory |
| \(v(t)\) | Trading rate (shares/time) |
| \(\eta\) | Temporary impact coefficient |
| \(\gamma\) | Permanent impact coefficient |
| \(\sigma\) | Volatility of unaffected price |
| \(\lambda\) | Risk aversion (implementation shortfall vs variance) |
| \(\kappa\) | Urgency parameter \(\sqrt{\lambda \sigma^2 / \eta}\) |

---

## Assumptions

1. **Linear temporary impact** (quadratic cost in rate).
2. **Continuous trading** in baseline model.
3. **Constant \(\sigma, \eta\)** over horizon.
4. **No price manipulation feedback** beyond specified impact.
5. **No information asymmetry** (unlike [`glosten-milgrom.md`](glosten-milgrom)).

---

## Intuition

```mermaid
flowchart TB
  FAST[Trade fast] --> COST[High temporary impact cost]
  SLOW[Hold inventory] --> RISK[High variance risk]
  AC[Almgren-Chriss lambda] --> BAL[Optimal schedule x t]
  COST --> AC
  RISK --> AC
```

**Lambda** is the dial between aggressive (impact-heavy) and passive (risk-heavy) schedules.

---

## Numerical Implementation

> **PLANNED**

1. Estimate \(\eta, \gamma\) from historical TCA or literature priors.
2. Choose \(\lambda\) from risk budget or calibrate to firm policy.
3. Compute \(x(t)\) on discrete grid; simulate fills with noise.
4. Compare to TWAP/VWAP baselines in backtests.

Discrete-time extensions use dynamic programming or convex optimization ([`optimization-quant-finance.md`](optimization-quant-finance)).

---

## Calibration

| Parameter | Source |
|-----------|--------|
| \(\sigma\) | EWMA or realized vol ([`riskmetrics-ewma.md`](riskmetrics-ewma)) |
| \(\eta\) | Square-root law regressions; venue-specific |
| \(\gamma\) | Permanent impact studies (controversial) |
| \(\lambda\) | Policy: map to VaR of implementation shortfall |

---

## Data Requirements

- Intraday prices and volumes
- Order book snapshots (optional, for microstructure models)
- Historical fill data for TCA

Floppydisk (**EXTERNAL**) for tick/bar data.

---

## Example (ILLUSTRATIVE / SYNTHETIC)

| Input | Value |
|-------|-------|
| \(X\) | 1,000,000 shares |
| \(T\) | 1 day (6.5 hours trading) |
| \(\eta\) | \(10^{-6}\) (synthetic units) |
| \(\sigma\) | 2% daily |
| \(\lambda\) | Medium |

With moderate \(\kappa\), schedule **front-loads** vs TWAP: more shares sold in first half of horizon.

**Not** a live execution recommendation.

---

## Applications

- Large order scheduling
- Backtest slippage models
- Transaction cost budgeting
- Comparison benchmark for RL execution (**RESEARCH** — see [`gordon-ritter.md`](gordon-ritter))

---

## Robber Baron Integration (PLANNED)

| Component | Role |
|-----------|------|
| Strategy engine | Outputs target delta; execution splits orders |
| Simulator | AC trajectory + residual noise |
| Risk | Implementation shortfall distribution |
| Validation | Compare simulated vs realized TCA |

```mermaid
flowchart LR
  STRAT[Strategy target PLANNED] --> AC[AC scheduler PLANNED]
  AC --> SIM[Fill simulator PLANNED]
  SIM --> PNL[PnL + costs PLANNED]
  PNL --> BT[Backtest report PLANNED]
```

---

## Floppydisk Inputs

- Intraday bars / trades
- Venue metadata
- Corporate action adjusted volumes

---

## Validation

- Simulated cost vs historical TCA distributions
- Sensitivity to \(\eta, \lambda\)
- Stability when \(\sigma\) misestimated

---

## Failure Modes

| Mode | Cause |
|------|-------|
| Underestimated impact | Linear \(\eta\) too small |
| Wrong horizon | \(T\) mismatched to liquidity |
| Adverse selection | Informed flow not modeled |
| Discrete bars | Continuous AC on coarse data |

---

## Model Risk

- **Impact functional form** dominates results; wrong form → wrong schedule.
- **Correlated multi-asset** liquidation not in 1D AC.
- **Regime change** during liquidation (flash events).

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| AC scheduler | **PLANNED** |
| Live execution | **OUT OF SCOPE** (not a brokerage) |

---

## Related Models

| Model | Link |
|-------|------|
| Kyle lambda | [`kyle-lambda.md`](kyle-lambda) |
| Glosten-Milgrom | [`glosten-milgrom.md`](glosten-milgrom) |
| Backtest liquidity | [`../14-backtesting/liquidity.md`](14-backtesting/liquidity) |

---

## References

- Almgren, R., & Chriss, N. (2000). Optimal execution of portfolio transactions. *Journal of Risk*.
- Almgren, R., & Chriss, N. (1999). Value under liquidation. *Risk*.
- Gatheral, J. *No-Dynamic-Arbitrage and Market Impact Models*.
- Robber Baron: [`../14-backtesting/execution-assumptions.md`](14-backtesting/execution-assumptions)
