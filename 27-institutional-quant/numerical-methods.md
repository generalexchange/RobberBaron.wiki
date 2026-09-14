# Numerical Methods for Quantitative Finance

> **Attribution:** Academic models; Used by institutions  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`../11-monte-carlo/`](11-monte-carlo/), [`heston-model.md`](heston-model), [`dupire-local-volatility.md`](dupire-local-volatility), [`optimization-quant-finance.md`](optimization-quant-finance)

---

## Executive Summary

Institutional quant engines combine **Monte Carlo**, **PDE/finite difference**, **FFT transform methods**, **numerical integration**, and **convex optimization**. Robber Baron **PLANNED** numerics must prioritize **stability, reproducibility, and documented conventions** over exotic schemes.

---

## Why It Matters

Most model failures are **numerical**, not conceptual:

1. Euler blows up Heston variance ([`heston-model.md`](heston-model)).
2. Raw Dupire differentiation amplifies noise ([`dupire-local-volatility.md`](dupire-local-volatility)).
3. QP fails on ill-conditioned covariances ([`optimization-quant-finance.md`](optimization-quant-finance)).
4. MC standard errors hide **bias** from discretization.

---

## Historical Context

| Domain | Methods |
|--------|---------|
| Options PDE | Crank–Nicolson, ADI, LCP for Americans |
| MC variance reduction | Antithetic, control variates, QMC |
| Transform | Carr–Madan FFT for affine models |
| Optimization | Interior-point for QP/SOCP at scale |

Open-source: QuantLib, SciPy, JAX — **EXTERNAL REFERENCE** ([`../22-open-source/quantlib.md`](22-open-source/quantlib)).

---

## Mathematical Foundation

### Monte Carlo (generic)

Estimate \(\mathbb{E}[f(X)] \approx \frac{1}{N}\sum_{i=1}^N f(X^{(i)})\).

Standard error: \(\mathrm{SE} \propto 1/\sqrt{N}\).

**Euler–Maruyama** (SDE):

$$
X_{t+\Delta t} = X_t + \mu(X_t,t)\Delta t + \sigma(X_t,t)\sqrt{\Delta t}\, Z
$$

**Milstein** improves strong convergence for diagonal diffusion.

### Finite difference (Black–Scholes PDE sketch)

$$
\frac{\partial V}{\partial t} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} + (r-q)S\frac{\partial V}{\partial S} - rV = 0
$$

Crank–Nicolson: implicit + explicit average, second-order in \(\Delta t\).

### FFT option pricing (Carr–Madan sketch)

$$
C(k) = e^{-\alpha k} \frac{1}{\pi} \int_0^\infty e^{-ivk} \psi(v) \, dv
$$

Discretize via FFT on log-strike grid — fast for Heston/Bates CF.

### Numerical linear algebra

- **Cholesky** of \(\Sigma\) for correlated shocks
- **Regularization** \(\Sigma + \epsilon I\)
- **Sparse** solvers for large PDE grids

---

## Variable Definitions

| Term | Meaning |
|------|---------|
| \(N\) | MC paths |
| \(\Delta t\) | Time step |
| Strong vs weak error | Path vs expectation convergence |
| CFL condition | Stability limit for explicit PDE schemes |

---

## Assumptions

1. **Discretization** introduces bias — document chosen scheme.
2. **RNG quality** matters for reproducibility ([`../15-model-validation/reproducibility.md`](15-model-validation/reproducibility)).
3. **Floating point** — watch catastrophic cancellation in Dupire.

---

## Intuition

```mermaid
flowchart TB
  MODEL[Continuous model SDE/PDE] --> DISC[Discretization]
  DISC --> MC[Monte Carlo]
  DISC --> PDE[Finite difference]
  DISC --> FFT[Transform methods]
  MC --> EST[Estimate + SE]
  PDE --> EST
  FFT --> EST
  EST --> QC[Convergence checks]
```

**Bias-variance tradeoff:** finer grids reduce bias, increase cost.

---

## Numerical Implementation

> **PLANNED** — Robber Baron numerics layer sketch

| Component | Default intent |
|-----------|----------------|
| RNG | Seeded, versioned streams |
| SDE | QE for Heston; exact OU steps |
| PDE | CN for vanilla sanity checks |
| FFT | Carr–Madan for affine models |
| Optimizer | OSQP for QP ([`optimization-quant-finance.md`](optimization-quant-finance)) |

**Convergence protocol:**

1. Halve \(\Delta t\) / double \(N\) until price change < tolerance.
2. Log grid parameters in research artifacts.

---

## Calibration

Numerics **calibrate** to **reference solutions**:

- BS analytic vs MC/PDE agreement
- Heston FFT vs MC
- QP KKT residuals

---

## Data Requirements

N/A directly — numerics consume model parameters from market data via Floppydisk.

---

## Example (ILLUSTRATIVE / SYNTHETIC)

European call: MC with \(N=10^5\), \(\Delta t = 1/252\), GBM.

Compare to Black–Scholes analytic — report price diff and SE.

**Not** a performance benchmark claim.

---

## Applications

- All pricing models in Section 27
- VaR simulation ([`../12-risk/`](12-risk/))
- Backtest path generation ([`../11-monte-carlo/`](11-monte-carlo/))

---

## Robber Baron Integration (PLANNED)

| Layer | Role |
|-------|------|
| `numerics` crate/module | Schemes, tolerances, seeds |
| Validation harness | Golden tests vs analytic |
| Research logs | Grid settings per run |

ADR alignment: Python orchestration, Rust hot paths (**PLANNED** — [`../01-architecture/python-rust-coreml.md`](01-architecture/python-rust-coreml)).

---

## Floppydisk Inputs

None direct — indirect via calibrated models.

---

## Validation

| Check | Target |
|-------|--------|
| MC vs analytic | < 2 SE for vanillas |
| Grid convergence | Monotonic error decrease |
| Reproducibility | Same seed → same result |
| Parallel RNG | No correlation across streams |

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Negative variance | Euler on CIR/Heston |
| Oscillatory PDE | Wrong boundary / scheme |
| FFT aliasing | Insufficient domain |
| QP failure | Indefinite \(\Sigma\) |

---

## Model Risk

- **Wrong scheme** → biased greeks and hedges.
- **Overconfident MC SE** — ignores discretization bias.
- **Silent fallback** to coarse grids — document all tolerances.

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Numerics library | **PLANNED** |

---

## Related Models

| Topic | Link |
|-------|------|
| Monte Carlo | [`../11-monte-carlo/monte-carlo-overview.md`](11-monte-carlo/monte-carlo-overview) |
| Heston | [`heston-model.md`](heston-model) |
| Optimization | [`optimization-quant-finance.md`](optimization-quant-finance) |

---

## References

- Glasserman, P. *Monte Carlo Methods in Financial Engineering*.
- Seydel, R. *Tools for Computational Finance*.
- Robber Baron: [`../22-open-source/quantlib.md`](22-open-source/quantlib)
