# Li Gaussian Copula (CDO / Credit Correlation)

> **Attribution:** Academic models (Li 2000); Used by institutions  
> **Status:** CONCEPTUAL — historical institutional methodology  
> **Brand:** Robber Baron  
> **Cross-links:** [`../12-risk/`](12-risk/), [`merton-structural-credit.md`](merton-structural-credit), [`../15-model-validation/stress-testing.md`](15-model-validation/stress-testing)

---

## Executive Summary

David **Li's Gaussian copula model** (2000) became a **widely used industry template** for pricing **collateralized debt obligations (CDOs)** and tranches by linking individual default events through a **common latent factor** with **Gaussian copula** dependence. The 2008 financial crisis exposed **correlation misspecification**, **tail dependence**, and **ratings/model risk** — making this model essential **history**, not a Robber Baron implementation target.

> **WARNING**  
> This page documents a **failed-in-crisis** methodology for learning. It is **not** a recommendation to use Gaussian copula for live risk.

---

## Why It Matters

Understanding Li's model teaches:

1. How **correlation parameters** became tradeable scalars (\(\rho\)).
2. How **tail risk** hides in copula assumptions.
3. Why **model risk governance** matters ([`../15-model-validation/`](15-model-validation/)).

Robber Baron includes this under **institutional literacy** and **stress case studies**.

---

## Historical Context

| Year | Event |
|------|-------|
| 2000 | Li, *Journal of Fixed Income* — copula approach |
| 2000s | Industry adoption for synthetic CDO tranche pricing |
| 2007–2009 | Correlation blow-ups, mark-to-model failures |
| Post-crisis | Shift toward bottom-up, better stress, reduced Gaussian reliance |

---

## Mathematical Foundation

### Single-name default time

For name \(i\), default time \(\tau_i\) from survival curve \(S_i(t)\):

$$
\tau_i = S_i^{-1}(U_i), \quad U_i = \Phi(Y_i)
$$

where \(Y_i\) is standard normal.

### One-factor Gaussian copula

Latent variable:

$$
Y_i = \sqrt{\rho} \, Z + \sqrt{1-\rho} \, \varepsilon_i
$$

| Symbol | Meaning |
|--------|---------|
| \(Z\) | Common systematic factor |
| \(\varepsilon_i\) | Idiosyncratic normal noise |
| \(\rho\) | Asset correlation parameter |

Default indicator at horizon \(T\):

$$
D_i(T) = \mathbf{1}\{\tau_i \le T\}
$$

### Portfolio loss

$$
L = \sum_{i=1}^n w_i D_i(T)
$$

Tranche \([A, D]\) payoff on portfolio loss fraction.

### Gaussian copula joint survival (sketch)

$$
\mathbb{P}(\tau_1 > t_1, \ldots, \tau_n > t_n) = \Phi_\rho(\Phi^{-1}(S_1(t_1)), \ldots, \Phi^{-1}(S_n(t_n)))
$$

with correlation matrix implied by factor structure.

---

## Variable Definitions

| Variable | Description |
|----------|-------------|
| \(S_i(t)\) | Marginal survival / credit curve |
| \(\rho\) | Base correlation (homogeneous pool) or correlation surface |
| \(w_i\) | Notional weights |
| Tranche attachment \(A\), detachment \(D\) | Loss layer |

---

## Assumptions

1. **Gaussian copula** — **no tail dependence** beyond Gaussian.
2. **Static correlation** \(\rho\) within horizon.
3. **Known marginal** default probabilities from CDS or ratings mapping.
4. **Homogeneous large pool** approximations in some implementations.

---

## Intuition

```mermaid
flowchart TB
  MARG[Marginal default probs S_i] --> COP[Gaussian copula]
  RHO[Correlation rho] --> COP
  COP --> LOSS[Portfolio loss distribution]
  LOSS --> TR[Tranche payoff]
```

**Low \(\rho\):** defaults idiosyncratic → senior tranches appear safe.  
**High \(\rho\):** systemic defaults → equity/mezz wipe, senior threatened.

Crisis lesson: **realized correlation** was not stable; **tail events** clustered beyond Gaussian prediction.

---

## Numerical Implementation

> **NOT PLANNED** for Robber Baron trading. Documented for reference.

| Technique | Use |
|-----------|-----|
| Monte Carlo | Simulate \(Z, \varepsilon_i\), defaults |
| Large pool approximation | Analytic tranche formulas (homogeneous) |
| Base correlation bootstrapping | Fit \(\rho\) per tranche to market |

---

## Calibration

- **CDS curves** for marginals
- **Tranche quotes** → implied base correlation
- **Rating agency** parameter tables (historical)

---

## Data Requirements

- CDS spreads, recovery assumptions
- Tranche market prices (2000s markets; historical research)
- Correlation surfaces

---

## Example (ILLUSTRATIVE / SYNTHETIC)

Homogeneous pool: 100 names, each \(p_{\mathrm{def}} = 2\%\) at 5y, \(\rho = 0.3\).

Simulate defaults → loss distribution → **5–10% tranche** expected loss.

**Synthetic** — illustrates sensitivity to \(\rho\), not a market price.

---

## 2008 Lessons (Failure Modes)

| Lesson | Detail |
|--------|--------|
| Tail dependence | Gaussian copula **understates** joint extreme defaults |
| Correlation trading | \(\rho\) became liquidity-sensitive meta-parameter |
| Mark-to-model | Illiquid tranches marked with stale \(\rho\) |
| Marginal misspec | CDS-spread-to-default mapping errors |
| Complexity opacity | Risk committees lacked intuition |

See [`../20-case-studies/`](20-case-studies/) for narrative case study patterns.

---

## Applications (Historical)

- Synthetic CDO tranche pricing
- **Base correlation** surfaces
- Structured credit desk risk reports

---

## Robber Baron Integration (PLANNED)

| Use | Scope |
|-----|-------|
| **Education** | Crisis model risk module |
| **Stress library** | Correlation shock scenarios on portfolios |
| **NOT** | Live CDO pricer |

Link credit research to [`merton-structural-credit.md`](merton-structural-credit).

---

## Floppydisk Inputs

- Historical CDS indices (where licensed)
- Corporate bond defaults for validation studies

---

## Validation

- **Crisis replay:** stress \(\rho \to 1\) scenarios
- Compare Gaussian vs **t-copula** / **Archimedean** copulas (**RESEARCH**)
- Sensitivity of tranche PV to marginal inputs

---

## Model Risk

| Risk | Severity |
|------|----------|
| Copula misspecification | **Critical** (demonstrated 2008) |
| Parameter non-identifiability | High |
| Liquidity / funding | Not in model |

> **IMPORTANT**  
> Gaussian copula tranche pricing is a **cautionary tale**, not a Robber Baron product feature.

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Copula engine | **NOT PLANNED** (research literacy only) |

---

## Related Models

| Model | Link |
|-------|------|
| Merton structural | [`merton-structural-credit.md`](merton-structural-credit) |
| Stress testing | [`../15-model-validation/stress-testing.md`](15-model-validation/stress-testing) |
| EVT | [`../09-options/extreme-value-theory.md`](09-options/extreme-value-theory) |

---

## References

- Li, D. X. (2000). On default correlation: A copula function approach. *Journal of Fixed Income*.
- Coval, J., Jurek, J., & Stafford, E. (2009). The economics of structured finance.
- Robber Baron: [`attribution-policy.md`](attribution-policy)
