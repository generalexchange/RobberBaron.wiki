# Dupire Local Volatility

> **Attribution:** Academic models (Dupire 1994)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`../09-options/volatility-surface.md`](09-options/volatility-surface), [`heston-model.md`](heston-model), [`svi-volatility-surface.md`](svi-volatility-surface)

---

## Executive Summary

**Dupire local volatility** defines a **deterministic function** \(\sigma_{\mathrm{loc}}(S,t)\) such that a **one-factor diffusion** reproduces the **market European option prices** (equivalently the **IV surface**). It is the canonical bridge from **surface statics** to **path dynamics** — with known limitations (forward smile dynamics).

---

## Why It Matters

Local vol enables:

1. **Exact repricing** of vanilla surface (given smooth inputs).
2. **Monte Carlo** paths consistent with today's smile.
3. **Greeks** and **scenario analysis** on exotics.

Robber Baron **PLANNED** vol stack should understand local vol vs SV ([`heston-model.md`](heston-model)).

---

## Historical Context

| Year | Work |
|------|------|
| 1994 | Dupire, *Risk* — local vol formula |
| 1990s | Derman–Kani, Rubinstein tree constructions |
| Today | Used with SVI surfaces; often superseded by SV models for dynamics |

---

## Mathematical Foundation

### Dupire equation

$$
\sigma_{\mathrm{loc}}^2(K,T) = \frac{\partial_T C(K,T) + (r-q)K \partial_K C - qC}{\frac{1}{2} K^2 \partial_{KK} C}
$$

(Adjust for dividends/rates conventions; use call prices \(C(K,T)\).)

Equivalent form with **total variance** \(w(k,T)\) in log-strike \(k=\ln(K/F)\):

$$
\sigma_{\mathrm{loc}}^2(k,T) = \frac{\partial_T w}{\partial_{kk} w - \frac{1}{4}(\partial_k w)^2 + \frac{1}{2}}
$$

(Gatheral notation sketch — implement with care.)

### Dynamics

$$
dS_t = (r-q)S_t \, dt + \sigma_{\mathrm{loc}}(S_t, t) \, S_t \, dW_t
$$

---

## Variable Definitions

| Symbol | Meaning |
|--------|---------|
| \(\sigma_{\mathrm{loc}}(K,T)\) or \((S,t)\) | Local volatility function |
| \(C(K,T)\) | Call price surface |
| \(w(k,T)\) | Total implied variance |

---

## Assumptions

1. **Diffusion** — no jumps ([`merton-jump-diffusion.md`](merton-jump-diffusion)).
2. **Smooth** call surface in \((K,T)\).
3. **No arbitrage** in input prices.
4. **Continuous hedging** (theoretical).

---

## Intuition

```mermaid
flowchart TB
  MKT[Market option prices] --> C[Call surface C K,T]
  C --> DUP[Dupire formula]
  DUP --> LV[sigma_loc S,t]
  LV --> MC[Monte Carlo paths]
  LV --> PDE[PDE pricers]
```

Local vol **fits today** but typically **mis-predicts future smile** (sticky strike vs sticky delta debate).

---

## Numerical Implementation

> **PLANNED**

| Step | Method |
|------|--------|
| Build smooth surface | SVI ([`svi-volatility-surface.md`](svi-volatility-surface)) |
| Differentiate | Finite diff or analytic on SVI |
| Regularize | Tikhonov — raw Dupire is noisy |
| MC | Discretize with \(\sigma_{\mathrm{loc}}(S,t)\) |

See [`numerical-methods.md`](numerical-methods).

---

## Calibration

- Input: arbitrage-free IV surface
- Output: local vol grid on \((S,t)\)
- QC: negative local var cells → filter

---

## Data Requirements

- Clean European option chain
- Forward/discount curves
- Conventions documented

---

## Example (ILLUSTRATIVE / SYNTHETIC)

From flat BS vol 20%, local vol ≈ constant 20%.  
From skewed SVI slice, local vol ** rises ** at low strikes (typical equity pattern).

**Synthetic illustration** — not live calibration.

---

## Applications

- Exotic MC under smile-consistent diffusion
- Barrier option PDE
- Compare model-implied forward smile to SV models

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Surface → local vol | Research pipeline |
| MC engine | Path simulation |
| Validation | MC vs PDE vanillas |

Link [`../09-options/volatility-surface.md`](09-options/volatility-surface).

---

## Floppydisk Inputs

- PIT option chains
- Curve data

---

## Validation

- Reprice input vanillas
- Stability under surface bumps
- Compare forward smile to Heston ([`heston-model.md`](heston-model))

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Spiky local vol | Numerical differentiation noise |
| Negative local var | Calendar/butterfly arb in inputs |
| Wrong dynamics | Forward smile too flat vs market |
| Jumps | Model misspec |

---

## Model Risk

- **Local vol is not stochastic vol** — different hedge ratios.
- **Overfitting** smooth surface still hides liquidity gaps.

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Local vol engine | **PLANNED** |

---

## Related Models

| Model | Link |
|-------|------|
| SVI | [`svi-volatility-surface.md`](svi-volatility-surface) |
| Heston | [`heston-model.md`](heston-model) |
| Vol surface | [`../09-options/volatility-surface.md`](09-options/volatility-surface) |

---

## References

- Dupire, B. (1994). Pricing with a smile. *Risk*.
- Gatheral, J. *The Volatility Surface*.
- Derman, E., & Kani, I. (1994). Riding on a smile.
