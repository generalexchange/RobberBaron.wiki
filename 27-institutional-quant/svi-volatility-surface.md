# SVI Volatility Surface Parameterization

> **Attribution:** Academic models (Gatheral 2004)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`../09-options/volatility-surface.md`](09-options/volatility-surface), [`sabr-model.md`](sabr-model), [`dupire-local-volatility.md`](dupire-local-volatility)

---

## Executive Summary

**Stochastic Volatility Inspired (SVI)** parameterization expresses **total implied variance** as a function of **log-moneyness** with five parameters per slice, enabling **fast, arbitrage-aware** fitting of volatility smiles — often used as a **global surface** layer before local vol or SV simulation.

---

## Why It Matters

Raw IV quotes are noisy. SVI provides:

1. **Parsimonious** smile shapes per expiry.
2. **Explicit no-arbitrage** conditions (Gatheral & Jacquier).
3. **Industry standard** intermediate representation for surfaces.

---

## Historical Context

| Year | Contribution |
|------|--------------|
| 2004 | Gatheral — SVI raw parameterization |
| 2014 | Gatheral & Jacquier — arbitrage-free SVI |
| Today | Production surfaces at many desks + open-source libs |

---

## Mathematical Foundation

### Raw SVI (total variance)

Let \(k = \ln(K/F)\) be log-moneyness, \(w(k,T)\) total implied variance to expiry \(T\):

$$
w(k) = a + b \left( \rho (k - m) + \sqrt{(k-m)^2 + \sigma^2} \right)
$$

| Param | Role |
|-------|------|
| \(a\) | Overall variance level |
| \(b\) | Angle / wing slope |
| \(\rho\) | Skew |
| \(m\) | ATM translation |
| \(\sigma\) | Smoothness at vertex |

Implied vol: \(\sigma_{\mathrm{impl}}(k,T) = \sqrt{w(k,T)/T}\).

### No-arbitrage conditions (sketch)

For butterfly-free slices (conditions on \(a,b,\rho,\sigma,m\)):

- \(b \ge 0\)
- \(| \rho | < 1\)
- \(a + b \sigma \sqrt{1-\rho^2} \ge 0\)
- Plus **calendar** constraints across expiries for global surface

> **WARNING**  
> Per-slice arb-free ≠ global calendar arb-free. Joint calibration required.

---

## Variable Definitions

| Symbol | Meaning |
|--------|---------|
| \(w(k,T)\) | Total implied variance |
| \(k\) | Log-moneyness |
| \(a,b,\rho,m,\sigma\) | SVI parameters |
| \(F\) | Forward |

---

## Assumptions

1. **European** vanilla inputs.
2. **Smooth** interpolation between slices (method-dependent).
3. **Market quotes** reflect tradable mid (often false).

---

## Intuition

```mermaid
flowchart TB
  QUOTES[IV quotes per T] --> SVI[SVI fit per slice]
  SVI --> QC[Butterfly + calendar QC]
  QC --> SURF[Global surface]
  SURF --> DUP[Dupire local vol PLANNED]
  SURF --> MC[MC under SV PLANNED]
```

SVI is a **compression format** for smiles — not a claim about physical dynamics.

---

## Numerical Implementation

> **PLANNED**

1. Weighted least squares on \(w\) or \(\sigma_{\mathrm{impl}}\) (ATM weights higher).
2. Penalty terms for arbitrage violations.
3. Joint multi-expiry optimization for calendar consistency.
4. Export to [`dupire-local-volatility.md`](dupire-local-volatility) pipeline.

---

## Calibration

| Choice | Tradeoff |
|--------|----------|
| Slice-by-slice | Fast; calendar arb risk |
| Global SVI | Slower; cleaner |
| JW parameterization | Alternative stability (Gatheral) |

Link [`../09-options/calibration.md`](09-options/calibration).

---

## Data Requirements

- Option bid/ask by strike/expiry
- Forward curve, dividends
- PIT timestamp ([`temporal-correctness.md`](temporal-correctness))

---

## Example (ILLUSTRATIVE / SYNTHETIC)

\(T=1y\), \(a=0.04, b=0.1, \rho=-0.5, m=0, \sigma=0.2\).

Plot \(w(k)\) — smile with negative skew typical of equity indices.

**Synthetic** parameters.

---

## Applications

- Vol surface storage format
- Scenario shocks on SVI params
- Initial guess for SABR/Heston ([`sabr-model.md`](sabr-model), [`heston-model.md`](heston-model))

---

## Robber Baron Integration (PLANNED)

| Object | Fields |
|--------|--------|
| `SurfaceSlice` | \(T, a,b,\rho,m,\sigma\), QC flags |
| `Surface` | vector of slices + calendar checks |
| Shocks | bump \(\rho\), \(b\) for stress |

See [`../09-options/volatility-surface.md`](09-options/volatility-surface).

---

## Floppydisk Inputs

- PIT option chains
- Quality scores per quote

---

## Validation

- Butterfly density ≥ 0 numerical check
- Calendar: total variance monotone in \(T\) (per strike)
- Reprice ATM/OTM vs input

---

## Failure Modes

| Failure | Symptom |
|---------|---------|
| Illiquid wings | Wild SVI extrapolation |
| Overfit | Perfect fit, unstable Greeks |
| Calendar arb | Negative forward variance |
| Stale forwards | Skew inversion artifacts |

---

## Model Risk

- **Extrapolation** beyond quoted strikes untrusted.
- **Intraday** surface drift not modeled in static fit.
- **Jumps** not captured — combine with [`merton-jump-diffusion.md`](merton-jump-diffusion).

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| SVI fitter | **PLANNED** |

---

## Related Models

| Model | Link |
|-------|------|
| Dupire | [`dupire-local-volatility.md`](dupire-local-volatility) |
| SABR | [`sabr-model.md`](sabr-model) |
| Vol surface | [`../09-options/volatility-surface.md`](09-options/volatility-surface) |

---

## References

- Gatheral, J. (2004). A parsimonious arbitrage-free implied volatility parameterization.
- Gatheral, J., & Jacquier, A. (2014). Arbitrage-free SVI volatility surfaces.
- Robber Baron: [`formula-index.md`](formula-index)
