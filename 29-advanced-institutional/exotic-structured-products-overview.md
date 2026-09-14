# Exotic and Structured Products Overview

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`../09-options/options-overview.md`](09-options/options-overview), [`dynamic-hedging-error.md`](dynamic-hedging-error), [`../12-risk/model-risk.md`](12-risk/model-risk)

---

## Executive Summary

**Exotic options** and **structured notes** embed path-dependent, multi-asset, or discontinuous payoffs. Pricing and hedging require explicit models; **model risk**, **issuer credit risk**, and **liquidity** dominate retail and institutional due diligence. This page surveys major classes with **warnings** — not product recommendations.

> **CONCEPTUAL**  
> Structured products are often **packages** of bonds + embedded derivatives + fees. Break them apart before analysis.

---

## Product Map

```mermaid
flowchart TB
  VAN[V Vanilla options] --> EXO[Exotics]
  EXO --> BAR[Barriers]
  EXO --> ASI[Asians]
  EXO --> DIG[Digitals]
  EXO --> LKB[Lookbacks]
  STRUCT[Structured notes] --> AUTO[Autocallables]
  STRUCT --> RC[Reverse convertibles]
  STRUCT --> CP[Capital protected notes]
```

---

## Barrier Options

Payoff depends on whether spot ** touches** barrier $H$:

| Type | Monitoring |
|------|------------|
| Knock-out | Option dies if barrier hit |
| Knock-in | Option activates if barrier hit |

**Conventions:** continuous vs discrete monitoring; **gap risk** at barrier.

**Model risk:** local vol vs barrier smoothing; discrete monitoring adjustment.

---

## Asian Options

Payoff on **average** price $\bar{A}$:

- **Arithmetic average:** no closed form under BSM; Monte Carlo common
- **Geometric average:** closed form available (approximation for arithmetic)

Used for commodities, FX averaging; **lower volatility** than vanilla on same strike.

---

## Digitals (Binary Options)

Discontinuous payoff:

$$
\text{Payoff} = N \cdot \mathbf{1}_{S_T > K}
$$

**Hedging:** large gamma near strike; wide spreads in practice.

**Model risk:** smile near strike dominates price.

---

## Autocallables (Structured)

Typical features (simplified, **issuer-specific**):

- Early redemption if spot > autocall level on observation dates
- Conditional coupon if spot > barrier
- Principal loss if final spot < knock-in barrier

**Risks:**

- **Issuer credit** (bond component)
- **Path dependence** — correlation, vol, skew
- **Callable timing** favors issuer
- **Complex fee embedding**

---

## Reverse Convertibles / Yield Enhancement

Investor receives enhanced coupon; downside via short put on underlying. **Not** equivalent to bond + separate option at fair value — **embedded margin** for issuer.

---

## Model Risk Warnings (Universal)

| Warning | Detail |
|---------|--------|
| **Calibration instability** | Exotics sensitive to smile wings |
| **Hedging gaps** | Discrete barriers, discrete coupons |
| **Correlation** | Multi-asset autocallables |
| **Rates / funding** | Structured note discount curve |
| **Liquidity** | No secondary market; mark from issuer |
| **Suitability** | Retail complexity; institutional governance required |

---

## Capital-Protected Notes

Claim principal protection at maturity **subject to issuer default**. Protection level and participation rate vary. **Credit** dominates in stress.

---

## Robber Baron Integration (PLANNED)

- Payoff DSL for path-dependent products
- Monte Carlo pricer with documented monitoring convention
- Model risk checklist per [`model-governance-validation.md`](model-governance-validation)

---

## References

- Taleb — Dynamic Hedging (exotic conventions)
- Hull — exotic options chapter
- ESMA / SEC structured product disclosures (**EXTERNAL**, jurisdictional)
