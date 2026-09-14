# Heston Stochastic Volatility Model

> **Attribution:** Academic models (Heston 1993)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`../09-options/volatility-smile.md`](09-options/volatility-smile), [`../09-options/calibration.md`](09-options/calibration), [`../09-options/volatility-surface.md`](09-options/volatility-surface), [`sabr-model.md`](sabr-model), [`merton-jump-diffusion.md`](merton-jump-diffusion)

---

## Executive Summary

The **Heston model** is a **stochastic volatility (SV)** extension of geometric Brownian motion where variance follows a **mean-reverting square-root (CIR-type)** process. It produces **smile and skew** in implied volatility while retaining **analytic characteristic function** pricing for European options—making it a workhorse in institutional equity/FX vol desks.

> **CONCEPTUAL**  
> No Heston pricer exists in Robber Baron today.

---

## Why It Matters

Black-Scholes assumes constant volatility; markets show **smile/skew**. Heston:

1. Captures **vol clustering** and **mean reversion** in variance.
2. Links spot-vol **correlation** \(\rho\) to skew direction.
3. Enables **calibration** to vanilla surfaces then simulation for exotics (**PLANNED**).

---

## Historical Context

| Year | Event |
|------|-------|
| 1993 | Heston, *Review of Financial Studies* — closed-form CF approach |
| 2000s | Industry adoption for FX/equity SV calibration |
| Today | Coexists with SABR, local vol, SVI surfaces |

---

## Mathematical Foundation

### Risk-neutral SDEs

Under measure \(\mathbb{Q}\):

$$
dS_t = (r - q) S_t \, dt + \sqrt{v_t} \, S_t \, dW_t^{(1)}
$$

$$
dv_t = \kappa (\theta - v_t) \, dt + \xi \sqrt{v_t} \, dW_t^{(2)}
$$

$$
dW_t^{(1)} dW_t^{(2)} = \rho \, dt
$$

### Feller condition

For \(v_t > 0\) (boundary non-attainment in continuous time):

$$
2 \kappa \theta > \xi^2
$$

> **WARNING**  
> Discrete Euler schemes violate Feller easily; **full truncation** or **QE schemes** are common fixes (**PLANNED** numerics in [`numerical-methods.md`](numerical-methods)).

---

## Formula (Characteristic Function Sketch)

Heston provides \(\phi(u, t, T)\) such that:

$$
C(K) = e^{-r(T-t)} \frac{1}{\pi} \int_0^\infty \Re\left[ e^{-iu \ln K} \frac{\phi(u - i, t, T)}{iu} \right] du
$$

(Full expressions in Heston 1993; implementation uses stable branch choices for complex logs.)

**Parameters:**

| Param | Role |
|-------|------|
| \(\kappa\) | Speed of mean reversion in variance |
| \(\theta\) | Long-run variance level |
| \(\xi\) | Vol-of-vol |
| \(\rho\) | Spot-variance correlation (skew) |
| \(v_0\) | Initial variance |

---

## Variable Definitions

| Symbol | Meaning |
|--------|---------|
| \(S_t\) | Spot price |
| \(v_t\) | Instantaneous variance |
| \(r, q\) | Risk-free rate, dividend yield |
| \(\kappa, \theta, \xi, \rho, v_0\) | Heston parameters |

---

## Assumptions

1. **Affine SV** structure under \(\mathbb{Q}\).
2. **No jumps** (contrast [`merton-jump-diffusion.md`](merton-jump-diffusion)).
3. **European exercise** for CF pricing; Americans need PDE/tree/MC.
4. **Constant parameters** within calibration slice (time-homogeneous variant).

---

## Intuition

```mermaid
flowchart TB
  V[v_t mean-reverts to theta]
  S[S_t volatility sqrt v_t]
  RHO[rho links spot and vol shocks]
  V --> S
  RHO --> S
  S --> SMILE[Implied vol smile/skew]
```

- **Negative \(\rho\)** (equity typical): spot down → vol up → left skew.
- **High \(\xi\)**: fat vol-of-vol → smile wings.
- **Low \(\kappa\)**: persistent vol shocks → term structure effects.

---

## Numerical Implementation

> **PLANNED**

| Method | Use |
|--------|-----|
| FFT / COS | Fast European calibration |
| Finite difference | PDE for Americans |
| Monte Carlo | Path-dependent exotics ([`../11-monte-carlo/`](11-monte-carlo/)) |
| Andersen QE | Accurate variance discretization |

Calibration loop ([`../09-options/calibration.md`](09-options/calibration)):

1. Market IV slices → objective (RMSE in IV or price).
2. Optimize \((\kappa, \theta, \xi, \rho, v_0)\) with bounds.
3. Check Feller, no-arbitrage diagnostics.

---

## Calibration

| Challenge | Mitigation |
|-----------|------------|
| Non-convex objective | Multi-start, global search |
| Parameter coupling | Fix \(v_0\) to ATM short-dated IV |
| Wing fit | SVI pre-fit ([`svi-volatility-surface.md`](svi-volatility-surface)) |
| Intraday drift | PIT surface as-of timestamp |

---

## Data Requirements

- Option chain: bid/ask, expiry, strike, type
- Underlying spot, dividends, rates
- Conventions: day count, calendar ([`../09-options/expiration.md`](09-options/expiration))

Floppydisk (**EXTERNAL**) for PIT chains.

---

## Example (ILLUSTRATIVE / SYNTHETIC)

**Synthetic parameters (not calibrated to any market):**

| Param | Value |
|-------|-------|
| \(v_0\) | 0.04 (20% vol) |
| \(\kappa\) | 2.0 |
| \(\theta\) | 0.04 |
| \(\xi\) | 0.3 |
| \(\rho\) | -0.7 |

Feller: \(2 \kappa \theta = 0.16 > \xi^2 = 0.09\) ✓

Expect **downside skew** in implied vol vs strike.

---

## Applications

- Equity index vol surface modeling
- FX smile under SV
- Forward-start / cliquet exotics (via MC)
- Risk scenario: vol regime shifts

---

## Robber Baron Integration (PLANNED)

```mermaid
flowchart LR
  CH[Floppydisk option chain] --> CAL[Heston calibrator PLANNED]
  CAL --> SURF[Vol surface object]
  SURF --> MC[Monte Carlo paths PLANNED]
  SURF --> RK[Options risk PLANNED]
  MC --> STRAT[Strategy evaluation PLANNED]
```

Links: [`../09-options/volatility-surface.md`](09-options/volatility-surface), [`../12-risk/options-risk.md`](12-risk/options-risk).

---

## Floppydisk Inputs

- PIT option quotes and underlying
- Yield/dividend curves
- Corporate action adjusted spot

---

## Validation

- Reprice ATM/OTM vanillas vs market
- Butterfly arbitrage checks on fitted IV
- MC vs FFT price agreement
- Parameter stability across days

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Poor wing fit | Heston Gaussian tails in variance |
| Calendar arbitrage | Time-homogeneous params across expiries |
| Negative variance in MC | Euler discretization |
| Overfitting | Too many free params vs sparse quotes |

---

## Model Risk

- **Single-factor SV** misses vol-of-vol clustering beyond \(\xi\).
- **Jumps** in spot during crises (use jump extensions).
- **Parameter instability** across regimes.

Compare: [`merton-jump-diffusion.md`](merton-jump-diffusion), [`dupire-local-volatility.md`](dupire-local-volatility).

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Heston pricer | **PLANNED** |
| QuantLib / GS Quant study | **EXTERNAL REFERENCE** |

---

## Related Models

| Model | Link |
|-------|------|
| SABR | [`sabr-model.md`](sabr-model) |
| SVI | [`svi-volatility-surface.md`](svi-volatility-surface) |
| Dupire local vol | [`dupire-local-volatility.md`](dupire-local-volatility) |
| GBM | [`../11-monte-carlo/geometric-brownian-motion.md`](11-monte-carlo/geometric-brownian-motion) |

---

## References

- Heston, S. (1993). A closed-form solution for options with stochastic volatility. *RFS*.
- Gatheral, J. *The Volatility Surface*.
- Robber Baron: [`../09-options/volatility-smile.md`](09-options/volatility-smile)
