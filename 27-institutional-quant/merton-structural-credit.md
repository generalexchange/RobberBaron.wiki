# Merton Structural Credit Model

> **Attribution:** Academic models (Merton 1974)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`li-gaussian-copula.md`](li-gaussian-copula), [`../12-risk/`](12-risk/), [`merton-jump-diffusion.md`](merton-jump-diffusion)

---

## Executive Summary

The **Merton structural model** treats **equity as a call option** on firm assets with **default** occurring when asset value falls below **debt face** at maturity (classic one-period version). It links **distance-to-default** to **credit spreads** — foundational for **KMV-style** risk metrics and structural credit intuition.

---

## Why It Matters

Structural models connect:

1. **Balance sheet** variables to default probability.
2. **Equity volatility** to asset volatility (unobserved — inversion problem).
3. **Credit-equity** arbitrage research (with large model risk).

---

## Historical Context

| Year | Work |
|------|------|
| 1974 | Merton — corporate debt pricing |
| 1990s+ | KMV / Moody's expected default frequency (EDF) commercialization |
| Today | Coexists with reduced-form (intensity) models |

---

## Mathematical Foundation

### One-period setup

- Firm assets \(V_T\) at debt maturity \(T\).
- Zero-coupon debt face \(D\).
- Equity payoff: \(E_T = \max(V_T - D, 0)\).
- Default if \(V_T < D\).

Assume \(V\) follows GBM:

$$
dV_t = \mu V_t \, dt + \sigma_V V_t \, dW_t
$$

Under \(\mathbb{Q}\):

$$
V_T = V_0 \exp\left((r - \frac{1}{2}\sigma_V^2)T + \sigma_V \sqrt{T} Z\right)
$$

### Default probability (risk-neutral sketch)

$$
p_{\mathrm{def}} = \mathbb{Q}(V_T < D) = \Phi\left( \frac{\ln(D/V_0) - (r - \frac{1}{2}\sigma_V^2)T}{\sigma_V \sqrt{T}} \right)
$$

### Distance to default

$$
DD = \frac{\ln(V_0/D) + (\mu - \frac{1}{2}\sigma_V^2)T}{\sigma_V \sqrt{T}}
$$

(hybrid definitions exist in vendors — document convention).

### Equity as call

$$
E_0 = V_0 \Phi(d_1) - e^{-rT} D \Phi(d_2)
$$

Black–Scholes form with \(V_0\) as underlying, strike \(D\).

---

## Variable Definitions

| Symbol | Meaning |
|--------|---------|
| \(V_t\) | Firm asset value (latent) |
| \(D\) | Debt face / default barrier |
| \(\sigma_V\) | Asset volatility |
| \(E_t\) | Equity market cap |
| \(p_{\mathrm{def}}\) | Risk-neutral default prob (horizon \(T\)) |

---

## Assumptions

1. **Known deterministic debt** structure (simple).
2. **GBM assets**, no jumps.
3. **No liquidity / funding** frictions.
4. **Constant \(\sigma_V\)** — often false.
5. **Single barrier** at maturity (extensions: first-passage, Black–Cox).

---

## Intuition

```mermaid
flowchart TB
  BS[Balance sheet V D] --> EQ[Equity = call on V]
  VOL[Asset vol sigma_V] --> DEF[Default prob]
  EQ --> IMP[Implied asset vol from equity vol]
  IMP --> DEF
```

**Higher leverage** \(D/V\) → higher default prob.  
**Higher vol** → higher credit spread (option value of default).

---

## Numerical Implementation

> **PLANNED**

1. Observe \(E_0\), equity vol \(\sigma_E\), estimate \(D\) from filings.
2. Solve for \(V_0, \sigma_V\) via Newton on BS system.
3. Compute \(p_{\mathrm{def}}\), implied spread (Merton formula extensions).

Link [`numerical-methods.md`](numerical-methods).

---

## Calibration

- Debt structure approximations (book vs market)
- Horizon \(T\) choice (1y common for EDF-style)
- Leverage cyclicality

---

## Data Requirements

- Equity prices, vol
- Balance sheet debt (PIT from filings)
- Risk-free rate

Floppydisk (**EXTERNAL**) for fundamentals.

---

## Example (ILLUSTRATIVE / SYNTHETIC)

| Input | Value |
|-------|-------|
| \(E_0\) | 50 |
| \(D\) | 80 |
| \(\sigma_E\) | 40% |
| \(T\) | 1y |
| \(r\) | 4% |

Solve implied \(V_0 > D\) typically; compute \(p_{\mathrm{def}}\).

**Synthetic** — not credit recommendation.

---

## Applications

- Distance-to-default screens
- Credit-equity relative value (**RESEARCH**)
- Portfolio credit risk factor (**PLANNED**)
- Teaching structural vs reduced-form

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Credit feature | DD, implied spread |
| Stress | Asset vol shocks |
| Validation | Compare to CDS (basis risk) |

Contrast [`li-gaussian-copula.md`](li-gaussian-copula) (portfolio correlation).

---

## Floppydisk Inputs

- PIT financials
- Equity market data
- Corporate structure graph

---

## Validation

- Stability of \(V_0, \sigma_V\) inversion
- OOS default prediction (research humility — known weaknesses)
- Sensitivity to debt definition

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Missed defaults | Static capital structure |
| Spread mismatch vs CDS | Liquidity, jump risk |
| Vol inversion noise | Low equity vol names |
| Barrier too simple | Complex debt ladder |

---

## Model Risk

- **Structural ≠ CDS market** — basis persistent.
- **Gaussian assets** miss tail defaults.
- **Point-in-time debt** revisions lag ([`temporal-correctness.md`](temporal-correctness)).

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Structural credit module | **PLANNED** / low priority |

---

## Related Models

| Model | Link |
|-------|------|
| Li copula | [`li-gaussian-copula.md`](li-gaussian-copula) |
| Jump diffusion | [`merton-jump-diffusion.md`](merton-jump-diffusion) |
| Stress testing | [`../15-model-validation/stress-testing.md`](15-model-validation/stress-testing) |

---

## References

- Merton, R. C. (1974). On the pricing of corporate debt.
- Crosbie, P., & Bohn, J. — KMV EDF (verify public KMV docs).
- Leland, H. E. — structural extensions.
