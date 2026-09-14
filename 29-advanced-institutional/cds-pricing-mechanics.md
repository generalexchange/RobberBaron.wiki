# CDS Pricing Mechanics

> **Attribution:** Institutional market conventions; **EXTERNAL REFERENCE** (ISDA)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`reduced-form-credit-models.md`](reduced-form-credit-models), [`credit-portfolio-models.md`](credit-portfolio-models), [`../27-institutional-quant/li-gaussian-copula.md`](27-institutional-quant/li-gaussian-copula)

---

## Executive Summary

A **credit default swap (CDS)** exchanges periodic **premium (coupon) payments** for **protection** against a credit event on a reference entity. Pricing balances **premium leg PV** vs **protection leg PV**. Post-2009 **ISDA Big Bang** standardized **upfront + running spread** quoting, fixed recoveries, and **ISDA Standard Model** conventions.

> **CONCEPTUAL**  
> Not investment advice. Index tranches carry **correlation model risk** — see [`li-gaussian-copula.md`](27-institutional-quant/li-gaussian-copula).

---

## Why It Matters

1. CDS defines **market-implied credit curves** ([`reduced-form-credit-models.md`](reduced-form-credit-models)).
2. **CDS-bond basis** reveals relative value and funding/technical effects.
3. **CDS indices** (CDX, iTraxx) are liquid macro credit instruments.
4. **Index tranches** historically tied to Gaussian copula — **cautionary** correlation products.

---

## Historical Context

| Year | Event |
|------|-------|
| 1990s | CDS market emergence |
| 2009 | ISDA Big Bang — upfront, standard coupons |
| 2010s+ | CDS index tranche liquidity decline post-crisis |
| 2014+ | Bespoke tranche clearing changes |
| Ongoing | Credit event determinations (ISDA DC) |

---

## Mathematical Foundation

### Contract structure

- **Protection buyer** pays spread \(s\) (bps on notional \(N\)) on scheduled dates until credit event or maturity.
- **Protection seller** pays **loss** at default: \(\mathrm{LGD} \times N\) (recovery per ISDA convention).

### Premium leg PV

$$
PV_{\mathrm{prem}} = s \sum_{i=1}^{n} \Delta_i \, P(t,T_i) \, S(T_i)
$$

where \(S(T_i)\) is survival to payment date \(T_i\), \(P\) is OIS discount factor, \(\Delta_i\) accrual.

**Accrued premium** at default often included (pay **accrued on default** — ISDA convention).

### Protection leg PV

$$
PV_{\mathrm{prot}} = N \cdot \mathrm{LGD} \int_t^T P(t,u) \, dQ(u)
$$

where \(dQ(u) = -dS(u)\) is default probability mass.

With hazard \(\lambda\):

$$
PV_{\mathrm{prot}} = N \cdot \mathrm{LGD} \int_t^T P(t,u) \,\lambda(u) S(u)\, du
$$

### Par spread

Solve \(PV_{\mathrm{prem}} = PV_{\mathrm{prot}}\) for \(s = s_{\mathrm{par}}\).

### Upfront payment

Post-Big Bang, **standard coupon** \(c_{\mathrm{std}}\) (e.g., 100bp or 500bp by credit quality). **Upfront** \(U\) at inception:

$$
U + PV_{\mathrm{prem}}(c_{\mathrm{std}}) = PV_{\mathrm{prot}}
$$

Sign convention: **protection buyer pays positive upfront** when credit worsens (sketch — verify desk sign).

### Mark-to-market

$$
PV_{\mathrm{CDS}} = PV_{\mathrm{prot}} - PV_{\mathrm{prem}}(\text{contract spread})
$$

(from protection buyer perspective — **document sign**).

```mermaid
flowchart TB
  subgraph Legs["CDS legs"]
    PREM[Premium leg s Delta P S]
    PROT[Protection leg LGD integral P dQ]
  end
  PREM --> PV[Net PV]
  PROT --> PV
  SURV[Survival S from hazard] --> PREM
  SURV --> PROT
  DISC[OIS discount P] --> PREM
  DISC --> PROT
```

### CDS-bond basis

**Cash bond spread** minus **CDS par spread** (asset swap spread comparison):

$$
\mathrm{Basis} = s_{\mathrm{bond}} - s_{\mathrm{CDS}}
$$

Non-zero basis from:

- Funding / repo specialness ([`repo-securities-lending.md`](repo-securities-lending))
- Restructuring mismatch (bond vs CDS deliverable)
- Liquidity and tax
- **Cheapest-to-deliver** option in physical settlement (historical)

### Index CDS

**CDX / iTraxx:** portfolio of single names with fixed roll schedule. **Fixed coupon** + upfront like singles.

**Index factor:** average spread; **intrinsic** vs **index spread** trading.

### Index tranches (caveats)

Loss on index split into tranches \([A\%, D\%)\) of portfolio notional.

| Tranche | Attachment | Detachment | Risk profile |
|---------|------------|------------|--------------|
| Equity | 0% | 3% | First loss, high spread |
| Mezzanine | 3% | 7% | Correlation-sensitive |
| Senior | 7% | 100% | Remote unless systemic |

Pricing via **one-factor Gaussian copula** ([`li-gaussian-copula.md`](27-institutional-quant/li-gaussian-copula)) — **model risk critical**:

> **WARNING**  
> Tranche correlation is **non-unique**, **liquidity-sensitive**, and **failed stress tests in 2008**. Document as **historical literacy**, not Robber Baron product.

**Limitations:**

1. Gaussian copula **underestimates tail dependence**.
2. **Base correlation** bootstrapping is **non-monotonic** ( arbitrage in theory ).
3. **Index roll** changes composition — **series risk**.
4. **Bespoke vs standardized** — different liquidity.

---

## Variable Definitions

| Symbol | Description |
|--------|-------------|
| \(N\) | Notional |
| \(s, c_{\mathrm{std}}\) | Contract spread, standard coupon |
| \(U\) | Upfront payment |
| \(\mathrm{LGD}\) | \(1 - R\) |
| \(S(T)\) | Survival probability |
| \(P(t,T)\) | OIS discount factor |
| \(\Delta_i\) | Premium accrual |
| \(A, D\) | Tranche attachment, detachment |

---

## Assumptions

1. **ISDA definitions** for credit events, succession, restructuring.
2. **Standard recovery** for SNAC (standard North American corporate) — **EXTERNAL REFERENCE**.
3. **No counterparty default** on CDS itself (clearing/CCP or CVA overlay).
4. **Homogeneous liquidity** across index names (often false).

---

## Intuition

- **CDS as insurance:** buyer pays premium for default payout.
- **Upfront:** compensates for off-market running coupon.
- **Protection leg:** integral of default probability × LGD × discount.
- **Basis:** bond vs CDS relative cheapness — not pure arbitrage in practice.
- **Tranches:** leverage on portfolio loss distribution — correlation is the hidden parameter.

---

## ISDA Standard Model (EXTERNAL REFERENCE)

Robber Baron does **not** replicate proprietary implementations. Conceptual steps:

1. Build survival from market quotes.
2. Discount on OIS.
3. Include accrual-on-default.
4. Apply day count and calendar from contract spec.

Full specification: ISDA CDS Standard Model documentation.

---

## Numerical Implementation

> **PLANNED**

| Task | Method |
|------|--------|
| Single-name CDS | Analytic leg integration with piecewise hazard |
| Index | Weighted survival approximation or full name-level |
| Tranche | Monte Carlo copula (**RESEARCH / education only**) |
| Basis | Bond asset swap vs CDS spread |

---

## Data Requirements

- CDS upfront/running quotes
- OIS discount curves
- Recovery assumptions (ISDA standard)
- Index composition and rolls
- Bond prices for basis

---

## Example (ILLUSTRATIVE / SYNTHETIC)

5y CDS, \(N = \$10\text{mm}\), \(s = 100\)bp, \(\mathrm{LGD} = 60\%\), flat hazard implying \(S(5) \approx 0.95\):

- Premium leg order: \(0.01 \times N \times \text{annuity factor} \times \text{avg } S\)
- Protection leg order: \(0.60 \times N \times \int \lambda S P\)

At par, legs balance; **100bp widening** moves PV by **CS01** (credit DV01).

**Synthetic — not a trade recommendation.**

---

## Applications

- Credit curve construction
- Hedging corporate bond credit risk
- Macro credit exposure via indices
- Historical study of copula tranche model risk

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| CDS pricer | Single-name PV, CS01 |
| Index | Roll-aware index pricing |
| Education | Tranche/copula stress module |

---

## Floppydisk Inputs

- CDS and index quotes (licensed)
- ISDA credit event determinations
- Index annexes

---

## Validation

- Reprice to market upfront at inception
- CS01 bump-and-reprice consistency
- Survival curve from CDS matches [`reduced-form-credit-models.md`](reduced-form-credit-models) bootstrap

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Sign error | Buyer vs seller PV |
| Wrong recovery | SNAC vs subordinated |
| Accrual omitted | ISDA accrued-on-default |
| Index roll | Stale composition |
| Tranche mark | Stale correlation |

---

## Model Risk

| Risk | Severity |
|------|----------|
| Copula tranche | **Critical** (2008 lesson) |
| Recovery assumption | High |
| Liquidity in crisis | High |
| Restructuring | Legal/model gap |

Link: [`../27-institutional-quant/li-gaussian-copula.md`](27-institutional-quant/li-gaussian-copula), [`../12-risk/model-risk.md`](12-risk/model-risk).

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| CDS pricer | **PLANNED** |
| Tranche engine | **NOT PLANNED** (education only) |

---

## Related Models

| Model | Link |
|-------|------|
| Reduced-form credit | [`reduced-form-credit-models.md`](reduced-form-credit-models) |
| Li Gaussian copula | [`../27-institutional-quant/li-gaussian-copula.md`](27-institutional-quant/li-gaussian-copula) |
| Credit portfolio | [`credit-portfolio-models.md`](credit-portfolio-models) |
| Merton structural | [`../27-institutional-quant/merton-structural-credit.md`](27-institutional-quant/merton-structural-credit) |

---

## References

- O'Kane, D. *Modelling Single-name and Multi-name Credit Derivatives*.
- ISDA CDS Standard Model and definitions (**EXTERNAL REFERENCE**).
- Coval, Jurek, & Stafford (2009). Economics of structured finance.
- Markit / ICE index documentation (**EXTERNAL REFERENCE**).
