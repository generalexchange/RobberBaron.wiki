# Reduced-Form Credit Models

> **Attribution:** Academic (Jarrow–Turnbull, Duffie–Singleton, etc.); institutional practice  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`../27-institutional-quant/merton-structural-credit.md`](27-institutional-quant/merton-structural-credit), [`cds-pricing-mechanics.md`](cds-pricing-mechanics), [`credit-portfolio-models.md`](credit-portfolio-models), [`../12-risk/model-risk.md`](12-risk/model-risk)

---

## Executive Summary

**Reduced-form (intensity-based)** credit models treat default as a **jump event** driven by an exogenous **hazard rate** \(\lambda(t)\), without modeling the firm's balance sheet directly. **Survival probability** to time \(T\):

$$
S(T) = \exp\left(-\int_0^T \lambda(u)\, du\right)
$$

Recovery conventions (fraction of par, market-standard ISDA) link default to **loss given default (LGD)**. Reduced-form models are the workhorse for **CDS pricing** and portfolio credit risk.

> **CONCEPTUAL**  
> Complements structural models in [`merton-structural-credit.md`](27-institutional-quant/merton-structural-credit); neither is a Robber Baron implementation today.

---

## Why It Matters

1. **CDS curves** are calibrated as hazard/implied survival functions.
2. **Tractability:** default as Poisson-type event enables closed-form CDS PV.
3. **Portfolio models** ([`credit-portfolio-models.md`](credit-portfolio-models)) layer correlation on marginals.
4. **XVA** uses survival curves for counterparty default ([`xva-decomposition.md`](xva-decomposition)).

---

## Historical Context

| Era | Development |
|-----|-------------|
| 1974 | Merton structural model (contrast) |
| 1995+ | Jarrow–Turnbull reduced-form |
| 1999 | Duffie–Singleton recovery of market value |
| 2000s | CDS market growth; hazard bootstrap standard |
| 2009+ | ISDA Big Bang; upfront CDS; standardized recovery |

---

## Mathematical Foundation

### Hazard rate and survival

Let \(\tau\) be default time. **Hazard rate** \(\lambda(t) \geq 0\):

$$
\mathbb{P}(\tau > T \mid \tau > t) = \exp\left(-\int_t^T \lambda(u)\, du\right)
$$

**Unconditional survival** (from 0):

$$
S(T) = \mathbb{P}(\tau > T) = \exp\left(-\int_0^T \lambda(u)\, du\right)
$$

**Default density**:

$$
f(T) = \lambda(T) S(T)
$$

### Defaultable zero-coupon bond (sketch)

With **fractional recovery of par** \(R\) (paid at default):

$$
P_{\mathrm{dflt}}(0,T) = P(0,T) \left( R \int_0^T \lambda(u) S(u) \frac{P(0,u)}{P(0,T)} du + S(T) \right)
$$

(simplified; recovery timing conventions matter).

### Duffie–Singleton recovery of market value

Recovery fraction \(R\) of **pre-default market value** — alters discount spread formulation:

$$
P_{\mathrm{dflt}}(0,T) = P(0,T) \exp\left(-\int_0^T (1-R)\lambda(u)\, du\right)
$$

### CDS implied hazard (flat hazard sketch)

If \(\lambda\) constant, CDS spread \(s\) approximates:

$$
s \approx (1-R)\,\lambda
$$

for premium leg in continuous-time approximation — **use ISDA standard model for production**.

### Inhomogeneous Poisson default

Number of defaults in \([0,t]\) with intensity \(\lambda\) — single name is **first jump** of Poisson process with rate \(\lambda(t)\).

```mermaid
flowchart TB
  LAM[Hazard rate lambda t] --> INT[Integral lambda du]
  INT --> SURV[Survival S T]
  SURV --> DEF[Default density f T]
  R[Recovery R] --> LOSS[LGD = 1 - R]
  DEF --> CDS[CDS legs]
  LOSS --> CDS
```

### Stochastic credit spread models

Extend \(\lambda_t\) to follow CIR, Cox process with stochastic intensity — **PLANNED** advanced topic:

$$
d\lambda_t = \kappa(\theta - \lambda_t)\, dt + \sigma \sqrt{\lambda_t}\, dW_t
$$

---

## Recovery Conventions

| Convention | Description | Notes |
|------------|-------------|-------|
| **Fractional recovery of par (FRP)** | Recovery = \(R \times\) notional | Common in CDS analytics |
| **Fractional recovery of market value (FRMV)** | Recovery = \(R \times\) pre-default PV | Duffie–Singleton |
| **Fixed recovery (ISDA)** | Standardized \(R = 40\%\) for senior unsecured | **EXTERNAL REFERENCE** — post-Big Bang |
| **Recovery of face** | Bond-centric | Link to restructuring events |

> **WARNING**  
> Recovery is **assumption**, not observable at inception. Restructuring events create **model risk**.

---

## Variable Definitions

| Symbol | Description |
|--------|-------------|
| \(\lambda(t)\) | Hazard rate (default intensity) |
| \(S(T)\) | Survival probability to \(T\) |
| \(\tau\) | Default time |
| \(R\) | Recovery rate (fraction) |
| \(\mathrm{LGD}\) | Loss given default \(= 1 - R\) |
| \(s\) | CDS spread |
| \(P(0,T)\) | Risk-free discount factor |

---

## Assumptions

1. **Exogenous default** — no feedback from equity/debt dynamics (vs structural).
2. **Markov intensity** (unless extended to stochastic \(\lambda\)).
3. **Recovery known or fixed** at pricing — uncertain recovery adds spread risk.
4. **No-arbitrage** between bond and CDS via **CDS-bond basis** (often non-zero).

---

## Intuition

- **Hazard rate:** instantaneous conditional default probability — like mortality rate.
- **Survival:** exponential decay of creditworthiness; integrated hazard is cumulative hazard.
- **Recovery:** split between protection buyer/seller at default — drives upfront on CDS.
- **Reduced-form vs structural:** reduced-form fits market quotes; structural links to leverage.

Compare [`merton-structural-credit.md`](27-institutional-quant/merton-structural-credit):

| Aspect | Structural | Reduced-form |
|--------|------------|--------------|
| Default driver | Asset value vs barrier | Intensity process |
| Calibration | Equity vol, debt | CDS spreads |
| Portfolio | Harder | Copula on \(\tau_i\) |

---

## Bootstrapping Hazard from CDS (PLANNED)

| Step | Action |
|------|--------|
| 1 | Input CDS spreads / upfronts at standard tenors |
| 2 | Assume piecewise constant \(\lambda_i\) on \([T_{i-1}, T_i]\) |
| 3 | Sequential solve: reprice CDS\(_i\) with prior segments |
| 4 | Output survival curve \(S(T)\) |

Use ISDA Standard Model conventions (**EXTERNAL REFERENCE**).

---

## Numerical Implementation

> **PLANNED**

| Task | Method |
|------|--------|
| Hazard bootstrap | Sequential root-finding per tenor |
| Defaultable bond | Quadrature on default time |
| Stochastic intensity | Monte Carlo on \(\lambda_t\) |

---

## Data Requirements

- CDS quotes (spread or upfront + running)
- Recovery assumptions (ISDA standard or implied)
- Risk-free discount curve (OIS)
- Restructuring event history for validation

---

## Example (ILLUSTRATIVE / SYNTHETIC)

Flat hazard \(\lambda = 2\%\), \(R = 40\%\), \(\mathrm{LGD} = 60\%\).

5y survival: \(S(5) = e^{-0.02 \times 5} \approx 0.905\).

Approximate par spread: \(s \approx 0.60 \times 0.02 = 120\)bp (continuous-time sketch; ISDA differs).

**Not** a credit recommendation.

---

## Applications

- CDS and index pricing ([`cds-pricing-mechanics.md`](cds-pricing-mechanics))
- CVA on counterparty ([`xva-decomposition.md`](xva-decomposition))
- Portfolio loss ([`credit-portfolio-models.md`](credit-portfolio-models))
- Bond-CDS basis analysis

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Credit curve | Hazard bootstrap from CDS |
| Survival store | PIT \(S(T)\) per name |
| Link to XVA | Counterparty curves |

---

## Floppydisk Inputs

- CDS market data (licensed)
- ISDA determinations on credit events
- OIS curves

---

## Validation

- Reprice CDS to market at bootstrap pillars
- Survival monotonicity \(S(T_2) < S(T_1)\) for \(T_2 > T_1\)
- Compare implied PD to historical default rates (caution: risk-neutral ≠ real-world)

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Negative hazard | Bad quotes or interpolation |
| Recovery cliff | Restructuring vs assumption |
| RN vs RW mix | Using \(\mathbb{Q}\) PD for capital |
| Liquidity | CDS spread ≠ pure credit |
| Jump at maturity | Discrete coupon effects unmodeled |

---

## Model Risk

- **Intensity misspec** in stress (correlated downgrades).
- **Recovery correlation** with default not captured in fixed \(R\).
- **Structural linkage** ignored — equity-CDS divergence.

See [`../12-risk/model-risk.md`](12-risk/model-risk).

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Hazard bootstrap | **PLANNED** |
| Stochastic intensity | **RESEARCH** |

---

## Related Models

| Model | Link |
|-------|------|
| Merton structural | [`../27-institutional-quant/merton-structural-credit.md`](27-institutional-quant/merton-structural-credit) |
| CDS mechanics | [`cds-pricing-mechanics.md`](cds-pricing-mechanics) |
| Portfolio credit | [`credit-portfolio-models.md`](credit-portfolio-models) |
| Li Gaussian copula | [`../27-institutional-quant/li-gaussian-copula.md`](27-institutional-quant/li-gaussian-copula) |

---

## References

- Jarrow, R., & Turnbull, S. (1995). Pricing derivatives on financial securities subject to credit risk.
- Duffie, D., & Singleton, K. (1999). Modeling term structures of defaultable bonds.
- O'Kane, D. *Modelling Single-name and Multi-name Credit Derivatives*.
- ISDA CDS Standard Model (**EXTERNAL REFERENCE**).
