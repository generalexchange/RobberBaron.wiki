# SABR Model

> **Attribution:** Academic models (Hagan et al. 2002)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`../09-options/volatility-smile.md`](09-options/volatility-smile), [`heston-model.md`](heston-model), [`svi-volatility-surface.md`](svi-volatility-surface)

---

## Executive Summary

The **SABR (Stochastic Alpha, Beta, Rho)** model specifies **forward** dynamics with **stochastic volatility** and a **CEV-type backbone**, widely used for **interpolating/extrapolating implied volatility smiles** in rates and equity markets via **Hagan's asymptotic formula**.

---

## Why It Matters

Desks need **fast smile fits** per expiry slice. SABR provides:

1. **Four parameters** \((\alpha, \beta, \rho, \nu)\) with intuitive roles.
2. **Closed-form asymptotic IV** (Hagan formula) for calibration speed.
3. Industry standard for **rates vol cubes** (with conventions caveats).

---

## Historical Context

| Year | Event |
|------|-------|
| 2002 | Hagan et al., *Wilmott* — SABR formula |
| 2000s+ | Default smile engine for swaptions/caps |
| Today | Coexists with SVI global fits |

---

## Mathematical Foundation

### Forward SDE (under forward measure)

$$
dF_t = \sigma_t F_t^\beta \, dW_1
$$

$$
d\sigma_t = \nu \sigma_t \, dW_2
$$

$$
dW_1 dW_2 = \rho \, dt
$$

| Parameter | Role |
|-----------|------|
| \(\alpha\) | Initial vol level |
| \(\beta\) | CEV backbone (0=normal, 1=lognormal) |
| \(\rho\) | Forward-vol correlation (skew) |
| \(\nu\) | Vol-of-vol |

### Hagan implied volatility (sketch)

Asymptotic expansion yields \(\sigma_{\mathrm{impl}}(K, F, T, \alpha, \beta, \rho, \nu)\) — lengthy closed form in original paper; implementations must handle **numerical stability** near ATM and small \(T\).

---

## Variable Definitions

| Symbol | Meaning |
|--------|---------|
| \(F_t\) | Forward price / rate |
| \(\sigma_t\) | Stochastic volatility |
| \(\alpha, \beta, \rho, \nu\) | SABR parameters |
| \(K\) | Strike |

---

## Assumptions

1. **Asymptotic formula** accurate for moderate \(\nu\), not all regimes.
2. **Fixed parameters** per expiry slice (standard desk practice).
3. **Positive forward** for \(\beta < 1\) log conventions; **shifted SABR** for negative rates era.

> **RESEARCH NOTE**  
> **Shifted SABR** adds shift \(s\): \(F+s\) — required for negative rates history.

---

## Intuition

```mermaid
flowchart LR
  F[Forward F] --> SMILE[Smile slice per T]
  ALPHA[alpha vol level] --> SMILE
  BETA[beta backbone] --> SMILE
  RHO[rho skew] --> SMILE
  NU[nu vol-of-vol] --> SMILE
  SMILE --> CUBE[Vol cube]
```

- **\(\rho < 0\)** → downward skew in equity-like conventions.
- **High \(\nu\)** → smile curvature (wings).

---

## Numerical Implementation

> **PLANNED**

1. Calibrate \((\alpha, \rho, \nu)\) per expiry; fix \(\beta\) (often 0.5 or 1).
2. Use Hagan formula for IV; refine with MC for verification.
3. **Arbitrage-free projection** may require SVI overlay ([`svi-volatility-surface.md`](svi-volatility-surface)).

---

## Calibration

| Practice | Detail |
|----------|--------|
| Fix \(\beta\) | Reduces instability |
| ATM fit | Pin \(\alpha\) to ATM vol |
| Wings | \(\nu, \rho\) trade off |
| Global vs slice | Per-expiry SABR vs joint SVI |

See [`../09-options/calibration.md`](09-options/calibration).

---

## Data Requirements

- Market swaption/cap or equity option quotes by expiry/strike
- Forward curve alignment
- Day count / strike conventions

---

## Example (ILLUSTRATIVE / SYNTHETIC)

Equity slice: \(F=100\), \(T=0.5y\), \(\alpha=0.3\), \(\beta=1\), \(\rho=-0.4\), \(\nu=0.6\).

Generate IV smile — downward skew, rising wings.

**Synthetic** — not market calibration.

---

## Applications

- Rates exotics desk smile building
- Equity index smile slices
- Risk report greek bump scenarios

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Smile calibrator | SABR per slice |
| Surface merger | Combine slices → arbitrage QC |
| MC | Simulate under SABR for exotics (**RESEARCH**) |

---

## Floppydisk Inputs

- PIT option quotes
- Forward/discount curves

---

## Validation

- Compare Hagan vs MC European prices
- Butterfly arbitrage scan on fitted IV
- Parameter stability day-over-day

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Negative density | Bad wing extrapolation |
| Formula breakdown | Small \(T\), extreme \(\nu\) |
| Wrong \(\beta\) | Misfit backbone |
| Non-shifted negative F | Rates era misspec |

---

## Model Risk

- **Asymptotic formula error** in wings.
- **Parameter instability** across days.
- **Not a global arbitrage-free surface** alone.

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| SABR calibrator | **PLANNED** |

---

## Related Models

| Model | Link |
|-------|------|
| Heston | [`heston-model.md`](heston-model) |
| SVI | [`svi-volatility-surface.md`](svi-volatility-surface) |
| Vol smile | [`../09-options/volatility-smile.md`](09-options/volatility-smile) |

---

## References

- Hagan, P. S., et al. (2002). Managing smile risk.
- Antonov, A., Konikov, M., & Spector, M. — SABR extensions (verify in [`../24-references/`](24-references/)).
