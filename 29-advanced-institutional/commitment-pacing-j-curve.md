# Commitment Pacing and the J-Curve

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`private-markets-valuation-performance.md`](private-markets-valuation-performance), [`kaplan-schoar-pme.md`](kaplan-schoar-pme)

---

## Executive Summary

Private fund investing involves **commitments**, **capital calls**, **distributions**, and **unfunded** obligations over years. Early fund life often shows **negative cumulative DPI** — the **J-curve** — before realizations mature. **Vintage year** effects dominate cross-fund comparison.

> **CONCEPTUAL**  
> Liquidity planning must include unfunded commitments and capital-call risk in total-portfolio stress.

---

## Cash-Flow Timeline

```mermaid
flowchart LR
  COMM[Commitment C] --> CALL[Capital calls]
  CALL --> INV[Investments]
  INV --> NAV[NAV marks]
  NAV --> DIST[Distributions]
  DIST --> DPI[DPI rises]
  UNF[Unfunded = C minus called] --> LIQ[Liquidity budget]
```

| Term | Definition |
|------|------------|
| **Commitment** | Legal max capital callable |
| **Paid-in (PIC)** | Cumulative capital called |
| **Unfunded** | Commitment − PIC |
| **NAV** | Mark-to-model net asset value |
| **Distributed** | Cumulative cash returned |

---

## J-Curve

Early years:

- **Fees** and **initial investments** → negative net cash flow
- **NAV** may rise slowly; **DPI** near zero
- Mature years: **realizations** → DPI inflects upward

**Shape varies** by strategy (VC vs buyout), subscription lines, and macro.

---

## Pacing Models

Institutional **pacing** forecasts future calls and distributions:

$$
\mathbb{E}[\text{Call}_t] = f(\text{vintage}, \text{strategy}, \text{deployment rate})
$$

Common tools:

- **Yale model**-style deployment curves (illustrative; parameters institution-specific)
- **Vintage-year pools** — aggregate exposure by fund birth year

**Vintage effects:** funds raised in bubble years face different entry multiples and exit windows.

---

## Subscription Lines

Credit facilities fund calls briefly → **IRR optics** improve (shorter weighted holding period for LP cash). **Economic** return differs from reported IRR — disclose financing.

---

## Total-Portfolio Liquidity

Unfunded commitments are **contingent liabilities**:

$$
\text{Liquidity need}_t = \text{Capital calls}_t + \text{Collateral}_t - \text{Expected distributions}_t
$$

Stress: simultaneous public-market drawdown + capital calls + margin.

---

## Failure Modes

- Ignoring unfunded in asset allocation
- Using IRR without DPI/MOIC context
- Comparing funds of different ages without vintage adjustment
- Multiple IRR solutions on early incomplete cash flows

---

## Robber Baron Integration (PLANNED)

- Cash-flow projection module for LP portfolios
- Scenario: call acceleration in credit stress
- Link to [`production-risk-controls.md`](production-risk-controls) for liquidity limits

---

## References

- Takahashi & Alexander — pacing model (verify citation)
- ILPA — liquidity reporting
- Companion: [`private-markets-valuation-performance.md`](private-markets-valuation-performance)
