# RiskMetrics EWMA

> **Attribution:** Used by institutions (RiskMetrics / J.P. Morgan public methodology)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`../12-risk/`](12-risk/), [`../05-time-series/volatility-models.md`](05-time-series/volatility-models), [`../12-risk/scenario-analysis.md`](12-risk/scenario-analysis)

---

## Executive Summary

**RiskMetrics** popularized **Exponentially Weighted Moving Average (EWMA)** volatility for **parametric Value-at-Risk (VaR)**. Instead of equal-weight rolling windows, EWMA assigns decaying weights to past squared returns, reacting faster to volatility regime changes—at the cost of parameter sensitivity and Gaussian tail assumptions.

---

## Why It Matters

Institutional risk reporting often needs:

1. **Timely volatility updates** after shocks.
2. **Simple, auditable** formulas (vs full GARCH estimation).
3. **Scalable** covariance updates for large books.

EWMA remains a **baseline** in [`../12-risk/`](12-risk/) alongside historical simulation and GARCH (**PLANNED**).

---

## Historical Context

| Era | Development |
|-----|-------------|
| 1994 | RiskMetrics Technical Document (J.P. Morgan / Reuters) |
| 1990s–2000s | Industry standard for daily VaR on linear books |
| Post-2008 | ES (expected shortfall) emphasis; EWMA still used as variance input |

> **EXTERNAL REFERENCE**  
> Original RiskMetrics documents are institutional methodology references, not Robber Baron IP.

---

## Mathematical Foundation

### EWMA variance (univariate)

Let \(r_t\) be demeaned return at time \(t\). EWMA variance:

$$
\sigma_t^2 = \lambda \sigma_{t-1}^2 + (1-\lambda) r_t^2
$$

Equivalently, infinite weighted sum:

$$
\sigma_t^2 = (1-\lambda) \sum_{i=0}^{\infty} \lambda^i r_{t-i}^2
$$

### EWMA covariance (multivariate)

For return vector \(\mathbf{r}_t \in \mathbb{R}^n\):

$$
\boldsymbol{\Sigma}_t = \lambda \boldsymbol{\Sigma}_{t-1} + (1-\lambda) \mathbf{r}_t \mathbf{r}_t^\top
$$

(Mean-adjusted returns; some implementations embed mean in \(\mathbf{r}_t\).)

---

## Formula

| Quantity | Formula |
|----------|---------|
| EWMA variance | \(\sigma_t^2 = \lambda \sigma_{t-1}^2 + (1-\lambda) r_t^2\) |
| Effective window | \(N_{\mathrm{eff}} = \frac{1+\lambda}{1-\lambda}\) |
| Parametric VaR (1-day, 95%) | \(\mathrm{VaR}_{0.95} = 1.645 \cdot \sigma_t \cdot V\) |
| Parametric VaR (1-day, 99%) | \(\mathrm{VaR}_{0.99} = 2.326 \cdot \sigma_t \cdot V\) |

Where \(V\) is portfolio value (linear approximation).

---

## Variable Definitions

| Symbol | Description |
|--------|-------------|
| \(\lambda\) | Decay factor, \(\lambda \in (0,1)\) |
| \(\sigma_t^2\) | EWMA variance at \(t\) |
| \(r_t\) | Return (often log return) |
| \(\boldsymbol{\Sigma}_t\) | EWMA covariance matrix |
| \(V\) | Mark-to-market portfolio value |
| \(z_\alpha\) | Normal quantile at confidence \(\alpha\) |

**RiskMetrics standard:** \(\lambda = 0.94\) for daily data, \(\lambda = 0.97\) for monthly (historical convention).

---

## Assumptions

1. **Conditional normality** for parametric VaR: \(r_{t+1} \mid \mathcal{F}_t \sim \mathcal{N}(0, \sigma_t^2)\).
2. **Constant decay** \(\lambda\) across regimes (often violated).
3. **Linear P&L** approximation for VaR (options need revaluation or Greeks).
4. **Stationary decay structure** — no structural breaks in decay parameter.

---

## Intuition

Recent observations receive weight \((1-\lambda)\lambda^i\). With \(\lambda=0.94\), half-life of shock memory ≈ \(\ln(0.5)/\ln(0.94) \approx 11\) days.

```mermaid
flowchart LR
  R[Returns r_t] --> EWMA[EWMA Sigma_t]
  EWMA --> SIGMA[sigma_t]
  SIGMA --> VaR[Parametric VaR]
  SIGMA --> ES[Parametric ES]
  PORT[Portfolio weights] --> VaR
```

EWMA **reacts** to volatility spikes faster than a 252-day equal-weight window; it **overreacts** if \(\lambda\) is too low.

---

## Numerical Implementation

> **PLANNED**

```text
Initialize Sigma_0 from sample window or prior
For each t:
  r_t = return_t - mean (optional)
  Sigma_t = lambda * Sigma_{t-1} + (1-lambda) * outer(r_t, r_t)
  sigma_p = sqrt(w' Sigma_t w)
  VaR_alpha = z_alpha * sigma_p * V
```

**Implementation notes:**

- Use **vectorized** recurrence for speed.
- For large \(n\), consider factor EWMA ([`../13-portfolio/factor-models.md`](13-portfolio/factor-models)).
- **Annualization:** VaR scaling \(\sqrt{252}\) only valid under i.i.d. daily scaling assumptions.

---

## Calibration

| Choice | Guidance |
|--------|----------|
| \(\lambda\) | 0.94 daily (RiskMetrics); tune via backtesting **with honesty** |
| Return type | Log vs simple — document convention |
| Demeaning | Use zero mean for daily FX/equities in RiskMetrics style |
| Initialization | First \(\Sigma_0\) from 60–120 day sample |

> **WARNING**  
> Optimizing \(\lambda\) on the same VaR breach series you report inflates backtests. Use [`../14-backtesting/out-of-sample.md`](14-backtesting/out-of-sample).

---

## Data Requirements

| Input | Source |
|-------|--------|
| Daily (or intraday) returns | Floppydisk (**EXTERNAL**) |
| Portfolio weights | Robber Baron position model (**PLANNED**) |
| PIT adjustments | Corporate actions, splits |

---

## Connection to Expected Shortfall (ES)

Under **Gaussian** assumption, ES at level \(\alpha\) relates to VaR:

$$
\mathrm{ES}_\alpha = \sigma_t \cdot \frac{\phi(z_\alpha)}{1-\alpha} \cdot V
$$

where \(\phi\) is the standard normal PDF.

> **RESEARCH NOTE**  
> Regulatory shift toward ES (FRTB) does not eliminate EWMA; EWMA often feeds **covariance input** to simulation engines. See [`../12-risk/`](12-risk/).

---

## Example (ILLUSTRATIVE / SYNTHETIC)

Portfolio value \(V = \$10{,}000{,}000\). EWMA daily \(\sigma_t = 1.2\%\). 99% 1-day VaR:

$$
\mathrm{VaR}_{0.99} = 2.326 \times 0.012 \times 10{,}000{,}000 \approx \$279{,}120
$$

**Synthetic** — not a live risk report.

---

## Applications

- Daily desk VaR for linear equity/FX books
- Covariance input for **risk attribution**
- Warm-start volatility for GARCH or multivariate models
- Baseline in **model comparison** studies

---

## Robber Baron Integration (PLANNED)

| Module | Function |
|--------|----------|
| Risk engine | EWMA \(\boldsymbol{\Sigma}_t\) recurrence |
| VaR/ES | Parametric + historical hybrid |
| Monte Carlo | Use EWMA vol for shock scaling ([`../11-monte-carlo/`](11-monte-carlo/)) |
| Validation | Breach backtests, Christoffersen tests (**PLANNED**) |

---

## Floppydisk Inputs

- PIT return panels per instrument
- FX conversion for multi-currency books
- Quality flags (stale prices, halts)

---

## Validation

| Test | Purpose |
|------|---------|
| VaR breach rate | 99% VaR should breach ≈1% (in sample ≠ proof) |
| Independence of breaches | Clustering signals misspecification |
| Sensitivity to \(\lambda\) | Model risk documentation |
| Compare to historical sim | Divergence in crisis periods |

---

## Failure Modes

| Mode | Cause |
|------|-------|
| VaR underestimation in crises | Fat tails, Gaussian parametric form |
| Slow decay | \(\lambda\) too high — stale vol |
| Spurious vol spikes | Bad ticks not filtered |
| Non-linear books | Delta-only VaR on options |
| Lookahead | Using revised returns |

---

## Model Risk

- **Tail risk:** EWMA + normal VaR **understates** tail losses ([`../09-options/extreme-value-theory.md`](09-options/extreme-value-theory)).
- **Correlation breakdown:** EWMA cov assumes static correlation structure within \(\boldsymbol{\Sigma}_t\) update.
- **Parameter fixed forever:** \(\lambda=0.94\) may be wrong for crypto or memecoins ([`memecoin-extreme-behavior.md`](memecoin-extreme-behavior)).

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| EWMA engine | **PLANNED** |
| Regulatory reporting | **OUT OF SCOPE** (research disclaimer) |

---

## Related Models

| Model | Link |
|-------|------|
| GARCH | [`../05-time-series/volatility-models.md`](05-time-series/volatility-models) |
| Historical VaR | [`../12-risk/`](12-risk/) |
| Stress testing | [`../15-model-validation/stress-testing.md`](15-model-validation/stress-testing) |

---

## References

- RiskMetrics Technical Document (1996, updates). J.P. Morgan / Reuters.
- BCBS/FRTB — expected shortfall frameworks (regulatory context).
- Robber Baron: [`../12-risk/README.md`](12-risk/README)
