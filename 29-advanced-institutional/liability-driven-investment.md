# Liability-Driven Investment

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`../27-institutional-quant/fixed-income-models.md`](27-institutional-quant/fixed-income-models), [`../03-market-data/fixed-income.md`](03-market-data/fixed-income)

---

## Executive Summary

**Liability-driven investment (LDI)** aligns asset portfolios with **present value** and **risk characteristics** of future obligations — pensions, insurance reserves, endowments with spending rules. Core tools: **immunization**, **duration matching**, and **key-rate matching**.

> **CONCEPTUAL**  
> LDI is not alpha generation; it is surplus-risk management relative to liabilities.

---

## Present Value of Liabilities

Cash flows $\{CF_t\}_{t=1}^{T}$ discounted at curve $P(0,t)$:

$$
PV_L = \sum_{t=1}^{T} CF_t \, P(0,t)
$$

where $P(0,t)$ is the discount factor (OIS, liability-specific curve — **convention-dependent**).

**Surplus:**

$$
S = PV_A - PV_L
$$

Assets must be marked with consistent discounting conventions.

---

## Duration Matching (First Order)

Modified duration of assets $D_A$ and liabilities $D_L$:

$$
D_A \approx D_L
$$

Immunization condition (parallel shift $\Delta y$):

$$
\Delta PV_A \approx -D_A \cdot PV_A \cdot \Delta y \approx \Delta PV_L
$$

Requires $D_A PV_A \approx D_L PV_L$ when starting from $PV_A = PV_L$.

**Limitation:** parallel shifts are unrealistic; **key-rate** and **convexity** gaps matter.

---

## Key-Rate Duration Matching

Decompose yield curve into key tenors $\{T_k\}$:

$$
\Delta PV \approx -\sum_k KRD_k \cdot \Delta y_k
$$

Match vector:

$$
KRD^A_k \cdot PV_A \approx KRD^L_k \cdot PV_L \quad \forall k
$$

```mermaid
flowchart TB
  CF_L[Liability cash flows CF_t] --> PVL[PV_L]
  CF_A[Asset cash flows] --> PVA[PV_A]
  PVL --> MATCH[Key-rate match KRD]
  PVA --> MATCH
  MATCH --> SUR[Monitor surplus S]
  SUR --> REBAL[Rebalance bands]
```

---

## Convexity and Reinvestment Risk

Second-order:

$$
\Delta PV \approx -D \cdot PV \cdot \Delta y + \frac{1}{2} C \cdot PV \cdot (\Delta y)^2
$$

**Reinvestment risk:** intermediate coupons reinvest at uncertain rates.

**Inflation-linked liabilities:** require real-rate hedging or CPI-linked instruments.

---

## Implementation Constraints

| Constraint | Effect |
|------------|--------|
| Derivatives overlays | Interest rate swaps, swaptions for KRD |
| Credit risk on assets | Liabilities often credit-free; asset credit is basis |
| Liquidity | Collateral for cleared derivatives |
| Regulatory / accounting | Discount rate choice may differ from economic hedge |
| Convexity of options embedded in liabilities | Immunization breaks |

---

## Failure Modes

- **Curve shape shocks** — duration match insufficient
- **Credit spread widening** — assets fall; liabilities may not
- **Discount rate assumption change** — accounting vs economic mismatch
- **Longevity / mortality risk** — liability CF themselves uncertain

---

## Robber Baron Integration (PLANNED)

- Fixed-income cash-flow engine from Floppydisk curves
- L8 Risk: key-rate DV01 reports, surplus stress
- Scenario: parallel + twist + butterfly on liability curve

---

## References

- Redington (1952) — immunization
- Fabozzi — LDI practitioner texts
- Companion: [`../27-institutional-quant/fixed-income-models.md`](27-institutional-quant/fixed-income-models)
