# Credit Portfolio Models

> **Attribution:** Academic (Vasicek 1987 one-factor; Li 2000 copula); institutional practice  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`../27-institutional-quant/li-gaussian-copula.md`](27-institutional-quant/li-gaussian-copula), [`reduced-form-credit-models.md`](reduced-form-credit-models), [`cds-pricing-mechanics.md`](cds-pricing-mechanics), [`../12-risk/tail-risk.md`](12-risk/tail-risk)

---

## Executive Summary

Credit portfolio models combine **single-name default probabilities** with **dependence** to produce **portfolio loss distributions**. The **one-factor latent variable model** (Vasicek/Gordy) and **Gaussian copula** ([`li-gaussian-copula.md`](27-institutional-quant/li-gaussian-copula)) are canonical templates. **Expected loss** decomposes as \(\mathrm{EL} = \mathrm{PD} \times \mathrm{LGD} \times \mathrm{EAD}\) at name level; **tail risk** requires joint default modeling.

> **WARNING**  
> Gaussian dependence **understates tail risk** — 2008 demonstrated correlation model risk. This page is **literacy**, not endorsement.

---

## Why It Matters

1. **Regulatory capital** (historical IRB) used ASRF / one-factor formulas.
2. **CDO/tranche** pricing relied on copula correlation ([`cds-pricing-mechanics.md`](cds-pricing-mechanics)).
3. **Concentration risk** invisible in name-by-name EL summation.
4. **Stress testing** requires correlation shocks ([`../12-risk/stress-testing.md`](12-risk/stress-testing)).

---

## Historical Context

| Year | Work |
|------|------|
| 1987 | Vasicek — loan portfolio loss |
| 2000 | Li — Gaussian copula for CDOs |
| 2004 | Basel II IRB ASRF |
| 2007–2009 | Correlation blow-up, tranche losses |
| Post-crisis | Reduced Gaussian reliance; bottom-up stress |

---

## Mathematical Foundation

### Name-level expected loss

For exposure \( \mathrm{EAD}_i \), probability of default \( \mathrm{PD}_i \), loss given default \( \mathrm{LGD}_i \):

$$
\mathrm{EL}_i = \mathrm{PD}_i \times \mathrm{LGD}_i \times \mathrm{EAD}_i
$$

Portfolio **expected loss** (independent sum):

$$
\mathrm{EL}_{\mathrm{port}} = \sum_i \mathrm{EL}_i
$$

**Expected loss is not capital** — ignores unexpected loss / tail.

### One-factor latent variable model

For name \(i\), latent asset return:

$$
Y_i = \sqrt{\rho}\, Z + \sqrt{1-\rho}\, \varepsilon_i
$$

| Symbol | Meaning |
|--------|---------|
| \(Z\) | Systematic factor (standard normal) |
| \(\varepsilon_i\) | Idiosyncratic noise |
| \(\rho\) | Asset correlation (0–1) |

Default indicator at horizon:

$$
D_i = \mathbf{1}\{Y_i \leq \Phi^{-1}(\mathrm{PD}_i)\}
$$

Conditional on \(Z = z\):

$$
\mathrm{PD}_i(z) = \Phi\left(\frac{\Phi^{-1}(\mathrm{PD}_i) - \sqrt{\rho}\, z}{\sqrt{1-\rho}}\right)
$$

### Portfolio loss

$$
L = \sum_{i=1}^n w_i \,\mathrm{LGD}_i \,\mathrm{EAD}_i \, D_i
$$

where \(w_i\) are weights (often \(w_i = 1/n\) for homogeneous pool).

### Vasicek asymptotic loss distribution (homogeneous pool sketch)

As \(n \to \infty\), loss fraction given \(Z\):

$$
\ell(Z) = \Phi\left(\frac{\Phi^{-1}(p) - \sqrt{\rho}\, Z}{\sqrt{1-\rho}}\right)
$$

where \(p\) is uniform PD, LGD constant.

Unconditional loss CDF via integration over \(Z\):

$$
\mathbb{P}(L \leq x) = \int_{-\infty}^{\infty} \mathbf{1}\{\ell(z) \leq x\} \,\phi(z)\, dz
$$

```mermaid
flowchart TB
  PD[Single-name PD LGD EAD] --> EL[Expected loss sum]
  PD --> LAT[Latent Y_i]
  RHO[Correlation rho] --> LAT
  Z[Systematic Z] --> LAT
  LAT --> DI[Default indicators D_i]
  DI --> LOSS[Portfolio loss L]
  LOSS --> TAIL[Tail quantiles UL]
  LOSS --> TR[Tranche payoffs]
```

### Gaussian copula (Li framework)

Link to [`li-gaussian-copula.md`](27-institutional-quant/li-gaussian-copula):

Default times \(\tau_i\) from marginals \(S_i(t)\) and copula:

$$
\mathbb{P}(\tau_1 > t_1, \ldots, \tau_n > t_n) = \Phi_\rho(\Phi^{-1}(S_1(t_1)), \ldots)
$$

**Limitations (critical):**

| Limitation | Consequence |
|------------|-------------|
| Gaussian tail dependence | Joint extreme defaults understated |
| Static \(\rho\) | Correlation rises in crisis |
| Homogeneous pool | Hides name heterogeneity |
| Base correlation | Non-unique, arbitrage potential |
| Marginal misspec | CDS ≠ real-world PD |

### Tail dependence

**Tail dependence coefficient** (lower tail sketch for bivariate copula):

$$
\lambda_L = \lim_{u \to 0} \mathbb{P}(U_2 \leq u \mid U_1 \leq u)
$$

Gaussian copula: \(\lambda_L = 0\) — **no joint tail mass** in limit.

**t-copula**, **Archimedean** (Clayton) — higher tail dependence (**RESEARCH** alternatives).

Link: [`../12-risk/tail-risk.md`](12-risk/tail-risk).

---

## Variable Definitions

| Symbol | Description |
|--------|-------------|
| \(\mathrm{PD}_i\) | Probability of default |
| \(\mathrm{LGD}_i\) | Loss given default |
| \(\mathrm{EAD}_i\) | Exposure at default |
| \(\rho\) | Asset or default correlation |
| \(Z\) | Common systematic factor |
| \(L\) | Portfolio loss |
| \(\lambda_L\) | Lower tail dependence |

---

## Assumptions

1. **Single period** horizon for rating-style PD.
2. **Fixed LGD** — stochastic recovery omitted unless extended.
3. **Known marginals** from CDS or internal ratings.
4. **Factor model** captures all dependence (misses sector/network effects).

---

## Intuition

- **EL:** average loss — priced into spreads.
- **Unexpected loss (UL):** volatility of loss around EL — capital territory.
- **Low \(\rho\):** idiosyncratic defaults diversify.
- **High \(\rho\):** systemic wave wipes simultaneous names.
- **Copula choice:** same marginals, different tail — **critical for tranches**.

---

## Numerical Implementation

> **PLANNED** / education

| Technique | Use |
|-----------|-----|
| Monte Carlo | Simulate \(Z, \varepsilon_i\), defaults |
| Large pool analytic | Vasicek formula for homogeneous |
| Recursion (CreditRisk+) | Poisson shock model (**EXTERNAL REFERENCE**) |
| t-copula MC | Tail stress comparison |

See [`../11-monte-carlo/`](11-monte-carlo/).

---

## Calibration

- **Marginals:** CDS-implied PD or internal rating PD
- **Correlation:** historical default correlation, equity correlation proxy, tranche-implied \(\rho\)
- **LGD:** historical recovery studies, regulatory floors

---

## Data Requirements

- Single-name PD/LGD/EAD
- CDS index composition
- Historical default correlation
- Tranche prices (historical research)

---

## Example (ILLUSTRATIVE / SYNTHETIC)

100-name homogeneous pool, \(\mathrm{PD} = 2\%\), \(\mathrm{LGD} = 60\%\), \(\rho = 0.01\) vs \(\rho = 0.30\):

| Metric | \(\rho = 0.01\) | \(\rho = 0.30\) |
|--------|-----------------|-----------------|
| EL | 1.2% of pool | 1.2% of pool |
| 99th loss | ~moderate | ~much higher |

Same EL, different tail — **correlation drives tranche economics**.

**Synthetic illustration.**

---

## Applications

- Portfolio credit VaR / stress ([`../12-risk/var.md`](12-risk/var))
- Historical CDO tranche analysis (education)
- Concentration limits
- Comparison structural vs reduced-form at portfolio level

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Portfolio credit sim | One-factor MC + copula stress |
| Crisis library | Correlation shock scenarios |
| **NOT** | Live tranche pricer |

Cross-link structural: [`../27-institutional-quant/merton-structural-credit.md`](27-institutional-quant/merton-structural-credit).

---

## Floppydisk Inputs

- Default history databases
- CDS index annexes
- Recovery studies

---

## Validation

- EL matches sum of name ELs
- \(\rho \to 0\) recovers binomial diversification
- \(\rho \to 1\) approaches single-factor perfect correlation
- Stress \(\rho \to 1\) for crisis replay

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Gaussian tail | Underestimated senior tranche risk |
| Implied \(\rho\) | Circular calibration to tranche |
| PD horizon mix | 1y PD on 5y instrument |
| Concentration | Single-name limits ignored |
| Feedback | Default correlation endogenous |

---

## Model Risk

| Risk | Lesson from 2008 |
|------|------------------|
| Copula misspec | **Severe** |
| Mark-to-model tranches | Liquidity freeze |
| Rating correlation | Agency model risk |

See [`../27-institutional-quant/li-gaussian-copula.md`](27-institutional-quant/li-gaussian-copula), [`../15-model-validation/stress-testing.md`](15-model-validation/stress-testing).

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Portfolio credit engine | **PLANNED** / research |
| Gaussian tranche pricer | **NOT PLANNED** |

---

## Related Models

| Model | Link |
|-------|------|
| Li Gaussian copula | [`../27-institutional-quant/li-gaussian-copula.md`](27-institutional-quant/li-gaussian-copula) |
| Reduced-form | [`reduced-form-credit-models.md`](reduced-form-credit-models) |
| CDS mechanics | [`cds-pricing-mechanics.md`](cds-pricing-mechanics) |
| Merton structural | [`../27-institutional-quant/merton-structural-credit.md`](27-institutional-quant/merton-structural-credit) |
| Tail risk | [`../12-risk/tail-risk.md`](12-risk/tail-risk) |

---

## References

- Vasicek, O. (1987). Probability of loss on loan portfolio.
- Li, D. X. (2000). On default correlation. *Journal of Fixed Income*.
- Gordy, M. (2003). A risk-factor model foundation for ratings-based bank capital rules.
- McNeil, Frey, & Embrechts. *Quantitative Risk Management*.
