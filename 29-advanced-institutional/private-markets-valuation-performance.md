# Private Markets Valuation and Performance

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`appraisal-smoothing-unsmoothing.md`](appraisal-smoothing-unsmoothing), [`commitment-pacing-j-curve.md`](commitment-pacing-j-curve), [`kaplan-schoar-pme.md`](kaplan-schoar-pme)

---

## Executive Summary

Private equity, venture capital, and private credit lack continuous price discovery. **Valuation** uses DCF, comparables, and transaction multiples; **performance** uses cash-flow-based metrics (IRR, MOIC, TVPI/DPI/RVPI) with known statistical flaws. No metric alone proves manager skill.

> **CONCEPTUAL**  
> Private-markets analytics support **reporting and risk budgeting**, not live trading signals in Robber Baron’s primary scope.

---

## DCF Valuation

Enterprise value:

$$
EV = \sum_{t=1}^{T} \frac{FCF_t}{(1 + WACC)^t} + \frac{TV}{(1 + WACC)^T}
$$

**Terminal value** (Gordon growth example):

$$
TV = \frac{FCF_{T+1}}{WACC - g}
$$

Sensitivity to $g$, $WACC$, and $FCF$ assumptions is extreme — report scenarios, not point estimates.

---

## VC Method (Simplified)

Post-money valuation from exit:

$$
V_{\text{post}} = \frac{V_{\text{exit}}}{\text{target MOIC}}
$$

or via required ownership and dilution schedule. **Option pools**, **liquidation preferences**, and **participation** materially alter equity splits — simplified formulas understate complexity.

---

## Performance Metrics

| Metric | Formula / definition |
|--------|---------------------|
| **IRR** | Rate $r$ s.t. $\sum_t CF_t / (1+r)^t = 0$ |
| **MOIC / TVPI** | $(\text{Distributed} + \text{Residual NAV}) / \text{Paid-In}$ |
| **DPI** | Distributed / Paid-In |
| **RVPI** | Residual NAV / Paid-In |

$$
\text{TVPI} = \text{DPI} + \text{RVPI}
$$

**IRR limitations:**

- Multiple IRR solutions with non-conventional cash flows
- Reinvestment assumption unrealistic
- **Subscription lines** inflate IRR timing optics

---

## Illiquidity and Minority Discounts

- **Illiquidity discount** — no public exit
- **Minority discount** — lack of control
- **Stale marks** — see [`appraisal-smoothing-unsmoothing.md`](appraisal-smoothing-unsmoothing)

```mermaid
flowchart TB
  DCF[DCF + comparables] --> NAV[NAV estimate]
  CF[Capital calls distributions] --> IRR[IRR MOIC TVPI]
  NAV --> IRR
  NAV --> SMOOTH[Appraisal lag]
  CF --> PME[Kaplan-Schoar PME]
  PME --> BENCH[Public benchmark]
```

---

## Failure Modes

- **Survivorship** in fund databases
- **Vintage effects** — macro dominates single fund IRR
- **Mark manipulation** before fundraising (governance issue)
- **Leverage differences** vs public benchmarks in PME

---

## Robber Baron Integration (PLANNED)

- Optional private-assets module for **total-portfolio** analytics
- Cash-flow ledger for pacing: [`commitment-pacing-j-curve.md`](commitment-pacing-j-curve)
- PME calculator: [`kaplan-schoar-pme.md`](kaplan-schoar-pme)

---

## References

- Kaplan & Schoar (2005) — PE performance
- Damodaran — private company valuation
- ILPA reporting guidelines (**EXTERNAL**)
